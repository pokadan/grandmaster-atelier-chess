import type { LichessTvChannel } from './types';

export const LICHESS_TOKEN_STORAGE_KEY = 'grandmaster_atelier_lichess_token';
export const LICHESS_ACTIVE_GAME_STORAGE_KEY = 'grandmaster_atelier_lichess_game_id';

export class LichessApiError extends Error {
  readonly status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = 'LichessApiError';
    this.status = status;
  }
}

export const LICHESS_TOKEN_CREATE_URL =
  'https://lichess.org/account/oauth/token/create?scopes[]=board:play&scopes[]=challenge:write&description=Grandmaster+Atelier+3D+Chess';

export interface LichessAccount {
  id: string;
  username: string;
  perfs?: {
    rapid?: { rating: number };
    blitz?: { rating: number };
    classical?: { rating: number };
    bullet?: { rating: number };
  };
}

export interface LichessOngoingGame {
  gameId: string;
  fullId: string;
  color: 'white' | 'black';
  fen: string;
  isMyTurn: boolean;
  lastMove?: string;
  opponent: {
    username: string;
    rating?: number;
    ai?: number;
  };
  perf: string;
  secondsLeft?: number;
}

export interface LichessGamePlayer {
  id?: string;
  name?: string;
  username?: string;
  title?: string;
  rating?: number;
  aiLevel?: number;
  user?: {
    id?: string;
    name?: string;
    title?: string;
  };
}

export interface LichessGameState {
  type?: 'gameState';
  moves: string;
  wtime: number;
  btime: number;
  winc: number;
  binc: number;
  status: string;
  winner?: 'white' | 'black';
}

export interface LichessGameFull {
  type: 'gameFull';
  id: string;
  initialFen?: string;
  speed?: string;
  white: LichessGamePlayer;
  black: LichessGamePlayer;
  state: LichessGameState;
}

export interface LichessOpponentGone {
  type: 'opponentGone';
  gone: boolean;
  claimWinInSeconds?: number;
}

export interface LichessTvFeatured {
  id: string;
  orientation: 'white' | 'black';
  players: Array<{
    color: 'white' | 'black';
    user?: { name: string; title?: string };
    rating?: number;
    seconds?: number;
  }>;
  fen: string;
}

export interface LichessTvFen {
  fen: string;
  lm?: string;
  wc?: number;
  bc?: number;
}

export interface LichessDailyPuzzle {
  game: {
    id: string;
    clock?: string;
    players: Array<{
      name: string;
      color: 'white' | 'black';
      rating?: number;
    }>;
  };
  puzzle: {
    id: string;
    rating: number;
    solution: string[];
    themes: string[];
    fen: string;
    lastMove?: string;
    initialPly: number;
  };
}

export interface LichessChatLine {
  type: 'chatLine';
  username: string;
  text: string;
  room: string;
}

export interface MastersExplorerMove {
  uci: string;
  san: string;
  white: number;
  draws: number;
  black: number;
  averageRating: number;
  opening?: { eco: string; name: string };
}

export interface MastersExplorerResponse {
  white: number;
  draws: number;
  black: number;
  moves: MastersExplorerMove[];
  opening?: { eco: string; name: string };
}

export type LichessEventMessage =
  | {
      type: 'gameStart';
      game: {
        id?: string;
        gameId?: string;
        fullId?: string;
        color?: 'white' | 'black';
        fen?: string;
        isMyTurn?: boolean;
      };
    }
  | {
      type: 'gameFinish';
      game: {
        id?: string;
        gameId?: string;
        fullId?: string;
        status?: { name?: string };
        winner?: 'white' | 'black';
      };
    }
  | {
      type: 'challenge';
      challenge: {
        id: string;
        challenger?: { name: string; rating?: number };
        timeControl?: { show?: string; type?: string };
        rated?: boolean;
        color?: string;
      };
    }
  | { type: string; [key: string]: unknown };

export type LichessTvMessage =
  | { t: 'featured'; d: LichessTvFeatured }
  | { t: 'fen'; d: LichessTvFen };

export const START_FEN = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

/**
 * Normalizes Lichess FEN strings (handles omitted/undefined initialFen, 'startpos',
 * and truncated 2..5-field FENs) so chess.js can always parse them cleanly without throwing.
 */
