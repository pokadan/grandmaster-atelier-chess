import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Chess } from 'chess.js';
import * as THREE from 'three';
import {
  FAMOUS_GAMES,
  ENDGAME_DRILLS,
  generateChess960Fen,
  buildOddsFen,
  sanToSpeech,
  type OddsPreset,
} from '../src/famousGames.ts';
import { OPENINGS, detectOpeningName } from '../src/openings.ts';
import { createPieceGroup, getPieceTemplate } from '../src/pieceGeometry.ts';
import type { Difficulty, PieceType } from '../src/types.ts';
import {
  LICHESS_ACTIVE_GAME_STORAGE_KEY,
  LichessApiError,
  LichessClient,
  extractLichessGameId,
  formatLichessPlayer,
  formatLichessResult,
  isLichessStatusLive,
  normalizeFen,
  resolveLichessMyColor,
  START_FEN,
} from '../src/lichess.ts';
import { computeSearch, evaluate, runGameReview } from '../src/engine/aiWorker.ts';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

function countPieces(board: ReturnType<Chess['board']>, color: 'w' | 'b'): Record<string, number> {
  const counts: Record<string, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
  for (const row of board) {
    for (const cell of row) {
      if (cell && cell.color === color) counts[cell.type]++;
    }
  }
  return counts;
}

describe('Famous Games Museum', () => {
  it('replays all 4 games legally and verifies checkmate games', () => {
    assert.equal(FAMOUS_GAMES.length, 4);
    const expectMate = new Set(['The Opera Game', 'The Immortal Game', 'Game of the Century']);
    for (const game of FAMOUS_GAMES) {
      const chess = new Chess();
      for (const san of game.moves) {
        const move = chess.move(san);
        assert.ok(move, `Illegal move "${san}" in ${game.title}`);
      }
      if (expectMate.has(game.title)) {
        assert.equal(chess.isCheckmate(), true, `${game.title} should end in checkmate`);
      }
    }
  });
});

describe('Endgame Practice Drills', () => {
  it('parses all 5 drill FENs cleanly with matching turn and legal moves', () => {
    assert.equal(ENDGAME_DRILLS.length, 5);
    for (const drill of ENDGAME_DRILLS) {
      const chess = new Chess(drill.fen);
      assert.equal(chess.turn(), drill.side, `${drill.title} turn mismatch`);
      assert.ok(chess.moves().length > 0, `${drill.title} should have legal moves`);
    }
  });
});

describe('Chess960 Generator', () => {
  it('generates 50 valid Fischer Random starting FENs', () => {
    for (let i = 0; i < 50; i++) {
      const fen = generateChess960Fen();
      const chess = new Chess(fen);
      const board = chess.board();

      const parts = fen.split(' ');
      const ranks = parts[0].split('/');
      assert.equal(ranks[0].toUpperCase(), ranks[7], `Back ranks not mirrored: ${fen}`);

      const blackCounts = countPieces(board, 'b');
      const whiteCounts = countPieces(board, 'w');
      for (const counts of [blackCounts, whiteCounts]) {
        assert.equal(counts.k, 1);
        assert.equal(counts.q, 1);
        assert.equal(counts.r, 2);
        assert.equal(counts.b, 2);
        assert.equal(counts.n, 2);
        assert.equal(counts.p, 8);
      }

      const rank = ranks[0];
      const bishopCols: number[] = [];
      const rookCols: number[] = [];
      let kingCol = -1;
      for (let col = 0; col < 8; col++) {
        if (rank[col] === 'b') bishopCols.push(col);
        else if (rank[col] === 'r') rookCols.push(col);
        else if (rank[col] === 'k') kingCol = col;
      }
      assert.equal(bishopCols.length, 2);
      assert.notEqual(
        bishopCols[0] % 2,
        bishopCols[1] % 2,
        `Bishops must be on opposite-color squares: ${fen}`
      );
      assert.equal(rookCols.length, 2);
      assert.ok(
        rookCols[0] < kingCol && kingCol < rookCols[1],
        `King must sit strictly between rooks: ${fen}`
      );
    }
  });
});

