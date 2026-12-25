export interface FamousGame {
  id: string;
  title: string;
  players: string;
  year: string;
  description: string;
  moves: string[];
}

export interface EndgameDrill {
  id: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Master';
  description: string;
  fen: string;
  goal: string;
  side: 'w' | 'b';
}

export type OddsPreset = 'none' | 'give-n' | 'give-r' | 'give-q' | 'get-q';

export const FAMOUS_GAMES: FamousGame[] = [
  {
    id: 'opera-1858',
    title: 'The Opera Game',
    players: 'Paul Morphy vs Duke Karl & Count Isouard',
    year: '1858',
    description: 'Morphy’s textbook lesson in rapid development, central control, and a dazzling Queen sacrifice.',
    moves: [
      'e4', 'e5', 'Nf3', 'd6', 'd4', 'Bg4', 'dxe5', 'Bxf3', 'Qxf3', 'dxe5',
      'Bc4', 'Nf6', 'Qb3', 'Qe7', 'Nc3', 'c6', 'Bg5', 'b5', 'Nxb5', 'cxb5',
      'Bxb5+', 'Nbd7', 'O-O-O', 'Rd8', 'Rxd7', 'Rxd7', 'Rd1', 'Qe6', 'Bxd7+', 'Nxd7',
      'Qb8+', 'Nxb8', 'Rd8#'
    ],
  },
  {
    id: 'immortal-1851',
    title: 'The Immortal Game',
    players: 'Adolf Anderssen vs Lionel Kieseritzky',
    year: '1851',
    description: 'Two rooks, a bishop, and the queen sacrificed in a furious Romantic-era mating attack.',
    moves: [
      'e4', 'e5', 'f4', 'exf4', 'Bc4', 'Qh4+', 'Kf1', 'b5', 'Bxb5', 'Nf6',
      'Nf3', 'Qh6', 'd3', 'Nh5', 'Nh4', 'Qg5', 'Nf5', 'c6', 'g4', 'Nf6',
      'Rg1', 'cxb5', 'h4', 'Qg6', 'h5', 'Qg5', 'Qf3', 'Ng8', 'Bxf4', 'Qf6',
      'Nc3', 'Bc5', 'Nd5', 'Qxb2', 'Bd6', 'Bxg1', 'e5', 'Qxa1+', 'Ke2', 'Na6',
      'Nxg7+', 'Kd8', 'Qf6+', 'Nxf6', 'Be7#'
    ],
  },
  {
    id: 'century-1956',
    title: 'Game of the Century',
    players: 'Donald Byrne vs Bobby Fischer (age 13)',
    year: '1956',
    description: 'Thirteen-year-old Fischer’s breathtaking queen sacrifice ...Be6!! and ...Bxc4! windmill.',
    moves: [
      'Nf3', 'Nf6', 'c4', 'g6', 'Nc3', 'Bg7', 'd4', 'O-O', 'Bf4', 'd5',
      'Qb3', 'dxc4', 'Qxc4', 'c6', 'e4', 'Nbd7', 'Rd1', 'Nb6', 'Qc5', 'Bg4',
      'Bg5', 'Na4', 'Qa3', 'Nxc3', 'bxc3', 'Nxe4', 'Bxe7', 'Qb6', 'Bc4', 'Nxc3',
      'Bc5', 'Rfe8+', 'Kf1', 'Be6', 'Bxb6', 'Bxc4+', 'Kg1', 'Ne2+', 'Kf1', 'Nxd4+',
      'Kg1', 'Ne2+', 'Kf1', 'Nc3+', 'Kg1', 'axb6', 'Qb4', 'Ra4', 'Qxb6', 'Nxd1',
      'h3', 'Rxa2', 'Kh2', 'Nxf2', 'Re1', 'Rxe1', 'Qd8+', 'Bf8', 'Nxe1', 'Bd5',
      'Nf3', 'Ne4', 'Qb8', 'b5', 'h4', 'h5', 'Ne5', 'Kg7', 'Kg1', 'Bc5+',
      'Kf1', 'Ng3+', 'Ke1', 'Bb4+', 'Kd1', 'Bb3+', 'Kc1', 'Ne2+', 'Kb1', 'Nc3+',
      'Kc1', 'Rc2#'
    ],
  },
  {
    id: 'kasparov-1999',
    title: "Kasparov's Immortal",
    players: 'Garry Kasparov vs Veselin Topalov',
    year: '1999',
    description: 'A thunderous rook sacrifice on d4 sparks a legendary king hunt across the entire board.',
    moves: [
      'e4', 'd6', 'd4', 'Nf6', 'Nc3', 'g6', 'Be3', 'Bg7', 'Qd2', 'c6',
      'f3', 'b5', 'Nge2', 'Nbd7', 'Bh6', 'Bxh6', 'Qxh6', 'Bb7', 'a3', 'e5',
      'O-O-O', 'Qe7', 'Kb1', 'a6', 'Nc1', 'O-O-O', 'Nb3', 'exd4', 'Rxd4', 'c5',
      'Rd1', 'Nb6', 'g3', 'Kb8', 'Na5', 'Ba8', 'Bh3', 'd5', 'Qf4+', 'Ka7',
      'Rhe1', 'd4', 'Nd5', 'Nbxd5', 'exd5', 'Qd6', 'Rxd4', 'cxd4', 'Re7+', 'Kb6',
      'Qxd4+', 'Kxa5', 'b4+', 'Ka4', 'Qc3', 'Qxd5', 'Ra7', 'Bb7', 'Rxb7', 'Qc4',
      'Qxf6', 'Kxa3', 'Qxa6+', 'Kxb4', 'c3+', 'Kxc3', 'Qa1+', 'Kd2', 'Qb2+', 'Kd1',
      'Bf1', 'Rd2', 'Rd7', 'Rxd7', 'Bxc4', 'bxc4', 'Qxh8'
    ],
  },
];