export function normalizeFen(fen?: string | null): string {
  if (typeof fen !== 'string') return START_FEN;
  const trimmed = fen.trim();
  if (!trimmed || trimmed === 'startpos') return START_FEN;
  const parts = trimmed.split(/\s+/);
  if (parts.length === 2) return `${trimmed} - - 0 1`;
  if (parts.length === 3) return `${trimmed} - 0 1`;
  if (parts.length === 4) return `${trimmed} 0 1`;
  if (parts.length === 5) return `${trimmed} 1`;
  return trimmed;
}

export function formatLichessPlayer(p?: LichessGamePlayer | null): string {
  if (!p) return 'Unknown';
  if (p.aiLevel) return `Stockfish Lv ${p.aiLevel}`;
  const rawTitle = p.title ?? p.user?.title;
  const title = rawTitle ? `${rawTitle} ` : '';
  const name = p.name ?? p.username ?? p.user?.name ?? p.id ?? p.user?.id ?? 'Anonymous';
  const rating = p.rating ? ` (${p.rating})` : '';
  return `${title}${name}${rating}`;
}

/**
 * Lichess Board API reports status "created" at move 0 before the first move is played,
 * then transitions to "started". Both statuses represent an active, playable live game.
 */
export function isLichessStatusLive(status?: string | null): boolean {
  return status === 'started' || status === 'created';
}

/**
 * Extracts the 8-character Lichess game ID across `/api/stream/event` (uses `id`),
 * `/api/account/playing` (uses `gameId`), and challenge endpoints (uses `id` / `fullId`).
 */
export function extractLichessGameId(
  game?: { gameId?: string; id?: string; fullId?: string } | null
): string | null {
  if (!game) return null;
  const direct = (game.gameId || game.id || '').trim();
  if (direct) return direct.slice(0, 8);
  const full = (game.fullId || '').trim();
  if (full.length >= 8) return full.slice(0, 8);
  return null;
}

/**
 * Resolves which color ('w' | 'b') belongs to the authenticated user in a `gameFull` payload,
 * safely handling AI opponents (whose `id` is undefined), nested `user` fields, and `gameStart` color hints.
 */
export function resolveLichessMyColor(
  full: Pick<LichessGameFull, 'white' | 'black'>,
  account: LichessAccount | null,
  hintColor?: 'white' | 'black' | 'w' | 'b' | null
): 'w' | 'b' {
  const myId = account?.id?.trim().toLowerCase() || '';
  const myName = account?.username?.trim().toLowerCase() || '';

  const matchesAccount = (p?: LichessGamePlayer | null): boolean => {
    if (!p || (!myId && !myName)) return false;
    const candidates = [p.id, p.user?.id, p.name, p.username, p.user?.name]
      .filter((v): v is string => Boolean(v && v.trim()))
      .map((v) => v.trim().toLowerCase());
    return candidates.some((c) => (myId && c === myId) || (myName && c === myName));
  };

  if (matchesAccount(full.black)) return 'b';
  if (matchesAccount(full.white)) return 'w';

  if (full.black?.aiLevel && !full.white?.aiLevel) return 'w';
  if (full.white?.aiLevel && !full.black?.aiLevel) return 'b';

  if (hintColor === 'black' || hintColor === 'b') return 'b';
  if (hintColor === 'white' || hintColor === 'w') return 'w';
  return 'w';
}

export interface LichessResultDisplay {
  title: string;
  subtitle: string;
  headerText: string;
  crown: string;
  isDraw: boolean;
}

