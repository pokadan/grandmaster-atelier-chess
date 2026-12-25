import { Chess, type Move, type Square } from 'chess.js';
import type {
  ChessVariant,
  Difficulty,
  EngineRequest,
  EngineResponse,
  GameReviewResult,
  MoveClass,
  MoveReviewItem,
  PieceType,
} from '../types';

// PeSTO tapered middlegame/endgame material & piece-square tables (from White's perspective, index 0 = a8 .. 63 = h1)
const MG_VALUE: Record<PieceType, number> = { p: 82, n: 337, b: 365, r: 477, q: 1025, k: 0 };
const EG_VALUE: Record<PieceType, number> = { p: 94, n: 281, b: 297, r: 512, q: 936, k: 0 };
const GAME_PHASE_INC: Record<PieceType, number> = { p: 0, n: 1, b: 1, r: 2, q: 4, k: 0 };

const MG_PAWN = [
   0,   0,   0,   0,   0,   0,   0,   0,
  98, 134,  61,  95,  68, 126,  34, -11,
  -6,   7,  26,  31,  65,  56,  25, -20,
 -14,  13,   6,  21,  23,  12,  17, -23,
 -27,  -2,  -5,  12,  17,   6,  10, -25,
 -26,  -4,  -4, -10,   3,   3,  33, -12,
 -35,  -1, -20, -23, -15,  24,  38, -22,
   0,   0,   0,   0,   0,   0,   0,   0,
];
const EG_PAWN = [
   0,   0,   0,   0,   0,   0,   0,   0,
 178, 173, 158, 134, 147, 132, 165, 187,
  94, 100,  85,  67,  56,  53,  82,  84,
  32,  24,  13,   5,  -2,   4,  17,  17,
  13,   9,  -3,  -7,  -7,  -8,   3,  -1,
   4,   7,  -6,   1,   0,  -5,  -1,  -8,
  13,   8,   8,  10,  13,   0,   2,  -7,
   0,   0,   0,   0,   0,   0,   0,   0,
];
const MG_KNIGHT = [
 -167, -89, -34, -49,  61, -97, -15,-107,
  -73, -41,  72,  36,  23,  62,   7, -17,
  -47,  60,  37,  65,  84, 129,  73,  44,
   -9,  17,  19,  53,  37,  69,  18,  22,
  -13,   4,  16,  13,  28,  19,  21,  -8,
  -23,  -9,  12,  10,  19,  17,  25, -16,
  -29, -53, -12,  -3,  -1,  18, -14, -19,
 -105, -21, -58, -33, -17, -28, -19, -23,
];
const EG_KNIGHT = [
  -58, -38, -13, -28, -31, -27, -63, -99,
  -25,  -8, -25,  -2,  -9, -25, -24, -52,
  -24, -20,  10,   9,  -1,  -9, -19, -41,
  -17,   3,  22,  22,  22,  11,   8, -18,
  -18,  -6,  16,  25,  16,  17,   4, -18,
  -23,  -3,  -1,  15,  10,  -3, -20, -22,
  -42, -20, -10,  -5,  -2, -20, -23, -44,
  -29, -51, -23, -15, -22, -18, -50, -64,
];
const MG_BISHOP = [
  -29,   4, -82, -37, -25, -42,   7,  -8,
  -26,  16, -18, -13,  30,  59,  18, -47,
  -16,  37,  43,  40,  35,  50,  37,  -2,
   -4,   5,  19,  50,  37,  37,   7,  -2,
   -6,  13,  13,  26,  34,  12,  10,   4,
    0,  15,  15,  15,  14,  27,  18,  10,
    4,  15,  16,   0,   7,  21,  33,   1,
  -33,  -3, -14, -21, -13, -12, -39, -21,
];
const EG_BISHOP = [
  -14, -21, -11,  -8,  -7,  -9, -17, -24,
   -8,  -4,   7, -12,  -3, -13,  -4, -14,
    2,  -8,   0,  -1,  -2,   6,   0,   4,
   -3,   9,  12,   9,  14,  10,   3,   2,
   -6,   3,  13,  19,   7,  10,  -3,  -9,
  -12,  -3,   8,  10,  13,   3,  -7, -15,
  -14, -18,  -7,  -1,   4,  -9, -15, -27,
  -23,  -9, -23,  -5,  -9, -16,  -5, -17,
];
const MG_ROOK = [
   32,  42,  32,  51,  63,   9,  31,  43,
   27,  32,  58,  62,  80,  67,  26,  44,
   -5,  19,  26,  36,  17,  45,  61,  16,
  -24, -11,   7,  26,  24,  35,  -8, -20,
  -36, -26, -12,  -1,   9,  -7,   6, -23,
  -45, -25, -16, -17,   3,   0,  -5, -33,
  -44, -16, -20,  -9,  -1,  11,  -6, -71,
  -19, -13,   1,  17,  16,   7, -37, -26,
];
const EG_ROOK = [
   13,  10,  18,  15,  12,  12,   8,   5,
   11,  13,  13,  11,  -3,   3,   8,   3,
    7,   7,   7,   5,   4,  -3,  -5,  -3,
    4,   3,  13,   1,   2,   1,  -1,   2,
    3,   5,   8,   4,  -5,  -6,  -8, -11,
   -4,   0,  -5,  -1,  -7, -12,  -8, -16,
   -6,  -6,   0,   2,  -9,  -9, -11,  -3,
   -9,   2,   3,  -1,  -5, -13,   4, -20,
];
const MG_QUEEN = [
  -28,   0,  29,  12,  59,  44,  43,  45,
  -24, -39,  -5,   1, -16,  57,  28,  54,
  -13, -17,   7,   8,  29,  56,  47,  57,
  -27, -27, -16, -16,  -1,  17,  -2,   1,
   -9, -26,  -9, -10,  -2,  -4,   3,  -3,
  -14,   2, -11,  -2,  -5,   2,  14,   5,
  -35,  -8,  11,   2,   8,  15,  -3,   1,
   -1, -18,  -9,  10, -15, -25, -31, -50,
];
const EG_QUEEN = [
   -9,  22,  22,  27,  27,  19,  10,  20,
  -17,  20,  32,  41,  58,  25,  30,   0,
  -20,   6,   9,  49,  47,  35,  19,   9,
    3,  22,  24,  45,  57,  40,  57,  36,
  -18,  28,  19,  47,  31,  34,  39,  23,
  -16, -27,  15,   6,   9,  17,  10,   5,
  -22, -23, -30, -16, -16, -23, -36, -32,
  -33, -28, -22, -43,  -5, -32, -20, -41,
];
const MG_KING = [
  -65,  23,  16, -15, -56, -34,   2,  13,
   29,  -1, -20,  -7,  -8,  -4, -38, -29,
   -9,  24,   2, -16, -20,   6,  22, -22,
  -17, -20, -12, -27, -30, -25, -14, -36,
  -49,  -1, -27, -39, -46, -44, -33, -51,
  -14, -14, -22, -46, -44, -30, -15, -27,
    1,   7,  -8, -64, -43, -16,   9,   8,
  -15,  36,  12, -54,   8, -28,  24,  14,
];
const EG_KING = [
  -74, -35, -18, -18, -11,  15,   4, -17,
  -12,  17,  14,  17,  17,  38,  23,  11,
   10,  17,  23,  15,  20,  45,  44,  13,
   -8,  22,  24,  27,  26,  33,  26,   3,
  -18,  -4,  21,  24,  27,  23,   9, -11,
  -19,  -3,  11,  21,  23,  16,   7,  -9,
  -27, -11,   4,  13,  14,   4,  -5, -17,
  -53, -34, -21, -11, -28, -14, -24, -43,
];