describe('Material Odds / Handicap', () => {
  const presets: OddsPreset[] = ['none', 'give-n', 'give-r', 'give-q', 'get-q'];
  const colors: Array<'w' | 'b'> = ['w', 'b'];

  it('produces valid FENs with expected piece counts and castling rights', () => {
    for (const color of colors) {
      const opp: 'w' | 'b' = color === 'w' ? 'b' : 'w';
      for (const preset of presets) {
        const fen = buildOddsFen(preset, color);
        const chess = new Chess(fen);
        const myCounts = countPieces(chess.board(), color);
        const oppCounts = countPieces(chess.board(), opp);
        const castling = fen.split(' ')[2];

        if (preset === 'none') {
          assert.equal(fen, START_FEN);
        } else if (preset === 'give-n') {
          assert.equal(myCounts.n, 1);
          assert.equal(oppCounts.n, 2);
        } else if (preset === 'give-r') {
          assert.equal(myCounts.r, 1);
          assert.equal(oppCounts.r, 2);
          const expectedStripped = color === 'w' ? 'Q' : 'q';
          assert.equal(
            castling.includes(expectedStripped),
            false,
            `Castling right ${expectedStripped} should be stripped in ${fen}`
          );
        } else if (preset === 'give-q') {
          assert.equal(myCounts.q, 0);
          assert.equal(oppCounts.q, 1);
        } else if (preset === 'get-q') {
          assert.equal(myCounts.q, 1);
          assert.equal(oppCounts.q, 0);
        }
      }
    }
  });
});

describe('Voice Speech Formatter (sanToSpeech)', () => {
  it('formats standard SAN moves into natural speech', () => {
    assert.equal(sanToSpeech('O-O'), 'Castles kingside');
    assert.equal(sanToSpeech('O-O-O'), 'Castles queenside');
    assert.equal(sanToSpeech('Nf3'), 'Knight to f3');
    assert.equal(sanToSpeech('exd5'), 'Pawn e takes d5');
    assert.equal(sanToSpeech('Qh5+'), 'Queen to h5, check');
    assert.equal(sanToSpeech('Rd8#'), 'Rook to d8, checkmate!');
    assert.equal(sanToSpeech('e8=Q+'), 'Pawn to e8 promotes to Queen, check');
    assert.equal(sanToSpeech('O-O+'), 'Castles kingside, check');
    assert.equal(sanToSpeech('O-O-O#'), 'Castles queenside, checkmate!');
    assert.equal(sanToSpeech('Nf3!'), 'Knight to f3');
    assert.equal(sanToSpeech('Qh5+?'), 'Queen to h5, check');
  });
});

describe('Opening Detector', () => {
  it('recognizes starting position, known openings, and custom positions', () => {
    assert.equal(detectOpeningName([]), 'Starting Position');
    assert.equal(detectOpeningName(['e4', 'e5', 'Nf3', 'Nc6', 'Bb5']), 'Ruy Lopez (Spanish Game)');
    assert.equal(
      detectOpeningName(['e4', 'c5', 'Nf3', 'd6', 'd4', 'cxd4', 'Nxd4', 'Nf6', 'Nc3', 'a6']),
      'Sicilian Defense · Najdorf'
    );
    assert.equal(detectOpeningName(['e4', 'e5', 'Nf3', 'Nc6', 'Bc4']), 'Italian Game');
    assert.equal(
      detectOpeningName(['d4', 'd5', 'c4', 'e6', 'Nc3', 'Nf6']),
      "Queen's Gambit Declined"
    );
    assert.equal(detectOpeningName(['a3', 'h6', 'h3', 'a6']), 'Custom Position');
  });

  it('validates all 53 opening lines are legal SAN sequences with no prefix shadowing', () => {
    assert.ok(OPENINGS.length >= 50);
    for (const entry of OPENINGS) {
      const chess = new Chess();
      const moves = entry.moves.split(' ');
      for (const san of moves) {
        const m = chess.move(san);
        assert.ok(m, `Illegal SAN "${san}" in opening "${entry.name}" (${entry.moves})`);
      }
      assert.equal(
        detectOpeningName(moves),
        entry.name,
        `Opening "${entry.name}" (${entry.moves}) is shadowed by an earlier prefix`
      );
    }
  });
});