export const ENDGAME_DRILLS: EndgameDrill[] = [
  {
    id: 'lucena',
    title: 'Lucena Bridge',
    difficulty: 'Intermediate',
    description: 'The most important winning rook endgame in chess. Cut off the king and build a bridge.',
    fen: '1K1k4/1P6/8/8/8/8/r7/2R5 w - - 0 1',
    goal: 'Win with White (promote the b-pawn).',
    side: 'w',
  },
  {
    id: 'kqk',
    title: 'Queen & King Mate',
    difficulty: 'Beginner',
    description: 'Box the lone black king toward the edge and deliver clean checkmate without stalemate.',
    fen: '8/8/8/4k3/8/8/3Q4/4K3 w - - 0 1',
    goal: 'Checkmate Black as quickly as possible.',
    side: 'w',
  },
  {
    id: 'krk',
    title: 'Rook & King Mate',
    difficulty: 'Beginner',
    description: 'Use the opposition and cutting-off technique to herd the king to the back rank.',
    fen: '8/8/8/3k4/8/8/4R3/4K3 w - - 0 1',
    goal: 'Deliver checkmate with Rook and King.',
    side: 'w',
  },
  {
    id: 'opposition',
    title: 'King & Pawn Opposition',
    difficulty: 'Beginner',
    description: 'Seize the key squares in front of the pawn and escort it to promotion.',
    fen: '4k3/8/4K3/4P3/8/8/8/8 w - - 0 1',
    goal: 'Promote the e-pawn and win.',
    side: 'w',
  },
  {
    id: 'philidor',
    title: 'Philidor Defense Hold',
    difficulty: 'Master',
    description: 'Black to move — hold the draw against White’s extra pawn with third-rank defense.',
    fen: '4k3/8/8/4PK2/8/r7/8/7R b - - 0 1',
    goal: 'Hold the draw as Black.',
    side: 'b',
  },
];

/**
 * Generates a valid Fischer Random (Chess960) starting FEN.
 * Castling rights are set to '-' for clean compatibility with chess.js.
 */