const MG_TABLES: Record<PieceType, number[]> = {
  p: MG_PAWN,
  n: MG_KNIGHT,
  b: MG_BISHOP,
  r: MG_ROOK,
  q: MG_QUEEN,
  k: MG_KING,
};
const EG_TABLES: Record<PieceType, number[]> = {
  p: EG_PAWN,
  n: EG_KNIGHT,
  b: EG_BISHOP,
  r: EG_ROOK,
  q: EG_QUEEN,
  k: EG_KING,
};

// Curated opening book (UCI move sequences -> candidate replies)
const OPENING_BOOK: Record<string, string[]> = {
  '': ['e2e4', 'd2d4', 'c2c4', 'g1f3'],
  'e2e4': ['e7e5', 'c7c5', 'e7e6', 'c7c6'],
  'e2e4 e7e5': ['g1f3', 'b1c3', 'f1c4'],
  'e2e4 e7e5 g1f3': ['b8c6', 'g8f6'],
  'e2e4 e7e5 g1f3 b8c6': ['f1b5', 'f1c4', 'd2d4'],
  'e2e4 e7e5 g1f3 b8c6 f1b5': ['a7a6', 'g8f6'],
  'e2e4 e7e5 g1f3 b8c6 f1b5 a7a6': ['b5a4'],
  'e2e4 e7e5 g1f3 b8c6 f1c4': ['f8c5', 'g8f6'],
  'e2e4 c7c5': ['g1f3', 'b1c3'],
  'e2e4 c7c5 g1f3': ['d7d6', 'b8c6', 'e7e6'],
  'e2e4 c7c5 g1f3 d7d6': ['d2d4'],
  'e2e4 c7c5 g1f3 d7d6 d2d4': ['c5d4'],
  'e2e4 c7c5 g1f3 d7d6 d2d4 c5d4': ['f3d4'],
  'e2e4 e7e6': ['d2d4'],
  'e2e4 e7e6 d2d4': ['d7d5'],
  'e2e4 c7c6': ['d2d4'],
  'e2e4 c7c6 d2d4': ['d7d5'],
  'd2d4': ['d7d5', 'g8f6'],
  'd2d4 d7d5': ['c2c4', 'c1f4'],
  'd2d4 d7d5 c2c4': ['e7e6', 'c7c6', 'd5c4'],
  'd2d4 d7d5 c2c4 e7e6': ['b1c3', 'g1f3'],
  'd2d4 g8f6': ['c2c4', 'c1f4'],
  'd2d4 g8f6 c2c4': ['g7g6', 'e7e6'],
  'd2d4 g8f6 c2c4 g7g6': ['b1c3'],
  'd2d4 g8f6 c2c4 e7e6': ['b1c3', 'g1f3'],
  'c2c4': ['e7e5', 'c7c5', 'g8f6'],
  'g1f3': ['d7d5', 'g8f6', 'c7c5'],
};