describe('Lichess Helpers', () => {
  it('normalizes FEN strings correctly (including omitted/undefined initialFen and short FENs)', () => {
    assert.equal(normalizeFen(undefined), START_FEN);
    assert.equal(normalizeFen(null), START_FEN);
    assert.equal(normalizeFen('startpos'), START_FEN);
    assert.equal(normalizeFen('  '), START_FEN);
    assert.equal(
      normalizeFen('rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq'),
      START_FEN
    );
    assert.equal(
      normalizeFen('rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3'),
      'rnbqkbnr/pppppppp/8/8/4P3/8/PPPP1PPP/RNBQKBNR b KQkq e3 0 1'
    );
    assert.equal(normalizeFen(START_FEN), START_FEN);
  });

  it('formats AI, titled, rated, and missing players', () => {
    assert.equal(formatLichessPlayer(null), 'Unknown');
    assert.equal(formatLichessPlayer({ aiLevel: 5 }), 'Stockfish Lv 5');
    assert.equal(
      formatLichessPlayer({ title: 'GM', name: 'Carlsen', rating: 2850 }),
      'GM Carlsen (2850)'
    );
    assert.equal(formatLichessPlayer({ name: 'ClubPlayer' }), 'ClubPlayer');
  });

  it('exposes LichessApiError with HTTP status and active game storage key', () => {
    const err = new LichessApiError('Unauthorized', 401);
    assert.ok(err instanceof Error);
    assert.equal(err.name, 'LichessApiError');
    assert.equal(err.message, 'Unauthorized');
    assert.equal(err.status, 401);
    assert.ok(
      typeof LICHESS_ACTIVE_GAME_STORAGE_KEY === 'string' &&
        LICHESS_ACTIVE_GAME_STORAGE_KEY.length > 0
    );
  });

  it('formats Lichess game results for wins, losses, draws, and aborts', () => {
    const mateWin = formatLichessResult('mate', 'w', 'w');
    assert.equal(mateWin.title, 'You Won!');
    assert.equal(mateWin.subtitle, 'Checkmate · White wins');
    assert.equal(mateWin.headerText, 'You Won! · Checkmate');
    assert.equal(mateWin.crown, '♔');
    assert.equal(mateWin.isDraw, false);

    const mateLoss = formatLichessResult('mate', 'b', 'w');
    assert.equal(mateLoss.title, 'Checkmate');
    assert.equal(mateLoss.subtitle, 'Checkmate · Black wins');
    assert.equal(mateLoss.headerText, 'Black Wins · Checkmate');
    assert.equal(mateLoss.crown, '♚');
    assert.equal(mateLoss.isDraw, false);

    const resignWin = formatLichessResult('resign', 'b', 'b');
    assert.equal(resignWin.title, 'You Won!');
    assert.equal(resignWin.subtitle, 'Opponent resigned');
    assert.equal(resignWin.headerText, 'You Won! · Resignation');
    assert.equal(resignWin.isDraw, false);

    const timeoutWin = formatLichessResult('outoftime', 'w', 'w');
    assert.equal(timeoutWin.title, 'You Won!');
    assert.equal(timeoutWin.subtitle, 'Opponent ran out of time');
    assert.equal(timeoutWin.headerText, 'You Won! · Time');
    assert.equal(timeoutWin.isDraw, false);

    const drawRes = formatLichessResult('draw', null, 'w');
    assert.equal(drawRes.title, 'Draw');
    assert.equal(drawRes.crown, '½');
    assert.equal(drawRes.isDraw, true);

    const abortRes = formatLichessResult('aborted', null, 'w');
    assert.equal(abortRes.title, 'Game Aborted');
    assert.equal(abortRes.crown, '—');
    assert.equal(abortRes.isDraw, true);
  });

  it('treats both "created" (move-0 Board API state) and "started" as live playable game statuses', () => {
    assert.equal(isLichessStatusLive('created'), true);
    assert.equal(isLichessStatusLive('started'), true);
    assert.equal(isLichessStatusLive('aborted'), false);
    assert.equal(isLichessStatusLive('noStart'), false);
    assert.equal(isLichessStatusLive('mate'), false);
    assert.equal(isLichessStatusLive('resign'), false);
    assert.equal(isLichessStatusLive('draw'), false);
    assert.equal(isLichessStatusLive('outoftime'), false);
    assert.equal(isLichessStatusLive(undefined), false);
  });

  it('extracts 8-char Lichess game IDs across stream/event id, account/playing gameId, and 12-char fullId', () => {
    assert.equal(extractLichessGameId({ id: '5N1PclIR', fullId: '5N1PclIRSNHL' }), '5N1PclIR');
    assert.equal(extractLichessGameId({ gameId: 'FGWlIqdI' }), 'FGWlIqdI');
    assert.equal(extractLichessGameId({ fullId: 'a1B2c3D4xYzW' }), 'a1B2c3D4');
    assert.equal(extractLichessGameId({ id: '5N1PclIRSNHL' }), '5N1PclIR');
    assert.equal(extractLichessGameId(null), null);
    assert.equal(extractLichessGameId({}), null);
  });

  it('resolves player color in gameFull reliably across human, AI, nested user, and missing-account states', () => {
    const acc = { id: 'poka', username: 'Poka' };
    // Player is Black vs human
    assert.equal(
      resolveLichessMyColor(
        { white: { id: 'opp', name: 'Opponent' }, black: { id: 'poka', name: 'Poka' } },
        acc
      ),
      'b'
    );
    // Player is White vs AI when account has not loaded yet (must NOT match undefined === undefined!)
    assert.equal(
      resolveLichessMyColor(
        { white: { id: 'poka', name: 'Poka' }, black: { aiLevel: 4 } },
        null
      ),
      'w'
    );
    // Player is Black vs AI when account has not loaded yet
    assert.equal(
      resolveLichessMyColor(
        { white: { aiLevel: 5 }, black: { id: 'poka', name: 'Poka' } },
        null
      ),
      'b'
    );
    // Nested user object + fallback hintColor from gameStart
    assert.equal(
      resolveLichessMyColor(
        { white: { user: { id: 'other' } }, black: { user: { id: 'poka' } } },
        acc
      ),
      'b'
    );
    assert.equal(
      resolveLichessMyColor(
        { white: { id: 'opp' }, black: { id: 'me' } },
        null,
        'black'
      ),
      'b'
    );
  });

  it('Ensures main.ts never blocks move-0 interaction when Lichess game status is "created" or on opponentGone events', () => {
    const mainSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'main.ts'), 'utf8');
    assert.equal(
      mainSrc.includes("lichessGameStatus !== 'started'"),
      false,
      'main.ts must use isLichessGameActive() / isLichessStatusLive() so move-0 "created" games remain interactive'
    );
    assert.equal(
      mainSrc.includes("ev.type === 'opponentGone'"),
      true,
      'main.ts must handle opponentGone explicitly instead of passing it to applyLichessGameState'
    );
    const swSrc = fs.readFileSync(path.join(ROOT_DIR, 'public', 'sw.js'), 'utf8');
    assert.equal(
      swSrc.includes('self.registration.unregister()'),
      true,
      'public/sw.js must auto-unregister and purge stale caches on localhost dev server'
    );
  });

  it('aborts stalled half-open NDJSON streams via heartbeat watchdog', async () => {
    const origFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
        const signal = init?.signal;
        const body = new ReadableStream<Uint8Array>({
          start(controller) {
            signal?.addEventListener(
              'abort',
              () => {
                try {
                  controller.error(new DOMException('The operation was aborted.', 'AbortError'));
                } catch {
                  // Ignore closed stream
                }
              },
              { once: true }
            );
          },
        });
        return new Response(body, { status: 200 });
      }) as typeof fetch;

      const client = new LichessClient();
      const ac = new AbortController();
      let capturedErr: Error | null = null;
      await client.streamNdjson('https://lichess.org/api/test', {
        signal: ac.signal,
        heartbeatTimeoutMs: 45,
        onEvent: () => {},
        onError: (err) => {
          capturedErr = err;
        },
      });
      assert.ok(capturedErr, 'Expected watchdog timeout error');
      assert.match((capturedErr as Error).message, /heartbeat timeout/i);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it('keeps NDJSON stream alive on empty heartbeats and isolates onEvent exceptions', async () => {
    const origFetch = globalThis.fetch;
    const origConsoleError = console.error;
    try {
      console.error = () => {};
      const encoder = new TextEncoder();
      globalThis.fetch = (async () => {
        const body = new ReadableStream<Uint8Array>({
          async start(controller) {
            controller.enqueue(encoder.encode('\n'));
            await new Promise((r) => setTimeout(r, 25));
            controller.enqueue(encoder.encode('{"seq":1}\n\n'));
            await new Promise((r) => setTimeout(r, 25));
            controller.enqueue(encoder.encode('{"seq":2}\n'));
            controller.close();
          },
        });
        return new Response(body, { status: 200 });
      }) as typeof fetch;

      const client = new LichessClient();
      const ac = new AbortController();
      const received: number[] = [];
      let closed = false;
      let chunkActivities = 0;

      await client.streamNdjson<{ seq: number }>('https://lichess.org/api/test', {
        signal: ac.signal,
        heartbeatTimeoutMs: 65,
        onChunkActivity: () => {
          chunkActivities++;
        },
        onEvent: (ev) => {
          received.push(ev.seq);
          if (ev.seq === 1) {
            throw new Error('simulated callback failure');
          }
        },
        onClose: () => {
          closed = true;
        },
        onError: (err) => {
          assert.fail(`Unexpected stream error: ${err.message}`);
        },
      });

      assert.deepEqual(received, [1, 2]);
      assert.equal(closed, true);
      assert.ok(chunkActivities >= 3);
    } finally {
      globalThis.fetch = origFetch;
      console.error = origConsoleError;
    }
  });

  it('reassembles split multi-chunk NDJSON lines, skips corrupt JSON, and handles trailing EOF line', async () => {
    const origFetch = globalThis.fetch;
    try {
      const encoder = new TextEncoder();
      globalThis.fetch = (async () => {
        const body = new ReadableStream<Uint8Array>({
          start(controller) {
            controller.enqueue(encoder.encode('{"a":'));
            controller.enqueue(encoder.encode('10}\n{bad_json}\n{"a":2'));
            controller.enqueue(encoder.encode('0}')); // No trailing newline before EOF
            controller.close();
          },
        });
        return new Response(body, { status: 200 });
      }) as typeof fetch;

      const client = new LichessClient();
      const ac = new AbortController();
      const vals: number[] = [];
      await client.streamNdjson<{ a: number }>('https://lichess.org/api/test', {
        signal: ac.signal,
        onEvent: (ev) => vals.push(ev.a),
      });
      assert.deepEqual(vals, [10, 20]);
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it('exits streamNdjson silently when caller aborts AbortSignal', async () => {
    const origFetch = globalThis.fetch;
    try {
      globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
        const signal = init?.signal;
        const body = new ReadableStream<Uint8Array>({
          start(controller) {
            signal?.addEventListener(
              'abort',
              () => {
                try {
                  controller.error(new DOMException('Aborted', 'AbortError'));
                } catch {
                  // Ignore
                }
              },
              { once: true }
            );
          },
        });
        return new Response(body, { status: 200 });
      }) as typeof fetch;

      const client = new LichessClient();
      const ac = new AbortController();
      let errorCalled = false;
      let closeCalled = false;
      setTimeout(() => ac.abort(), 20);

      await client.streamNdjson('https://lichess.org/api/test', {
        signal: ac.signal,
        heartbeatTimeoutMs: 500,
        onEvent: () => {},
        onError: () => {
          errorCalled = true;
        },
        onClose: () => {
          closeCalled = true;
        },
      });
      assert.equal(errorCalled, false, 'Caller abort must not fire onError');
      assert.equal(closeCalled, false, 'Caller abort must not fire onClose');
    } finally {
      globalThis.fetch = origFetch;
    }
  });

  it('propagates HTTP 401 and 429 as LichessApiError and sends Bearer token', async () => {
    const origFetch = globalThis.fetch;
    try {
      let seenAuth = '';
      globalThis.fetch = (async (_input: RequestInfo | URL, init?: RequestInit) => {
        const headers = (init?.headers ?? {}) as Record<string, string>;
        seenAuth = headers.Authorization ?? '';
        return new Response(JSON.stringify({ error: 'Invalid token' }), { status: 401 });
      }) as typeof fetch;

      const client = new LichessClient();
      client.setToken('  lip_test_secret_123  ', false);
      assert.equal(client.getToken(), 'lip_test_secret_123');

      await assert.rejects(
        () => client.getAccount(),
        (err: unknown) => {
          assert.ok(err instanceof LichessApiError);
          assert.equal(err.status, 401);
          assert.equal(err.message, 'Invalid token');
          return true;
        }
      );
      assert.equal(seenAuth, 'Bearer lip_test_secret_123');

      globalThis.fetch = (async () =>
        new Response('Too Many Requests', { status: 429 })) as typeof fetch;

      await assert.rejects(
        () => client.makeMove('game123', 'e2e4'),
        (err: unknown) => err instanceof LichessApiError && err.status === 429
      );
    } finally {
      globalThis.fetch = origFetch;
    }
  });
});

