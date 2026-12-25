export type ThemeId = 'walnut' | 'emerald' | 'obsidian';

export type CameraPreset = 'classic' | 'overhead' | 'dramatic' | 'side';

export type GameMode = 'ai-white' | 'ai-black' | 'pvp' | 'ai-vs-ai';

export type Difficulty = 'casual' | 'club' | 'master' | 'grandmaster';

export type ChessVariant = 'standard' | 'chess960' | 'koth';

export type LichessTvChannel = 'top' | 'bullet' | 'blitz' | 'rapid' | 'classical' | 'ultraBullet';

export type MoveClass = 'brilliant' | 'best' | 'good' | 'inaccuracy' | 'mistake' | 'blunder';

export interface MoveReviewItem {
  ply: number;
  san: string;
  scoreCp: number;
  cpLoss: number;
  classification: MoveClass;
}

export interface GameReviewResult {
  whiteAccuracy: number;
  blackAccuracy: number;
  items: MoveReviewItem[];
}

export type PieceColor = 'w' | 'b';
export type PieceType = 'p' | 'n' | 'b' | 'r' | 'q' | 'k';

export interface SquareCoord {
  file: number; // 0..7 (a..h)
  rank: number; // 0..7 (1..8)
}

export interface EngineRequest {
  id: number;
  type: 'move' | 'eval' | 'hint' | 'review';
  fen: string;
  difficulty: Difficulty;
  variant?: ChessVariant;
  historyUci?: string[];
  fens?: string[];
  sans?: string[];
}

export interface EngineResponse {
  id: number;
  type: 'move' | 'eval' | 'hint' | 'review';
  bestMove?: {
    from: string;
    to: string;
    promotion?: PieceType;
  };
  scoreCp: number; // Positive = White advantage, in centipawns
  mateIn?: number; // Positive = White mates in N, Negative = Black mates in N
  depth?: number;
  review?: GameReviewResult;
}