const MATE_SCORE = 30000;
const INF = 100000;
const MAX_TT_SIZE = 80000;

interface TTEntry {
  depth: number;
  score: number;
  flag: 0 | 1 | 2; // 0=exact, 1=lowerbound, 2=upperbound
  bestUci?: string;
}

const tt = new Map<string, TTEntry>();

function ttSet(key: string, entry: TTEntry): void {
  if (tt.size >= MAX_TT_SIZE) {
    tt.clear();
  }
  tt.set(key, entry);
}

function moveToUci(m: Move): string {
  return m.from + m.to + (m.promotion ?? '');
}

const MATE_BOUND = MATE_SCORE - 500;

function scoreToTT(score: number, ply: number): number {
  if (score > MATE_BOUND) return score + ply;
  if (score < -MATE_BOUND) return score - ply;
  return score;
}

function scoreFromTT(score: number, ply: number): number {
  if (score > MATE_BOUND) return score - ply;
  if (score < -MATE_BOUND) return score + ply;
  return score;
}

const KOTH_HILL_SQUARES: readonly Square[] = ['d4', 'e4', 'd5', 'e5'];

function getKothWinner(chess: Chess): 'w' | 'b' | null {
  for (const sq of KOTH_HILL_SQUARES) {
    const p = chess.get(sq);
    if (p && p.type === 'k') return p.color;
  }
  return null;
}

function isVariantDraw(chess: Chess, isKoth: boolean): boolean {
  if (!chess.isDraw()) return false;
  if (isKoth && chess.isInsufficientMaterial()) {
    const halfmoves = parseInt(chess.fen().split(' ')[4] ?? '0', 10);
    return chess.isStalemate() || chess.isThreefoldRepetition() || halfmoves >= 100;
  }
  return true;
}