export function generateChess960Fen(): string {
  const rank: (string | null)[] = Array(8).fill(null);

  // Place opposite-color bishops
  const darkSquares = [0, 2, 4, 6];
  const lightSquares = [1, 3, 5, 7];
  rank[darkSquares[Math.floor(Math.random() * 4)]] = 'b';
  rank[lightSquares[Math.floor(Math.random() * 4)]] = 'b';

  const emptyIndices = () => rank.map((v, i) => (v === null ? i : -1)).filter((i) => i >= 0);

  // Place Queen
  let empty = emptyIndices();
  rank[empty[Math.floor(Math.random() * empty.length)]] = 'q';

  // Place two Knights
  for (let n = 0; n < 2; n++) {
    empty = emptyIndices();
    rank[empty[Math.floor(Math.random() * empty.length)]] = 'n';
  }

  // Remaining 3 squares must be R - K - R
  empty = emptyIndices();
  rank[empty[0]] = 'r';
  rank[empty[1]] = 'k';
  rank[empty[2]] = 'r';

  const blackRank = rank.join('');
  const whiteRank = blackRank.toUpperCase();
  return `${blackRank}/pppppppp/8/8/8/8/PPPPPPPP/${whiteRank} w - - 0 1`;
}

/**
 * Builds a starting FEN with a material odds handicap relative to the human player.
 */
export function buildOddsFen(preset: OddsPreset, playerColor: 'w' | 'b'): string {
  if (preset === 'none') {
    return 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';
  }

  let blackRank = ['r', 'n', 'b', 'q', 'k', 'b', 'n', 'r'];
  let whiteRank = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
  let castling = new Set(['K', 'Q', 'k', 'q']);

  const removeFromSide = (side: 'w' | 'b', piece: 'n' | 'r' | 'q') => {
    const arr = side === 'w' ? whiteRank : blackRank;
    const target = side === 'w' ? piece.toUpperCase() : piece;
    // Remove queenside piece first (b1/a1/d1 or b8/a8/d8)
    const idx = arr.indexOf(target);
    if (idx !== -1) {
      arr[idx] = '1';
      if (piece === 'r') {
        if (side === 'w' && idx === 0) castling.delete('Q');
        if (side === 'w' && idx === 7) castling.delete('K');
        if (side === 'b' && idx === 0) castling.delete('q');
        if (side === 'b' && idx === 7) castling.delete('k');
      }
    }
  };

  const opp: 'w' | 'b' = playerColor === 'w' ? 'b' : 'w';
  if (preset === 'give-n') removeFromSide(playerColor, 'n');
  else if (preset === 'give-r') removeFromSide(playerColor, 'r');
  else if (preset === 'give-q') removeFromSide(playerColor, 'q');
  else if (preset === 'get-q') removeFromSide(opp, 'q');

  const compress = (arr: string[]) => {
    let out = '';
    let empty = 0;
    for (const ch of arr) {
      if (ch === '1') empty++;
      else {
        if (empty) { out += empty; empty = 0; }
        out += ch;
      }
    }
    if (empty) out += empty;
    return out;
  };

  const castleStr = ['K', 'Q', 'k', 'q'].filter((c) => castling.has(c)).join('') || '-';
  return `${compress(blackRank)}/pppppppp/8/8/8/8/PPPPPPPP/${compress(whiteRank)} w ${castleStr} - 0 1`;
}

/**
 * Converts a SAN chess move string into natural spoken English for Web Speech synthesis.
 */
export function sanToSpeech(san: string): string {
  const names: Record<string, string> = {
    K: 'King',
    Q: 'Queen',
    R: 'Rook',
    B: 'Bishop',
    N: 'Knight',
  };

  let text = san.trim().replace(/[!?]+$/g, '');
  let suffix = '';
  if (text.endsWith('#')) {
    suffix = ', checkmate!';
    text = text.slice(0, -1);
  } else if (text.endsWith('+')) {
    suffix = ', check';
    text = text.slice(0, -1);
  }

  if (text === 'O-O-O' || text === '0-0-0') return `Castles queenside${suffix}`;
  if (text === 'O-O' || text === '0-0') return `Castles kingside${suffix}`;

  let promo = '';
  const promoIdx = text.indexOf('=');
  if (promoIdx !== -1) {
    const p = text[promoIdx + 1];
    promo = ` promotes to ${names[p] ?? p}`;
    text = text.slice(0, promoIdx);
  }

  const isCapture = text.includes('x');
  text = text.replace('x', '');

  let piece = 'Pawn';
  if (names[text[0]]) {
    piece = names[text[0]];
    text = text.slice(1);
  }

  const target = text.slice(-2);
  const disambig = text.slice(0, -2);
  const fromPart = disambig ? ` ${disambig}` : '';
  const verb = isCapture ? ' takes ' : ' to ';

  return `${piece}${fromPart}${verb}${target}${promo}${suffix}`;
}