describe('AI Engine & Game Review', () => {
  it('finds mate-in-1', () => {
    const res = computeSearch('6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1', 'club');
    assert.ok(res.bestMove, 'Expected a best move');
    assert.equal(res.bestMove.from, 'd1');
    assert.equal(res.bestMove.to, 'd8');
  });

  it('captures hanging queen', () => {
    const res = computeSearch('4k3/8/8/3q4/8/8/3R4/4K3 w - - 0 1', 'club');
    assert.ok(res.bestMove, 'Expected a best move');
    assert.equal(res.bestMove.from, 'd2');
    assert.equal(res.bestMove.to, 'd5');
  });

  it('returns a legal opening move from startpos', () => {
    const res = computeSearch(START_FEN, 'casual', []);
    assert.ok(res.bestMove, 'Expected a best move');
    const chess = new Chess(START_FEN);
    const move = chess.move({
      from: res.bestMove.from,
      to: res.bestMove.to,
      promotion: res.bestMove.promotion,
    });
    assert.ok(move, 'Returned move must be legal');
  });

  it('runs game review over a 4-ply sequence with valid accuracies', () => {
    const chess = new Chess();
    const fens = [chess.fen()];
    const sans = ['e4', 'e5', 'Nf3', 'Nc6'];
    for (const san of sans) {
      chess.move(san);
      fens.push(chess.fen());
    }
    const review = runGameReview(fens, sans);
    assert.equal(review.items.length, 4);
    assert.ok(review.whiteAccuracy >= 0 && review.whiteAccuracy <= 100);
    assert.ok(review.blackAccuracy >= 0 && review.blackAccuracy <= 100);
  });

  it('awards passed-pawn bonus on open files for both White and Black', () => {
    const whitePassed = evaluate(new Chess('4k3/p7/8/4P3/8/8/8/4K3 w - - 0 1'));
    const whiteBlocked = evaluate(new Chess('4k3/4p3/8/4P3/8/8/8/4K3 w - - 0 1'));
    assert.ok(
      whitePassed > whiteBlocked + 40,
      `Expected White passed pawn (${whitePassed}) > blocked (${whiteBlocked}) + 40`
    );

    const blackPassed = evaluate(new Chess('4k3/8/8/8/3p4/8/7P/4K3 b - - 0 1'));
    const blackBlocked = evaluate(new Chess('4k3/8/8/8/3p4/8/3P4/4K3 b - - 0 1'));
    assert.ok(
      blackPassed > blackBlocked + 40,
      `Expected Black passed pawn (${blackPassed}) > blocked (${blackBlocked}) + 40`
    );
  });

  it('skips standard opening book on custom/drill/Chess960 FENs', () => {
    const customFen = '4k3/8/4K3/8/8/8/4P3/8 w - - 0 1';
    const res = computeSearch(customFen, 'club', []);
    assert.ok(res.bestMove, 'Expected a legal search move');
    assert.ok(res.depth > 0, 'Expected real search depth > 0 instead of blind opening book');
  });

  it('defends back-rank mate threat instead of blundering into horizon checkmate', () => {
    // Black has Qb2; if Black greedily plays Qxa2?? White mates immediately with Rd8#.
    const res = computeSearch('6k1/5ppp/8/8/8/8/Pq3PPP/3R2K1 b - - 0 1', 'master');
    assert.ok(res.bestMove, 'Expected a best move');
    assert.notEqual(
      `${res.bestMove.from}${res.bestMove.to}`,
      'b2a2',
      'Black must not blunder into Rd8# via Qxa2??'
    );
  });

  it('promotes pawn to Queen immediately when delaying would lose the pawn', () => {
    // Black's Rook on b2 threatens ...Rb7 / ...Re2+; e8 is undefended so White must promote e7-e8=Q!
    const res = computeSearch('8/4P2k/8/8/8/8/1r6/4K3 w - - 0 1', 'club');
    assert.ok(res.bestMove);
    assert.equal(res.bestMove.from, 'e7');
    assert.equal(res.bestMove.to, 'e8');
    assert.equal(res.bestMove.promotion, 'q');
  });

  it('avoids stalemating lone King when winning with Queen + King', () => {
    // Black king trapped on h8 (8/8/5K2/8/8/6Q1/8/7k -> wait: h8 with Kf6, Qg3: Qg7# is mate, Qc7 is stalemate if Kh8/Kf7!)
    // Position: White Kf7, Qg3; Black Kh8. Qc7?? stalemates Black! Qg7# or Qh3# checkmates!
    const fen = '7k/5K2/8/8/8/6Q1/8/8 w - - 0 1';
    const res = computeSearch(fen, 'club');
    assert.ok(res.bestMove);
    const chess = new Chess(fen);
    chess.move(res.bestMove);
    assert.equal(chess.isStalemate(), false, 'Engine must not play stalemate when winning');
    assert.equal(chess.isCheckmate(), true, 'Engine should deliver mate-in-1');
  });

  it('handles terminal checkmate and stalemate positions gracefully', () => {
    // Fool's mate terminal position (White is checkmated)
    const mateFen = 'rnb1kbnr/pppp1ppp/8/4p3/6Pq/5P2/PPPPP2P/RNBQKBNR w KQkq - 1 3';
    const mateRes = computeSearch(mateFen, 'casual');
    assert.equal(mateRes.bestMove, undefined);
    assert.equal(mateRes.mateIn, 0);
    assert.ok(mateRes.scoreWhiteCp < -20000);

    // Stalemate terminal position (Black to move, no legal moves, not in check)
    const staleFen = '7k/5Q2/6K1/8/8/8/8/8 b - - 0 1';
    const staleRes = computeSearch(staleFen, 'casual');
    assert.equal(staleRes.bestMove, undefined);
    assert.equal(staleRes.scoreWhiteCp, 0);
  });

  it('plays on and finds center-hill victory in King of the Hill K vs K endgame', () => {
    const kvkFen = '4k3/8/8/8/8/4K3/8/8 w - - 0 1';
    // In standard chess, K vs K is an immediate draw by insufficient material
    const stdRes = computeSearch(kvkFen, 'club', [], 'standard');
    assert.equal(stdRes.bestMove, undefined);
    assert.equal(stdRes.scoreWhiteCp, 0);

    // In King of the Hill, K vs K is NOT a draw — White wins immediately by stepping onto d4 or e4!
    const kothRes = computeSearch(kvkFen, 'club', [], 'koth');
    assert.ok(kothRes.bestMove, 'Expected a winning KOTH King move instead of insufficient-material draw');
    assert.equal(kothRes.bestMove.from, 'e3');
    assert.ok(
      kothRes.bestMove.to === 'd4' || kothRes.bestMove.to === 'e4',
      `Expected White King to step onto center hill (d4/e4), got ${kothRes.bestMove.to}`
    );
    assert.ok(kothRes.scoreWhiteCp > 20000, `Expected decisive hill-win score, got ${kothRes.scoreWhiteCp}`);
  });

  it('returns legal moves across all 4 difficulty levels', () => {
    const tacticalFen = '4k3/5ppp/8/8/8/8/5PPP/2R1K3 w - - 0 1';
    const diffs: Difficulty[] = ['casual', 'club', 'master', 'grandmaster'];
    for (const diff of diffs) {
      const res = computeSearch(tacticalFen, diff);
      assert.ok(res.bestMove, `Expected move for ${diff}`);
      const c = new Chess(tacticalFen);
      const m = c.move(res.bestMove);
      assert.ok(m, `Illegal move returned at difficulty ${diff}`);
    }
  });

  it('flags an outright Queen hang as a blunder in runGameReview', () => {
    const c = new Chess();
    const fens = [c.fen()];
    const sans = ['e4', 'e5', 'Qh5', 'Nf6', 'Qxe5+']; // Qxe5+? Wait: Nf6 doesn't defend e5; Nc6 then Qxe5?? loses Q!
    // Build exact blunder sequence: 1. e4 e5 2. Qh5 Nc6 3. Qf5 d6 4. Qxc8?? Rxc8
    c.reset();
    const blunderSans = ['e4', 'e5', 'Qh5', 'Nc6', 'Qxe5+']; // Nxe5 wins White's Queen!
    const blunderFens = [c.fen()];
    for (const s of blunderSans) {
      c.move(s);
      blunderFens.push(c.fen());
    }
    const review = runGameReview(blunderFens, blunderSans);
    assert.equal(review.items.length, 5);
    const queenHang = review.items[4];
    assert.equal(queenHang.san, 'Qxe5+');
    assert.equal(queenHang.classification, 'blunder');
    assert.ok(queenHang.cpLoss > 260, `Expected cpLoss > 260, got ${queenHang.cpLoss}`);
  });
});