/** Static evaluation from the side-to-move's perspective (in centipawns). */
export function evaluate(chess: Chess, isKoth = false): number {
  const board = chess.board();
  let mgW = 0;
  let mgB = 0;
  let egW = 0;
  let egB = 0;
  let phase = 0;
  let bishopsW = 0;
  let bishopsB = 0;
  const whitePawnsFile = new Int8Array(8);
  const blackPawnsFile = new Int8Array(8);
  const whitePawnMaxRank = new Int8Array(8).fill(-1);
  const whitePawnMinRank = new Int8Array(8).fill(8);
  const blackPawnMaxRank = new Int8Array(8).fill(-1);
  const blackPawnMinRank = new Int8Array(8).fill(8);

  for (let r = 0; r < 8; r++) {
    for (let f = 0; f < 8; f++) {
      const piece = board[r][f];
      if (!piece) continue;
      const t = piece.type;
      phase += GAME_PHASE_INC[t];
      const idx = r * 8 + f;
      const hillDist =
        isKoth && t === 'k'
          ? Math.max(
              Math.min(Math.abs(f - 3), Math.abs(f - 4)),
              Math.min(Math.abs(r - 3), Math.abs(r - 4))
            )
          : 0;
      const hillBonus = isKoth && t === 'k' ? (3 - Math.min(3, hillDist)) * 42 : 0;
      if (piece.color === 'w') {
        mgW += MG_VALUE[t] + MG_TABLES[t][idx] + hillBonus;
        egW += EG_VALUE[t] + EG_TABLES[t][idx] + hillBonus;
        if (t === 'b') bishopsW++;
        if (t === 'p') {
          whitePawnsFile[f]++;
          const rank = 7 - r;
          if (rank > whitePawnMaxRank[f]) whitePawnMaxRank[f] = rank;
          if (rank < whitePawnMinRank[f]) whitePawnMinRank[f] = rank;
        }
      } else {
        const flippedIdx = (7 - r) * 8 + f;
        mgB += MG_VALUE[t] + MG_TABLES[t][flippedIdx] + hillBonus;
        egB += EG_VALUE[t] + EG_TABLES[t][flippedIdx] + hillBonus;
        if (t === 'b') bishopsB++;
        if (t === 'p') {
          blackPawnsFile[f]++;
          const rank = 7 - r;
          if (rank > blackPawnMaxRank[f]) blackPawnMaxRank[f] = rank;
          if (rank < blackPawnMinRank[f]) blackPawnMinRank[f] = rank;
        }
      }
    }
  }

  // Bishop pair bonus
  if (bishopsW >= 2) {
    mgW += 30;
    egW += 45;
  }
  if (bishopsB >= 2) {
    mgB += 30;
    egB += 45;
  }

  // Passed pawn bonus + doubled pawn penalty
  for (let f = 0; f < 8; f++) {
    if (whitePawnsFile[f] > 1) {
      mgW -= 10 * (whitePawnsFile[f] - 1);
      egW -= 16 * (whitePawnsFile[f] - 1);
    }
    if (blackPawnsFile[f] > 1) {
      mgB -= 10 * (blackPawnsFile[f] - 1);
      egB -= 16 * (blackPawnsFile[f] - 1);
    }
    if (whitePawnMaxRank[f] >= 3) {
      const rank = whitePawnMaxRank[f];
      const blocked =
        blackPawnMaxRank[f] > rank ||
        (f > 0 && blackPawnMaxRank[f - 1] > rank) ||
        (f < 7 && blackPawnMaxRank[f + 1] > rank);
      if (!blocked) {
        const bonus = (rank - 1) * 14;
        mgW += bonus * 0.6;
        egW += bonus * 1.4;
      }
    }
    if (blackPawnMinRank[f] <= 4) {
      const rank = blackPawnMinRank[f];
      const blocked =
        whitePawnMinRank[f] < rank ||
        (f > 0 && whitePawnMinRank[f - 1] < rank) ||
        (f < 7 && whitePawnMinRank[f + 1] < rank);
      if (!blocked) {
        const bonus = (6 - rank) * 14;
        mgB += bonus * 0.6;
        egB += bonus * 1.4;
      }
    }
  }

  const mgPhase = Math.min(24, phase);
  const egPhase = 24 - mgPhase;
  const whiteScore = ((mgW - mgB) * mgPhase + (egW - egB) * egPhase) / 24;

  // Small tempo bonus
  return Math.round(chess.turn() === 'w' ? whiteScore + 10 : -whiteScore + 10);
}

const MVV_VAL: Record<PieceType, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 100 };

// Killer moves (2 quiet beta-cutoff slots per ply) & history heuristic for deeper Grandmaster search
const killers: Array<[string | undefined, string | undefined]> = Array.from(
  { length: 32 },
  () => [undefined, undefined]
);
const historyTable = new Map<string, number>();