export function formatLichessResult(
  status: string,
  winner: 'w' | 'b' | null,
  myColor: 'w' | 'b'
): LichessResultDisplay {
  if (winner) {
    const isWin = winner === myColor;
    const winnerLabel = winner === 'w' ? 'White' : 'Black';
    const crown = winner === 'w' ? '♔' : '♚';

    let reasonLabel = 'Game Over';
    let subtitle = `${winnerLabel} wins`;
    let shortReason = status;

    if (status === 'mate') {
      reasonLabel = 'Checkmate';
      subtitle = isWin ? `Checkmate · ${winnerLabel} wins` : `Checkmate · ${winnerLabel} wins`;
      shortReason = 'Checkmate';
    } else if (status === 'resign') {
      reasonLabel = 'Resigned';
      subtitle = isWin ? 'Opponent resigned' : 'You resigned';
      shortReason = 'Resignation';
    } else if (status === 'outoftime' || status === 'timeout') {
      reasonLabel = 'Time Expired';
      subtitle = isWin ? 'Opponent ran out of time' : 'You ran out of time';
      shortReason = 'Time';
    } else if (status === 'cheat') {
      reasonLabel = 'Forfeit';
      subtitle = `${winnerLabel} wins (fair play)`;
      shortReason = 'Forfeit';
    }

    const title = isWin ? 'You Won!' : reasonLabel;
    const headerText = isWin ? `You Won! · ${shortReason}` : `${winnerLabel} Wins · ${shortReason}`;
    return { title, subtitle, headerText, crown, isDraw: false };
  }

  if (status === 'aborted' || status === 'noStart') {
    return {
      title: 'Game Aborted',
      subtitle: status === 'noStart' ? 'Opponent did not make a first move' : 'Match was aborted',
      headerText: 'Lichess · Game Aborted',
      crown: '—',
      isDraw: true,
    };
  }

  if (status === 'stalemate') {
    return {
      title: 'Draw',
      subtitle: 'Stalemate — no legal moves remain',
      headerText: 'Draw · Stalemate',
      crown: '½',
      isDraw: true,
    };
  }

  if (status === 'draw') {
    return {
      title: 'Draw',
      subtitle: 'Game ended in a draw',
      headerText: 'Draw · Agreement',
      crown: '½',
      isDraw: true,
    };
  }

  return {
    title: 'Game Over',
    subtitle: `Game ended (${status})`,
    headerText: `Lichess · ${status}`,
    crown: '½',
    isDraw: true,
  };
}

export class LichessClient {
  private baseUrl = 'https://lichess.org/api';
  private token: string | null = null;

  constructor() {
    try {
      const saved = window.localStorage.getItem(LICHESS_TOKEN_STORAGE_KEY);
      if (saved && saved.trim()) {
        this.token = saved.trim();
      }
    } catch {
      // Ignore storage failures
    }
  }

  getToken(): string | null {
    return this.token;
  }

  setToken(token: string | null, persist = true): void {
    const clean = token?.trim() || null;
    this.token = clean;
    if (!persist) return;
    try {
      if (clean) window.localStorage.setItem(LICHESS_TOKEN_STORAGE_KEY, clean);
      else window.localStorage.removeItem(LICHESS_TOKEN_STORAGE_KEY);
    } catch {
      // Ignore storage failures
    }
  }

  private authHeaders(tokenOverride?: string): HeadersInit {
    const t = tokenOverride ?? this.token;
    return t ? { Authorization: `Bearer ${t}` } : {};
  }

  private async readErrorMessage(res: Response): Promise<string> {
    try {
      const txt = await res.text();
      if (!txt) return `HTTP ${res.status}`;
      try {
        const parsed = JSON.parse(txt) as { error?: string };
        if (parsed.error) return parsed.error;
      } catch {
        // Plain text fallback
      }
      return txt.slice(0, 140);
    } catch {
      return `HTTP ${res.status}`;
    }
  }