describe('3D Piece Geometry & Vertex AO Invariants', () => {
  const pieceTypes: PieceType[] = ['p', 'n', 'b', 'r', 'q', 'k'];

  it('builds all 6 Staunton templates with valid vertex normals and crevice AO colors in [0.28, 1.0]', () => {
    for (const type of pieceTypes) {
      const tpl = getPieceTemplate(type);
      assert.ok(tpl.parts.length >= 1, `Piece ${type} must have body parts`);
      assert.ok(tpl.accentParts.length >= 2, `Piece ${type} must have base & collar accent rings`);
      assert.ok(tpl.feltRadius > 0.2 && tpl.height > 0.9);

      for (const part of tpl.parts) {
        const pos = part.geometry.getAttribute('position');
        const norm = part.geometry.getAttribute('normal');
        const col = part.geometry.getAttribute('color');
        assert.ok(pos && pos.count > 0, `Missing position attribute on ${type}`);
        assert.ok(norm && norm.count === pos.count, `Missing normal attribute on ${type}`);
        assert.ok(
          col && col.count === pos.count,
          `Missing vertex color AO attribute on ${type} (would render black with vertexColors: true!)`
        );

        for (let i = 0; i < pos.count; i++) {
          assert.ok(
            Number.isFinite(pos.getX(i)) &&
              Number.isFinite(pos.getY(i)) &&
              Number.isFinite(pos.getZ(i)),
            `NaN/Infinite vertex position on ${type}`
          );
          const r = col.getX(i);
          assert.ok(r >= 0.279 && r <= 1.001, `AO color ${r} out of [0.28, 1.0] range on ${type}`);
        }
      }
    }
  });

  it('assigns cardinal-red bishopCap role on Bishop tip, Queen cushion, and King cushion, with zero shadows', () => {
    const bodyMat = new THREE.MeshBasicMaterial();
    const feltMat = new THREE.MeshBasicMaterial();
    const accentMat = new THREE.MeshBasicMaterial();
    const capMat = new THREE.MeshBasicMaterial();

    for (const type of pieceTypes) {
      const wGroup = createPieceGroup(type, 'w', bodyMat, feltMat, accentMat, capMat);
      const bGroup = createPieceGroup(type, 'b', bodyMat, feltMat, accentMat, capMat);
      assert.equal(wGroup.rotation.y, 0);
      assert.equal(bGroup.rotation.y, Math.PI);

      let capMeshCount = 0;
      wGroup.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          assert.equal(obj.castShadow, false, `Mesh ${obj.name} on ${type} must not cast shadow`);
          assert.equal(obj.receiveShadow, false, `Mesh ${obj.name} on ${type} must not receive shadow`);
          if (obj.name === 'bishopCap') capMeshCount++;
        }
      });

      if (type === 'b' || type === 'q' || type === 'k') {
        assert.equal(capMeshCount, 1, `Expected 1 cardinal-red cap/cushion mesh on ${type}`);
      } else {
        assert.equal(capMeshCount, 0, `Expected 0 bishopCap meshes on ${type}`);
      }
    }
  });
});