function scoreMove(m: Move, ttBestUci?: string, ply = 0): number {
  const uci = moveToUci(m);
  if (ttBestUci && uci === ttBestUci) return 1000000;
  let score = 0;
  if (m.captured) {
    score += 10000 + MVV_VAL[m.captured] * 100 - MVV_VAL[m.piece] * 10;
  }
  if (m.promotion) {
    score += 8000 + MVV_VAL[m.promotion] * 100;
  }
  if (!m.captured && ply < 32) {
    const k = killers[ply];
    if (k[0] === uci) score += 6500;
    else if (k[1] === uci) score += 5500;
    score += historyTable.get(uci) ?? 0;
  }
  if (m.flags.includes('k') || m.flags.includes('q')) {
    score += 500;
  }
  if (m.san.includes('+')) score += 250;
  return score;
}

interface SearchContext {
  deadline: number;
  stopped: boolean;
  nodes: number;
  isKoth: boolean;
}

function quiescence(
  chess: Chess,
  alpha: number,
  beta: number,
  ply: number,
  qDepth: number,
  ctx: SearchContext
): number {
  ctx.nodes++;
  if ((ctx.nodes & 127) === 0 && performance.now() > ctx.deadline) {
    ctx.stopped = true;
    return 0;
  }

  if (ctx.isKoth) {
    const hillWinner = getKothWinner(chess);
    if (hillWinner) {
      return hillWinner === chess.turn() ? MATE_SCORE - ply : -MATE_SCORE + ply;
    }
  }

  if (isVariantDraw(chess, ctx.isKoth)) return 0;

  const inCheck = chess.inCheck();
  if (inCheck) {
    const evasions = chess.moves({ verbose: true });
    if (evasions.length === 0) {
      return -MATE_SCORE + ply;
    }
    if (qDepth >= 8) {
      return evaluate(chess, ctx.isKoth);
    }
    evasions.sort((a, b) => scoreMove(b) - scoreMove(a));
    for (const m of evasions) {
      chess.move(m);
      const score = -quiescence(chess, -beta, -alpha, ply + 1, qDepth + 1, ctx);
      chess.undo();
      if (ctx.stopped) return 0;
      if (score >= beta) return beta;
      if (score > alpha) alpha = score;
    }
    return alpha;
  }

  const standPat = evaluate(chess, ctx.isKoth);
  if (standPat >= beta) return beta;
  if (standPat > alpha) alpha = standPat;
  if (qDepth >= 8) return alpha;

  const tacticalMoves = chess
    .moves({ verbose: true })
    .filter((m) => m.captured || m.promotion);
  tacticalMoves.sort((a, b) => scoreMove(b) - scoreMove(a));

  for (const m of tacticalMoves) {
    chess.move(m);
    const score = -quiescence(chess, -beta, -alpha, ply + 1, qDepth + 1, ctx);
    chess.undo();
    if (ctx.stopped) return 0;
    if (score >= beta) return beta;
    if (score > alpha) alpha = score;
  }
  return alpha;
}