  public async streamNdjson<T>(
    url: string,
    opts: {
      auth?: boolean;
      method?: 'GET' | 'POST';
      body?: BodyInit;
      headers?: HeadersInit;
      signal: AbortSignal;
      heartbeatTimeoutMs?: number;
      onChunkActivity?: () => void;
      onEvent: (event: T) => void;
      onClose?: () => void;
      onError?: (err: Error) => void;
    }
  ): Promise<void> {
    if (opts.signal.aborted) return;

    const internalAbort = new AbortController();
    let timedOut = false;
    const onExternalAbort = () => internalAbort.abort();
    opts.signal.addEventListener('abort', onExternalAbort, { once: true });

    // Lichess sends empty '\n' keep-alive heartbeats every ~6-7s on all NDJSON streams.
    // If zero bytes arrive within heartbeatTimeoutMs, the TCP socket is half-open/stalled.
    const timeoutMs = opts.heartbeatTimeoutMs ?? 24000;
    let watchdog: ReturnType<typeof setTimeout> | null = null;
    const clearWatchdog = () => {
      if (watchdog !== null) {
        clearTimeout(watchdog);
        watchdog = null;
      }
    };
    const resetWatchdog = () => {
      clearWatchdog();
      if (timeoutMs <= 0) return;
      watchdog = setTimeout(() => {
        timedOut = true;
        internalAbort.abort();
      }, timeoutMs);
    };

    const deliverLine = (trimmed: string) => {
      let obj: T;
      try {
        obj = JSON.parse(trimmed) as T;
      } catch {
        return; // Ignore malformed JSON chunk
      }
      try {
        opts.onEvent(obj);
      } catch (cbErr) {
        console.error('[Lichess stream onEvent error]', cbErr);
      }
    };

    resetWatchdog();
    try {
      const headers: Record<string, string> = {
        Accept: 'application/x-ndjson',
        ...(opts.auth ? (this.authHeaders() as Record<string, string>) : {}),
        ...((opts.headers as Record<string, string>) ?? {}),
      };
      const res = await fetch(url, {
        method: opts.method ?? 'GET',
        headers,
        body: opts.body,
        cache: 'no-store',
        signal: internalAbort.signal,
      });
      resetWatchdog();
      if (!res.ok) {
        throw new LichessApiError(await this.readErrorMessage(res), res.status);
      }
      if (!res.body) {
        clearWatchdog();
        opts.onClose?.();
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        resetWatchdog();
        opts.onChunkActivity?.();
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue; // Empty keep-alive heartbeat line
          deliverLine(trimmed);
        }
      }
      if (buffer.trim()) {
        deliverLine(buffer.trim());
      }
      clearWatchdog();
      if (!opts.signal.aborted) {
        opts.onClose?.();
      }
    } catch (err) {
      clearWatchdog();
      if (opts.signal.aborted) return;
      if (timedOut) {
        opts.onError?.(new Error('Lichess stream heartbeat timeout'));
        return;
      }
      if (err instanceof DOMException && err.name === 'AbortError') return;
      opts.onError?.(err instanceof Error ? err : new Error(String(err)));
    } finally {
      clearWatchdog();
      opts.signal.removeEventListener('abort', onExternalAbort);
    }
  }

  async getAccount(tokenOverride?: string): Promise<LichessAccount> {
    const res = await fetch(`${this.baseUrl}/account`, {
      headers: this.authHeaders(tokenOverride),
      cache: 'no-store',
    });
    if (!res.ok) throw new LichessApiError(await this.readErrorMessage(res), res.status);
    return (await res.json()) as LichessAccount;
  }

  async getOngoingGames(): Promise<LichessOngoingGame[]> {
    const res = await fetch(`${this.baseUrl}/account/playing`, {
      headers: this.authHeaders(),
      cache: 'no-store',
    });
    if (!res.ok) throw new LichessApiError(await this.readErrorMessage(res), res.status);
    const data = (await res.json()) as {
      nowPlaying?: Array<LichessOngoingGame & { id?: string }>;
    };
    return (data.nowPlaying ?? []).map((g) => ({
      ...g,
      gameId: extractLichessGameId(g) ?? g.gameId,
    }));
  }

  async challengeAi(opts: {
    level: number;
    limitSec: number;
    incrementSec: number;
    color: 'white' | 'black' | 'random';
  }): Promise<{ id: string }> {
    const body = new URLSearchParams({
      level: String(opts.level),
      'clock.limit': String(opts.limitSec),
      'clock.increment': String(opts.incrementSec),
      color: opts.color,
    });
    const res = await fetch(`${this.baseUrl}/challenge/ai`, {
      method: 'POST',
      headers: {
        ...this.authHeaders(),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
    return (await res.json()) as { id: string };
  }

  async challengeUser(
    username: string,
    opts: {
      limitSec: number;
      incrementSec: number;
      rated: boolean;
      color: 'white' | 'black' | 'random';
    }
  ): Promise<{ id?: string; challenge?: { id: string } }> {
    const body = new URLSearchParams({
      rated: String(opts.rated),
      'clock.limit': String(opts.limitSec),
      'clock.increment': String(opts.incrementSec),
      color: opts.color,
    });
    const res = await fetch(`${this.baseUrl}/challenge/${encodeURIComponent(username.trim())}`, {
      method: 'POST',
      headers: {
        ...this.authHeaders(),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
    return (await res.json()) as { id?: string; challenge?: { id: string } };
  }

  startSeek(
    opts: {
      timeMin: number;
      incrementSec: number;
      rated: boolean;
      color: 'white' | 'black' | 'random';
    },
    signal: AbortSignal,
    callbacks: { onClose?: () => void; onError?: (err: Error) => void }
  ): Promise<void> {
    const body = new URLSearchParams({
      rated: String(opts.rated),
      time: String(opts.timeMin),
      increment: String(opts.incrementSec),
      variant: 'standard',
      color: opts.color,
    });
    return this.streamNdjson<unknown>(`${this.baseUrl}/board/seek`, {
      auth: true,
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body,
      signal,
      heartbeatTimeoutMs: 0, // Keep seek alive indefinitely while waiting in Lichess lobby
      onEvent: () => {},
      onClose: callbacks.onClose,
      onError: callbacks.onError,
    });
  }

  streamEvents(
    onEvent: (ev: LichessEventMessage) => void,
    signal: AbortSignal,
    onError?: (err: Error) => void,
    onClose?: () => void
  ): Promise<void> {
    return this.streamNdjson<LichessEventMessage>(`${this.baseUrl}/stream/event`, {
      auth: true,
      signal,
      onEvent,
      onError,
      onClose,
    });
  }

  streamGame(
    gameId: string,
    onEvent: (ev: LichessGameFull | LichessGameState | LichessChatLine | LichessOpponentGone) => void,
    signal: AbortSignal,
    onError?: (err: Error) => void,
    onClose?: () => void,
    onChunkActivity?: () => void
  ): Promise<void> {
    return this.streamNdjson<
      LichessGameFull | LichessGameState | LichessChatLine | LichessOpponentGone
    >(
      `${this.baseUrl}/board/game/stream/${encodeURIComponent(gameId)}`,
      {
        auth: true,
        signal,
        onChunkActivity,
        onEvent,
        onError,
        onClose,
      }
    );
  }

  async acceptChallenge(challengeId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/challenge/${encodeURIComponent(challengeId)}/accept`, {
      method: 'POST',
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  async declineChallenge(challengeId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/challenge/${encodeURIComponent(challengeId)}/decline`, {
      method: 'POST',
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  async sendChat(gameId: string, text: string): Promise<void> {
    const body = new URLSearchParams({ room: 'player', text });
    const res = await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(gameId)}/chat`, {
      method: 'POST',
      headers: {
        ...this.authHeaders(),
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body,
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  async offerTakeback(gameId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(gameId)}/takeback/yes`, {
      method: 'POST',
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  async getNextPuzzle(): Promise<LichessDailyPuzzle> {
    const res = await fetch(`${this.baseUrl}/puzzle/next`, {
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
    return (await res.json()) as LichessDailyPuzzle;
  }

  async getMastersExplorer(fen: string): Promise<MastersExplorerResponse> {
    const url = `https://explorer.lichess.ovh/masters?fen=${encodeURIComponent(fen)}&topGames=0&moves=4`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
    return (await res.json()) as MastersExplorerResponse;
  }

  async makeMove(gameId: string, uci: string): Promise<void> {
    const res = await fetch(
      `${this.baseUrl}/board/game/${encodeURIComponent(gameId)}/move/${encodeURIComponent(uci)}`,
      {
        method: 'POST',
        headers: this.authHeaders(),
        cache: 'no-store',
      }
    );
    if (!res.ok) throw new LichessApiError(await this.readErrorMessage(res), res.status);
  }

  async resignGame(gameId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(gameId)}/resign`, {
      method: 'POST',
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  async abortGame(gameId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(gameId)}/abort`, {
      method: 'POST',
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  async offerDraw(gameId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/board/game/${encodeURIComponent(gameId)}/draw/yes`, {
      method: 'POST',
      headers: this.authHeaders(),
    });
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
  }

  streamTvFeed(
    onEvent: (ev: LichessTvMessage) => void,
    signal: AbortSignal,
    onError?: (err: Error) => void,
    channel: LichessTvChannel = 'top',
    onClose?: () => void
  ): Promise<void> {
    const path = channel === 'top' ? '/tv/feed' : `/tv/${encodeURIComponent(channel)}/feed`;
    return this.streamNdjson<LichessTvMessage>(`${this.baseUrl}${path}`, {
      auth: false,
      signal,
      onEvent,
      onError,
      onClose,
    });
  }

  async getDailyPuzzle(): Promise<LichessDailyPuzzle> {
    const res = await fetch(`${this.baseUrl}/puzzle/daily`);
    if (!res.ok) throw new Error(await this.readErrorMessage(res));
    return (await res.json()) as LichessDailyPuzzle;
  }
}