describe('Static Invariants & PWA Manifest', () => {
  it('has valid public/manifest.webmanifest', () => {
    const raw = fs.readFileSync(path.join(ROOT_DIR, 'public', 'manifest.webmanifest'), 'utf8');
    const manifest = JSON.parse(raw) as Record<string, unknown>;
    assert.ok(typeof manifest.name === 'string' && manifest.name.length > 0);
    assert.ok(typeof manifest.start_url === 'string' && manifest.start_url.length > 0);
    assert.ok(typeof manifest.display === 'string' && manifest.display.length > 0);
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0);
  });

  it('keeps piece shadows disabled in boardScene and pieceGeometry', () => {
    const boardSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'boardScene.ts'), 'utf8');
    assert.ok(
      boardSrc.includes('this.shadowsGroup.visible = false'),
      'boardScene.ts must keep shadowsGroup hidden'
    );
    const pieceSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'pieceGeometry.ts'), 'utf8');
    assert.equal(
      pieceSrc.includes('castShadow = true'),
      false,
      'pieceGeometry.ts must not enable castShadow'
    );
  });

  it('verifies every document.getElementById(...) in src/main.ts exists in index.html and public PWA assets exist', () => {
    const html = fs.readFileSync(path.join(ROOT_DIR, 'index.html'), 'utf8');
    const htmlIds = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((m) => m[1]));

    const mainSrc = fs.readFileSync(path.join(ROOT_DIR, 'src', 'main.ts'), 'utf8');
    const referencedIds = [...mainSrc.matchAll(/getElementById\('([^']+)'\)/g)].map((m) => m[1]);
    assert.ok(referencedIds.length >= 60, 'Expected to scan 60+ DOM IDs in main.ts');

    for (const id of referencedIds) {
      assert.ok(htmlIds.has(id), `DOM element #${id} referenced in src/main.ts is missing from index.html`);
    }

    assert.ok(fs.existsSync(path.join(ROOT_DIR, 'public', 'sw.js')), 'public/sw.js must exist');
    assert.ok(fs.existsSync(path.join(ROOT_DIR, 'public', 'icon.svg')), 'public/icon.svg must exist');
  });
});