function negamax(
  chess: Chess,
  depth: number,
  alpha: number,
  beta: number,
  ply: number,
  ctx: SearchContext
): number {
  ctx.nodes++;
  if ((ctx.nodes & 127) === 0 && performance.now() > ctx.deadline) {
    ctx.stopped = true;
    return 0;
  }

  if (ctx.isKoth) {
    const hillWinner = getKothWinner(chess);
    if (hillWinner) {
      return hillWinner === chess.turn() ? MATE_SCORE - ply : -MATE_SCORE + ply;
    }
  }

  if (isVariantDraw(chess, ctx.isKoth)) return 0;

  if (depth <= 0) {
    return quiescence(chess, alpha, beta, ply, 0, ctx);
  }

  const fenKey = ctx.isKoth ? `koth:${chess.fen()}` : chess.fen();
  const origAlpha = alpha;
  const cached = tt.get(fenKey);
  if (cached && cached.depth >= depth && ply > 0) {
    const cachedScore = scoreFromTT(cached.score, ply);
    if (cached.flag === 0) return cachedScore;
    if (cached.flag === 1 && cachedScore > alpha) alpha = cachedScore;
    else if (cached.flag === 2 && cachedScore < beta) beta = cachedScore;
    if (alpha >= beta) return cachedScore;
  }

  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) {
    if (chess.inCheck()) return -MATE_SCORE + ply;
    return 0;
  }

  moves.sort((a, b) => scoreMove(b, cached?.bestUci, ply) - scoreMove(a, cached?.bestUci, ply));

  let bestScore = -INF;
  let bestUci = moveToUci(moves[0]);

  for (const m of moves) {
    chess.move(m);
    const score = -negamax(chess, depth - 1, -beta, -alpha, ply + 1, ctx);
    chess.undo();
    if (ctx.stopped) return 0;

    if (score > bestScore) {
      bestScore = score;
      bestUci = moveToUci(m);
    }
    if (score > alpha) alpha = score;
    if (alpha >= beta) {
      if (!m.captured && ply < 32) {
        const uci = moveToUci(m);
        if (killers[ply][0] !== uci) {
          killers[ply][1] = killers[ply][0];
          killers[ply][0] = uci;
        }
        historyTable.set(uci, Math.min(4000, (historyTable.get(uci) ?? 0) + depth * depth));
      }
      break;
    }
  }

  let flag: 0 | 1 | 2 = 0;
  if (bestScore <= origAlpha) flag = 2;
  else if (bestScore >= beta) flag = 1;
  ttSet(fenKey, { depth, score: scoreToTT(bestScore, ply), flag, bestUci });

  return bestScore;
}

const DIFFICULTY_CFG: Record<
  Difficulty,
  { maxDepth: number; timeMs: number; noiseCp: number; useBook: boolean }
> = {
  casual: { maxDepth: 2, timeMs: 220, noiseCp: 90, useBook: false },
  club: { maxDepth: 3, timeMs: 450, noiseCp: 18, useBook: true },
  master: { maxDepth: 4, timeMs: 900, noiseCp: 0, useBook: true },
  grandmaster: { maxDepth: 6, timeMs: 1750, noiseCp: 0, useBook: true },
};

export function computeSearch(
  fen: string,
  difficulty: Difficulty,
  historyUci?: string[],
  variant: ChessVariant = 'standard'
): { bestMove?: { from: string; to: string; promotion?: PieceType }; scoreWhiteCp: number; mateIn?: number; depth: number } {
  const chess = new Chess(fen);
  const cfg = DIFFICULTY_CFG[difficulty];
  const turnSign = chess.turn() === 'w' ? 1 : -1;
  const isKoth = variant === 'koth';

  if (isKoth) {
    const hillWinner = getKothWinner(chess);
    if (hillWinner) {
      return {
        scoreWhiteCp: hillWinner === 'w' ? MATE_SCORE : -MATE_SCORE,
        mateIn: 0,
        depth: 0,
      };
    }
  }

  if (chess.isCheckmate() || isVariantDraw(chess, isKoth)) {
    let score = 0;
    let mateIn: number | undefined;
    if (chess.isCheckmate()) {
      score = -MATE_SCORE * turnSign;
      mateIn = 0;
    }
    return { scoreWhiteCp: score, mateIn, depth: 0 };
  }

  // Opening book lookup (only valid when game started from standard chess starting position)
  if (!isKoth && cfg.useBook && historyUci && historyUci.length <= 10) {
    let matchesStandardStart = true;
    const verifyChess = new Chess();
    for (const uci of historyUci) {
      try {
        const m = verifyChess.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: uci[4] || undefined,
        });
        if (!m) {
          matchesStandardStart = false;
          break;
        }
      } catch {
        matchesStandardStart = false;
        break;
      }
    }
    if (matchesStandardStart && verifyChess.fen().split(' ')[0] === fen.split(' ')[0]) {
      const key = historyUci.join(' ');
      const candidates = OPENING_BOOK[key];
      if (candidates && candidates.length > 0) {
        const legal = chess.moves({ verbose: true });
        const legalBook = candidates.filter((uci) => legal.some((m) => moveToUci(m) === uci));
        if (legalBook.length > 0) {
          const pick = legalBook[Math.floor(Math.random() * legalBook.length)];
          const evalWhite = evaluate(chess) * turnSign;
          return {
            bestMove: {
              from: pick.slice(0, 2),
              to: pick.slice(2, 4),
              promotion: (pick[4] as PieceType) || undefined,
            },
            scoreWhiteCp: evalWhite,
            depth: 0,
          };
        }
      }
    }
  }

  const rootMoves = chess.moves({ verbose: true });
  if (rootMoves.length === 1) {
    const m = rootMoves[0];
    return {
      bestMove: { from: m.from, to: m.to, promotion: m.promotion as PieceType | undefined },
      scoreWhiteCp: evaluate(chess, isKoth) * turnSign,
      depth: 1,
    };
  }

  const deadline = performance.now() + cfg.timeMs;
  const ctx: SearchContext = { deadline, stopped: false, nodes: 0, isKoth };
  const rootKey = isKoth ? `koth:${fen}` : fen;

  const ttInit = tt.get(rootKey);
  rootMoves.sort((a, b) => scoreMove(b, ttInit?.bestUci) - scoreMove(a, ttInit?.bestUci));
  let bestMove: Move = rootMoves[0];
  let bestScoreSide = evaluate(chess, isKoth);
  let completedDepth = 0;

  for (let depth = 1; depth <= cfg.maxDepth; depth++) {
    const scored: Array<{ move: Move; score: number }> = [];
    const ttEntry = tt.get(rootKey);
    rootMoves.sort((a, b) => scoreMove(b, ttEntry?.bestUci) - scoreMove(a, ttEntry?.bestUci));

    let alpha = -INF;
    const beta = INF;
    let iterStopped = false;
    let iterBestMove: Move = rootMoves[0];
    let iterBestScore = -INF;

    for (const m of rootMoves) {
      const searchAlpha =
        cfg.noiseCp > 0 && alpha > -INF + cfg.noiseCp + 1 ? alpha - cfg.noiseCp - 1 : alpha;
      chess.move(m);
      const score = -negamax(chess, depth - 1, -beta, -searchAlpha, 1, ctx);
      chess.undo();
      if (ctx.stopped) {
        iterStopped = true;
        break;
      }
      if (score > iterBestScore) {
        iterBestScore = score;
        iterBestMove = m;
      }
      if (score > searchAlpha || scored.length === 0) {
        scored.push({ move: m, score });
      }
      if (score > alpha) alpha = score;
    }

    if (iterStopped) break;

    completedDepth = depth;

    if (cfg.noiseCp > 0) {
      const nearBest = scored
        .filter((c) => c.score >= iterBestScore - cfg.noiseCp)
        .sort((a, b) => b.score - a.score)
        .slice(0, 3);
      if (nearBest.length > 1) {
        const noisy = nearBest.map((c) => ({
          move: c.move,
          score: c.score + (Math.random() - 0.5) * 2 * cfg.noiseCp,
        }));
        noisy.sort((a, b) => b.score - a.score);
        bestMove = noisy[0].move;
      } else {
        bestMove = iterBestMove;
      }
      bestScoreSide = iterBestScore;
    } else {
      bestMove = iterBestMove;
      bestScoreSide = iterBestScore;
    }

    ttSet(rootKey, {
      depth,
      score: bestScoreSide,
      flag: 0,
      bestUci: moveToUci(bestMove),
    });

    if (Math.abs(bestScoreSide) > MATE_SCORE - 100) break;
  }

  const scoreWhiteCp = bestScoreSide * turnSign;
  let mateIn: number | undefined;
  if (Math.abs(bestScoreSide) > MATE_SCORE - 200) {
    const pliesToMate = MATE_SCORE - Math.abs(bestScoreSide);
    const fullMoves = Math.max(1, Math.ceil(pliesToMate / 2));
    mateIn = scoreWhiteCp > 0 ? fullMoves : -fullMoves;
  }

  return {
    bestMove: {
      from: bestMove.from,
      to: bestMove.to,
      promotion: bestMove.promotion as PieceType | undefined,
    },
    scoreWhiteCp,
    mateIn,
    depth: completedDepth,
  };
}

function winProbFromCp(cp: number): number {
  const clamped = Math.max(-1500, Math.min(1500, cp));
  return 50 + 50 * (2 / (1 + Math.exp(-0.00368208 * clamped)) - 1);
}

export function runGameReview(
  fens: string[],
  sans: string[],
  variant: ChessVariant = 'standard'
): GameReviewResult {
  // fens has length sans.length + 1 (fens[0] = starting position)
  const isKoth = variant === 'koth';
  const evalsWhiteCp: number[] = [];
  for (const fen of fens) {
    const chess = new Chess(fen);
    if (isKoth) {
      const hillWinner = getKothWinner(chess);
      if (hillWinner) {
        evalsWhiteCp.push(hillWinner === 'w' ? MATE_SCORE : -MATE_SCORE);
        continue;
      }
    }
    if (chess.isCheckmate()) {
      evalsWhiteCp.push(chess.turn() === 'w' ? -MATE_SCORE : MATE_SCORE);
      continue;
    }
    if (isVariantDraw(chess, isKoth)) {
      evalsWhiteCp.push(0);
      continue;
    }
    let sideScore = evaluate(chess, isKoth);
    const deadline = performance.now() + 90;
    for (let d = 1; d <= 2; d++) {
      const ctx: SearchContext = {
        deadline,
        stopped: false,
        nodes: 0,
        isKoth,
      };
      const candidate = negamax(chess, d, -INF, INF, 0, ctx);
      if (ctx.stopped) break;
      sideScore = candidate;
    }
    const scoreW = chess.turn() === 'w' ? sideScore : -sideScore;
    evalsWhiteCp.push(Math.max(-1200, Math.min(1200, scoreW)));
  }

  const items: MoveReviewItem[] = [];
  const wAccs: number[] = [];
  const bAccs: number[] = [];

  for (let i = 0; i < sans.length; i++) {
    const isWhite = i % 2 === 0;
    const beforeW = evalsWhiteCp[i] ?? 0;
    const afterW = evalsWhiteCp[i + 1] ?? beforeW;

    const beforeMover = isWhite ? beforeW : -beforeW;
    const afterMover = isWhite ? afterW : -afterW;
    const cpLoss = Math.max(0, beforeMover - afterMover);

    const wpBefore = winProbFromCp(beforeMover);
    const wpAfter = winProbFromCp(afterMover);
    const acc = Math.max(0, Math.min(100, 103.1668 * Math.exp(-0.04354 * Math.max(0, wpBefore - wpAfter)) - 3.1669));
    if (isWhite) wAccs.push(acc);
    else bAccs.push(acc);

    let classification: MoveClass = 'good';
    if (cpLoss > 260) classification = 'blunder';
    else if (cpLoss > 125) classification = 'mistake';
    else if (cpLoss > 55) classification = 'inaccuracy';
    else if (cpLoss <= 12 && wpAfter - wpBefore > 6) classification = 'brilliant';
    else if (cpLoss <= 18) classification = 'best';

    items.push({
      ply: i + 1,
      san: sans[i],
      scoreCp: afterW,
      cpLoss: Math.round(cpLoss),
      classification,
    });
  }

  const avg = (arr: number[]) => (arr.length ? Math.round((arr.reduce((a, b) => a + b, 0) / arr.length) * 10) / 10 : 100);
  return {
    whiteAccuracy: avg(wAccs),
    blackAccuracy: avg(bAccs),
    items,
  };
}

if (typeof self !== 'undefined') {
  self.onmessage = (event: MessageEvent<EngineRequest>) => {
    const req = event.data;
    if (req.type === 'review') {
      const review = runGameReview(req.fens ?? [], req.sans ?? [], req.variant);
      const lastCp = review.items.length > 0 ? review.items[review.items.length - 1].scoreCp : 0;
      const out: EngineResponse = {
        id: req.id,
        type: 'review',
        scoreCp: lastCp,
        review,
      };
      self.postMessage(out);
      return;
    }
    if (req.type === 'eval') {
      const res = computeSearch(req.fen, 'casual', undefined, req.variant);
      const out: EngineResponse = {
        id: req.id,
        type: 'eval',
        scoreCp: res.scoreWhiteCp,
        mateIn: res.mateIn,
        depth: res.depth,
      };
      self.postMessage(out);
      return;
    }

    const searchDiff: Difficulty = req.type === 'hint' ? 'master' : req.difficulty;
    const res = computeSearch(req.fen, searchDiff, req.historyUci, req.variant);
    const out: EngineResponse = {
      id: req.id,
      type: req.type,
      bestMove: res.bestMove,
      scoreCp: res.scoreWhiteCp,
      mateIn: res.mateIn,
      depth: res.depth,
    };
    self.postMessage(out);
  };
}
