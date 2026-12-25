import './styles.css';
import { Chess, Move, Square } from 'chess.js';
import { AtmosphereMood, BoardScene } from './boardScene';
import { AmbienceMode, ChessAudioEngine } from './audio';
import { detectOpeningName } from './openings';
import { getThemeBundle } from './themes';
import {
  ENDGAME_DRILLS,
  EndgameDrill,
  FAMOUS_GAMES,
  FamousGame,
  OddsPreset,
  buildOddsFen,
  generateChess960Fen,
  sanToSpeech,
} from './famousGames';
import {
  LICHESS_ACTIVE_GAME_STORAGE_KEY,
  LichessAccount,
  LichessApiError,
  LichessChatLine,
  LichessClient,
  LichessDailyPuzzle,
  LichessGameFull,
  LichessGameState,
  LichessOngoingGame,
  MastersExplorerMove,
  START_FEN,
  extractLichessGameId,
  formatLichessPlayer,
  formatLichessResult,
  isLichessStatusLive,
  normalizeFen,
  resolveLichessMyColor,
} from './lichess';
import {
  CameraPreset,
  Difficulty,
  EngineRequest,
  EngineResponse,
  GameMode,
  GameReviewResult,
  LichessTvChannel,
  MoveClass,
  PieceColor,
  PieceType,
  ThemeId,
} from './types';

const PIECE_VALUE: Record<PieceType, number> = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
const PIECE_GLYPH_WHITE: Record<PieceType, string> = { p: '♙', n: '♘', b: '♗', r: '♖', q: '♕', k: '♔' };
const PIECE_GLYPH_BLACK: Record<PieceType, string> = { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛', k: '♚' };
const DIFFICULTY_LABEL: Record<Difficulty, string> = {
  casual: 'Casual',
  club: 'Club',
  master: 'Master',
  grandmaster: 'Grandmaster',
};

const START_PIECE_COUNTS: Record<PieceType, number> = { p: 8, n: 2, b: 2, r: 2, q: 1, k: 1 };
const PREFS_STORAGE_KEY = 'grandmaster_atelier_prefs_v1';

interface SavedPreferences {
  theme: ThemeId;
  camera: CameraPreset;
  sound: boolean;
  mode: GameMode;
  difficulty: Difficulty;
  timeControlSec: number;
  autoFlip2P: boolean;
  coords: boolean;
  evalBar: boolean;
  explorer: boolean;
  lightAngleDeg: number;
  lightWarmth: number;
  drawerCollapsed: boolean;
  ambience: AmbienceMode;
  mood: AtmosphereMood;
  threats: boolean;
  cinematic: boolean;
  confirmMove: boolean;
  voiceAnnounce: boolean;
  coordBest: number;
}

const FALLBACK_PUZZLES: LichessDailyPuzzle[] = [
  {
    game: {
      id: 'opera1858',
      clock: 'Classical',
      players: [
        { name: 'Paul Morphy', color: 'white', rating: 2600 },
        { name: 'Duke of Brunswick', color: 'black', rating: 1900 },
      ],
    },
    puzzle: {
      id: 'opera-1858',
      rating: 1350,
      fen: '4kb1r/p2n1ppp/4q3/4p1B1/4P3/1Q6/PPP2PPP/2KR4 w k - 1 16',
      lastMove: 'b6e6',
      solution: ['b3b8', 'd7b8', 'd1d8'],
      themes: ['backRankMate', 'sacrifice', 'mateIn2'],
      initialPly: 30,
    },
  },
  {
    game: {
      id: 'smothered-classic',
      clock: 'Rapid',
      players: [
        { name: 'Club Master', color: 'white', rating: 2150 },
        { name: 'Tactician', color: 'black', rating: 2100 },
      ],
    },
    puzzle: {
      id: 'smothered-1',
      rating: 1580,
      fen: '6rk/5Npp/8/8/8/8/6PP/4Q2K w - - 0 1',
      lastMove: 'g8h8',
      solution: ['e1e5', 'g8e8', 'e5e8'],
      themes: ['backRankMate', 'deflection'],
      initialPly: 50,
    },
  },
  {
    game: {
      id: 'fork-tactic',
      clock: 'Blitz',
      players: [
        { name: 'Atelier Study', color: 'white', rating: 1850 },
        { name: 'Challenger', color: 'black', rating: 1820 },
      ],
    },
    puzzle: {
      id: 'fork-1',
      rating: 1220,
      fen: 'r2q1rk1/ppp2ppp/2n5/3pN3/1b1P4/2N5/PPP2PPP/R1BQ1RK1 w - - 0 10',
      lastMove: 'b4c3',
      solution: ['e5c6', 'b7c6', 'd1d3'],
      themes: ['fork', 'middlegame'],
      initialPly: 18,
    },
  },
];

const CLS_SYMBOL: Record<MoveClass, string> = {
  brilliant: '!!',
  best: '',
  good: '',
  inaccuracy: '?!',
  mistake: '?',
  blunder: '??',
};

function formatClock(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

class ChessGameController {
  private chess = new Chess();
  private audio = new ChessAudioEngine();
  private scene: BoardScene;
  private worker: Worker;
  private lichess = new LichessClient();

  private mode: GameMode = 'ai-white';
  private difficulty: Difficulty = 'club';
  private theme: ThemeId = 'walnut';
  private currentCameraPreset: CameraPreset = 'classic';
  private isFlipped = false;
  private autoFlip2P = false;
  private timeControlSec = 600;
  private timeIncrementSec = 0;

  // Replay / move scrubbing state
  private baseFen = START_FEN;
  private viewPly: number | null = null; // null = Live position

  // Lichess premove state
  private lichessPremove: { from: string; to: string; promotion?: PieceType } | null = null;

  // Lighting, explorer, review, challenge, chat & continuous puzzle state
  private lightAngleDeg = -10;
  private lightWarmth = 75;
  private explorerEnabled = true;
  private explorerDebounce: number | null = null;
  private lastExplorerFen = '';
  private currentReview: GameReviewResult | null = null;
  private reviewLoading = false;
  private pendingChallenge: { id: string; challenger: string; meta: string } | null = null;
  private lastLichessOppName = '';
  private lastLichessAiLevel: number | null = null;
  private fallbackPuzzleIdx = 0;

  // Studio, Atmosphere, Training, Museum & Variant state
  private atmosphereMood: AtmosphereMood = 'golden';
  private ambienceMode: AmbienceMode = 'off';
  private threatsEnabled = false;
  private cinematicEnabled = true;
  private confirmMoveEnabled = false;
  private voiceAnnounceEnabled = false;
  private zenMode = false;
  private pendingConfirmMove: { from: string; to: string; promotion?: PieceType; label: string } | null = null;
  private hoveredSquare: string | null = null;

  private activeVariant: 'standard' | 'chess960' | 'koth' = 'standard';
  private activeOdds: OddsPreset = 'none';
  private kothWinner: PieceColor | null = null;

  private museumMode: 'none' | 'game' | 'drill' = 'none';
  private activeMuseumTitle = '';
  private museumAutoPlayTimer: number | null = null;

  private coordTrainerActive = false;
  private coordTrainerTarget = '';
  private coordTrainerScore = 0;
  private coordTrainerTime = 30;
  private coordTrainerTimer: number | null = null;
  private coordTrainerBest = 0;
  private coordRestoreVisible = true;

  private voiceRecognition: { start: () => void; stop: () => void } | null = null;
  private voiceListening = false;

  // Lichess session state
  private lichessAccount: LichessAccount | null = null;
  private lichessMode: 'none' | 'game' | 'tv' | 'puzzle' = 'none';
  private lichessGameId: string | null = null;
  private lichessMyColor: PieceColor = 'w';
  private lichessColorHint: PieceColor | null = null;
  private lichessStreamReady = false;
  private lichessHandshakeTimer: number | null = null;
  private lichessWhiteName = 'White';
  private lichessBlackName = 'Black';
  private lichessGameStatus = 'started';
  private lichessInitialFen = START_FEN;
  private lichessLastChunkAt = 0;
  private lichessWinner: PieceColor | null = null;
  private lichessGameOverShown = false;
  private lichessAppliedMoves: string[] = [];
  private lichessGameAbort: AbortController | null = null;
  private lichessEventAbort: AbortController | null = null;
  private lichessSeekAbort: AbortController | null = null;
  private lichessRestoreTimer: number | null = null;
  private lichessEventReconnectTimer: number | null = null;
  private lichessGameReconnectTimer: number | null = null;
  private lichessEventRetries = 0;
  private lichessGameRetries = 0;
  private tvAbort: AbortController | null = null;
  private tvReconnectTimer: number | null = null;
  private tvRetries = 0;
  private tvGameId: string | null = null;
  private tvWhiteName = 'White';
  private tvBlackName = 'Black';
  private puzzleData: LichessDailyPuzzle | null = null;
  private puzzleStep = 0;
  private puzzleSolved = false;
  private puzzleBusy = false;

  private clockWhite = 600;
  private clockBlack = 600;
  private clockTimer: number | null = null;
  private flaggedWinner: PieceColor | null = null;

  private selectedSquare: string | null = null;
  private pendingPromotion: { from: string; to: string; color: PieceColor } | null = null;
  private historyUci: string[] = [];
  private currentReqId = 0;
  private aiThinking = false;
  private aiTimeoutId: number | null = null;
  private hasMadeFirstMove = false;
  private lastScoreCp = 0;
  private lastMateIn: number | undefined;
  private toastTimer: number | null = null;

  // DOM references
  private elThemeSubtitle = document.getElementById('theme-subtitle')!;
  private elTurnDot = document.getElementById('turn-dot')!;
  private elStatusText = document.getElementById('status-text')!;
  private elAiSpinner = document.getElementById('ai-spinner')!;
  private elEvalBarWrap = document.getElementById('eval-bar-wrap')!;
  private elEvalBarWhite = document.getElementById('eval-bar-white')!;
  private elEvalScore = document.getElementById('eval-score')!;
  private elTopRow = document.getElementById('player-top')!;
  private elBottomRow = document.getElementById('player-bottom')!;
  private elTopBadge = document.getElementById('top-badge')!;
  private elBottomBadge = document.getElementById('bottom-badge')!;
  private elTopName = document.getElementById('top-name')!;
  private elBottomName = document.getElementById('bottom-name')!;
  private elTopCaptured = document.getElementById('top-captured')!;
  private elBottomCaptured = document.getElementById('bottom-captured')!;
  private elTopClock = document.getElementById('top-clock')!;
  private elBottomClock = document.getElementById('bottom-clock')!;
  private elOpeningBanner = document.getElementById('opening-banner')!;
  private elMovesList = document.getElementById('moves-list')!;
  private elSideDrawer = document.getElementById('side-drawer')!;
  private elPromoModal = document.getElementById('promotion-modal')!;
  private elPromoChoices = document.getElementById('promotion-choices')!;
  private elGameOverModal = document.getElementById('gameover-modal')!;
  private elGameOverCrown = document.getElementById('gameover-crown')!;
  private elGameOverTitle = document.getElementById('gameover-title')!;
  private elGameOverSubtitle = document.getElementById('gameover-subtitle')!;
  private elGameOverStats = document.getElementById('gameover-stats')!;
  private elToast = document.getElementById('toast')!;
  private elControlsHint = document.getElementById('controls-hint')!;
  private elRowDifficulty = document.getElementById('row-difficulty')!;
  private elSoundOn = document.getElementById('icon-sound-on')!;
  private elSoundOff = document.getElementById('icon-sound-off')!;
  private elBtnSound = document.getElementById('btn-sound')!;
  private elBtnUndo = document.getElementById('btn-undo') as HTMLButtonElement;
  private elBtnHint = document.getElementById('btn-hint') as HTMLButtonElement;
  private elReplayBanner = document.getElementById('replay-banner')!;
  private elReplayBannerText = document.getElementById('replay-banner-text')!;
  private elBtnReplayStart = document.getElementById('btn-replay-start') as HTMLButtonElement;
  private elBtnReplayPrev = document.getElementById('btn-replay-prev') as HTMLButtonElement;
  private elBtnReplayNext = document.getElementById('btn-replay-next') as HTMLButtonElement;
  private elBtnReplayLive = document.getElementById('btn-replay-live') as HTMLButtonElement;
  // Lichess DOM references
  private elLichessDot = document.getElementById('lichess-dot')!;
  private elLichessModal = document.getElementById('lichess-modal')!;
  private elLichessLiveBar = document.getElementById('lichess-live-bar')!;
  private elLichessLiveBadge = document.getElementById('lichess-live-badge')!;
  private elLichessGameLink = document.getElementById('lichess-game-link') as HTMLAnchorElement;
  private elBtnLichessDraw = document.getElementById('btn-lichess-draw')!;
  private elBtnLichessResign = document.getElementById('btn-lichess-resign')!;
  private elBtnLichessRetry = document.getElementById('btn-lichess-retry')!;
  private elBtnLichessTakeback = document.getElementById('btn-lichess-takeback')!;
  private elBtnLichessRematch = document.getElementById('btn-lichess-rematch')!;
  private elBtnLichessChatToggle = document.getElementById('btn-lichess-chat-toggle')!;
  private elBtnLichessNextPuzzle = document.getElementById('btn-lichess-next-puzzle')!;
  private elLichessChatBox = document.getElementById('lichess-chat-box')!;
  private elLichessChatLog = document.getElementById('lichess-chat-log')!;
  private elInputLichessChat = document.getElementById('input-lichess-chat') as HTMLInputElement;
  private elChallengeCard = document.getElementById('challenge-card')!;
  private elChallengeTitle = document.getElementById('challenge-title')!;
  private elChallengeMeta = document.getElementById('challenge-meta')!;
  private elExplorerBox = document.getElementById('explorer-box')!;
  private elExplorerTotal = document.getElementById('explorer-total')!;
  private elExplorerMoves = document.getElementById('explorer-moves')!;
  private elReviewSummary = document.getElementById('review-summary')!;
  private elReviewAccWhite = document.getElementById('review-acc-white')!;
  private elReviewAccBlack = document.getElementById('review-acc-black')!;
  private elReviewChart = document.getElementById('review-chart')!;
  private elBtnAnalyzeGame = document.getElementById('btn-analyze-game') as HTMLButtonElement;
  private elLichessAuthDisconn = document.getElementById('lichess-auth-disconnected')!;
  private elLichessAuthConn = document.getElementById('lichess-auth-connected')!;
  private elInputLichessToken = document.getElementById('input-lichess-token') as HTMLInputElement;
  private elLichessAuthError = document.getElementById('lichess-auth-error')!;
  private elLichessUsername = document.getElementById('lichess-username')!;
  private elLichessRating = document.getElementById('lichess-rating')!;
  private elLichessOngoingList = document.getElementById('lichess-ongoing-list')!;
  private elBtnLichessSeek = document.getElementById('btn-lichess-seek') as HTMLButtonElement;
  private elInputLichessFriend = document.getElementById('input-lichess-friend') as HTMLInputElement;
  // Studio, Training, Museum & Variant DOM references
  private elStudioModal = document.getElementById('studio-modal')!;
  private elMuseumBar = document.getElementById('museum-bar')!;
  private elMuseumBadge = document.getElementById('museum-badge')!;
  private elMuseumBarTitle = document.getElementById('museum-bar-title')!;
  private elBtnMuseumAutoplay = document.getElementById('btn-museum-autoplay')!;
  private elBtnMuseumPlayfrom = document.getElementById('btn-museum-playfrom')!;
  private elZenExitBar = document.getElementById('zen-exit-bar')!;
  private elCoordHud = document.getElementById('coord-hud')!;
  private elCoordTarget = document.getElementById('coord-target')!;
  private elCoordScore = document.getElementById('coord-score')!;
  private elCoordTimer = document.getElementById('coord-timer')!;
  private elCoordBestScore = document.getElementById('coord-best-score')!;
  private elConfirmMoveBar = document.getElementById('confirm-move-bar')!;
  private elConfirmMoveText = document.getElementById('confirm-move-text')!;
  private elActiveVariantBadge = document.getElementById('active-variant-badge')!;
  private elBtnVoiceInput = document.getElementById('btn-voice-input')!;
  private elInputPgnFen = document.getElementById('input-pgn-fen') as HTMLTextAreaElement;

  constructor() {
    const container = document.getElementById('canvas-container')!;
    this.scene = new BoardScene(container, {
      onSquareClick: (sq) => this.handleSquareClick(sq),
      onDragMove: (from, to) => this.handleDragMove(from, to),
      onPickup: (sq) => {
        if (!this.canInteractWithSquare(sq)) return false;
        this.audio.playPickup();
        this.selectSquare(sq);
        return true;
      },
      canInteractWithSquare: (sq) => this.canInteractWithSquare(sq),
      onBlockedGrab: (sq) => this.explainBlockedGrab(sq),
      onRightClick: () => {
        if (this.lichessPremove) {
          this.clearPremove();
          this.showToast('Premove cancelled');
        }
      },
      onSquareHover: (sq) => {
        this.hoveredSquare = sq;
        if (this.threatsEnabled) this.updateThreatOverlay();
      },
    });

    this.worker = new Worker(new URL('./engine/aiWorker.ts', import.meta.url), {
      type: 'module',
    });
    this.worker.onmessage = (e: MessageEvent<EngineResponse>) => this.handleWorkerMessage(e.data);

    this.loadPreferences();
    this.bindUI();
    this.bindKeyboard();
    this.syncDrawerInset(true);
    window.addEventListener('resize', () => this.syncDrawerInset(true));
    const wakeLichess = () => this.wakeLichessConnections();
    window.addEventListener('online', wakeLichess);
    window.addEventListener('focus', wakeLichess);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) wakeLichess();
    });
    this.syncEverything(false);
    this.startClockLoop();
    this.restoreLichessSession();
  }

  private loadPreferences(): void {
    try {
      const raw = window.localStorage.getItem(PREFS_STORAGE_KEY);
      if (!raw) return;
      const p = JSON.parse(raw) as Partial<SavedPreferences>;
      if (p.theme === 'walnut' || p.theme === 'emerald' || p.theme === 'obsidian') {
        this.theme = p.theme;
        this.scene.setTheme(p.theme);
        const bundle = getThemeBundle(p.theme);
        this.audio.setMaterial(bundle.audioMaterial);
        this.elThemeSubtitle.textContent = bundle.subtitle;
        document.querySelectorAll('.swatch-btn').forEach((btn) => {
          btn.classList.toggle('active', (btn as HTMLElement).dataset.theme === p.theme);
        });
      }
      if (p.camera === 'classic' || p.camera === 'overhead' || p.camera === 'dramatic' || p.camera === 'side') {
        this.currentCameraPreset = p.camera;
        this.scene.setCameraPreset(p.camera, true);
        document.querySelectorAll('.seg-btn').forEach((btn) => {
          btn.classList.toggle('active', (btn as HTMLElement).dataset.cam === p.camera);
        });
      }
      if (typeof p.sound === 'boolean') {
        this.audio.setEnabled(p.sound);
        this.elSoundOn.classList.toggle('hidden', !p.sound);
        this.elSoundOff.classList.toggle('hidden', p.sound);
        this.elBtnSound.setAttribute('aria-pressed', String(p.sound));
      }
      if (p.mode === 'ai-white' || p.mode === 'ai-black' || p.mode === 'pvp' || p.mode === 'ai-vs-ai') {
        this.mode = p.mode;
        (document.getElementById('select-mode') as HTMLSelectElement).value = p.mode;
        if (p.mode === 'ai-black') {
          this.isFlipped = true;
          this.scene.setFlipped(true, true);
        }
      }
      if (p.difficulty === 'casual' || p.difficulty === 'club' || p.difficulty === 'master' || p.difficulty === 'grandmaster') {
        this.difficulty = p.difficulty;
        (document.getElementById('select-difficulty') as HTMLSelectElement).value = p.difficulty;
      }
      if (typeof p.timeControlSec === 'number') {
        this.timeControlSec = p.timeControlSec;
        this.timeIncrementSec = p.timeControlSec === 900 ? 10 : 0;
        this.clockWhite = p.timeControlSec;
        this.clockBlack = p.timeControlSec;
        (document.getElementById('select-time') as HTMLSelectElement).value = String(p.timeControlSec);
      }
      if (typeof p.autoFlip2P === 'boolean') {
        this.autoFlip2P = p.autoFlip2P;
        (document.getElementById('toggle-autoflip') as HTMLInputElement).checked = p.autoFlip2P;
      }
      if (typeof p.coords === 'boolean') {
        this.scene.setCoordinatesVisible(p.coords);
        (document.getElementById('toggle-coords') as HTMLInputElement).checked = p.coords;
      }
      if (typeof p.evalBar === 'boolean') {
        this.elEvalBarWrap.classList.toggle('hidden', !p.evalBar);
        (document.getElementById('toggle-eval') as HTMLInputElement).checked = p.evalBar;
      }
      if (typeof p.explorer === 'boolean') {
        this.explorerEnabled = p.explorer;
        (document.getElementById('toggle-explorer') as HTMLInputElement).checked = p.explorer;
      }
      if (typeof p.lightAngleDeg === 'number') {
        this.lightAngleDeg = p.lightAngleDeg;
        (document.getElementById('range-light-angle') as HTMLInputElement).value = String(p.lightAngleDeg);
      }
      if (typeof p.lightWarmth === 'number') {
        this.lightWarmth = p.lightWarmth;
        (document.getElementById('range-light-warmth') as HTMLInputElement).value = String(p.lightWarmth);
      }
      this.scene.setLightingTuning(this.lightAngleDeg, this.lightWarmth / 100);
      if (typeof p.drawerCollapsed === 'boolean') {
        this.elSideDrawer.classList.toggle('collapsed', p.drawerCollapsed);
      }
      if (p.mood === 'morning' || p.mood === 'golden' || p.mood === 'candlelight') {
        this.atmosphereMood = p.mood;
        this.scene.setAtmosphereMood(p.mood);
        document.querySelectorAll('.mood-btn').forEach((btn) => {
          btn.classList.toggle('active', (btn as HTMLElement).dataset.mood === p.mood);
        });
      }
      if (p.ambience === 'off' || p.ambience === 'rain' || p.ambience === 'fireplace' || p.ambience === 'study') {
        this.ambienceMode = p.ambience;
        this.audio.setAmbience(p.ambience);
        document.querySelectorAll('.ambience-btn').forEach((btn) => {
          btn.classList.toggle('active', (btn as HTMLElement).dataset.ambience === p.ambience);
        });
      }
      if (typeof p.threats === 'boolean') {
        this.threatsEnabled = p.threats;
        (document.getElementById('toggle-threats') as HTMLInputElement).checked = p.threats;
      }
      if (typeof p.cinematic === 'boolean') {
        this.cinematicEnabled = p.cinematic;
        (document.getElementById('toggle-cinematic') as HTMLInputElement).checked = p.cinematic;
      }
      if (typeof p.confirmMove === 'boolean') {
        this.confirmMoveEnabled = p.confirmMove;
        (document.getElementById('toggle-confirm-move') as HTMLInputElement).checked = p.confirmMove;
      }
      if (typeof p.voiceAnnounce === 'boolean') {
        this.voiceAnnounceEnabled = p.voiceAnnounce;
        (document.getElementById('toggle-voice-announce') as HTMLInputElement).checked = p.voiceAnnounce;
      }
      if (typeof p.coordBest === 'number') {
        this.coordTrainerBest = p.coordBest;
        this.elCoordBestScore.textContent = String(p.coordBest);
      }
    } catch {
      // Ignore corrupt preference payload
    }
  }

  private savePreferences(): void {
    try {
      const data: SavedPreferences = {
        theme: this.theme,
        camera: this.currentCameraPreset,
        sound: this.audio.isEnabled(),
        mode: this.mode,
        difficulty: this.difficulty,
        timeControlSec: this.timeControlSec,
        autoFlip2P: this.autoFlip2P,
        coords: this.coordTrainerActive
          ? this.coordRestoreVisible
          : (document.getElementById('toggle-coords') as HTMLInputElement).checked,
        evalBar: (document.getElementById('toggle-eval') as HTMLInputElement).checked,
        explorer: this.explorerEnabled,
        lightAngleDeg: this.lightAngleDeg,
        lightWarmth: this.lightWarmth,
        drawerCollapsed: this.elSideDrawer.classList.contains('collapsed'),
        ambience: this.ambienceMode,
        mood: this.atmosphereMood,
        threats: this.threatsEnabled,
        cinematic: this.cinematicEnabled,
        confirmMove: this.confirmMoveEnabled,
        voiceAnnounce: this.voiceAnnounceEnabled,
        coordBest: this.coordTrainerBest,
      };
      window.localStorage.setItem(PREFS_STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Ignore storage errors
    }
  }

  private syncDrawerInset(instant = false): void {
    const isCollapsed = this.zenMode || this.elSideDrawer.classList.contains('collapsed');
    const inset = isCollapsed || window.innerWidth <= 720 ? 0 : this.elSideDrawer.offsetWidth + 16;
    this.scene.setRightInsetPx(inset, instant);
  }

  private clearPremove(): void {
    this.lichessPremove = null;
    this.scene.setPremove(null, null);
  }

  private getPremoveTargets(from: string): Array<{ to: string; isCapture: boolean }> {
    const piece = this.chess.get(from as Square);
    if (!piece) return [];
    const file = from.charCodeAt(0) - 97;
    const rank = parseInt(from[1], 10) - 1;
    const files = 'abcdefgh';
    const out: Array<{ to: string; isCapture: boolean }> = [];
    const push = (f: number, r: number) => {
      if (f < 0 || f > 7 || r < 0 || r > 7) return;
      const to = `${files[f]}${r + 1}`;
      const occ = this.chess.get(to as Square);
      out.push({ to, isCapture: Boolean(occ && occ.color !== piece.color) });
    };

    if (piece.type === 'p') {
      const dir = piece.color === 'w' ? 1 : -1;
      const startRank = piece.color === 'w' ? 1 : 6;
      push(file, rank + dir);
      if (rank === startRank) push(file, rank + dir * 2);
      push(file - 1, rank + dir);
      push(file + 1, rank + dir);
    } else if (piece.type === 'n') {
      for (const [df, dr] of [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]]) {
        push(file + df, rank + dr);
      }
    } else if (piece.type === 'k') {
      for (let df = -1; df <= 1; df++) {
        for (let dr = -1; dr <= 1; dr++) {
          if (df !== 0 || dr !== 0) push(file + df, rank + dr);
        }
      }
      if (file === 4 && (rank === 0 || rank === 7)) {
        push(2, rank);
        push(6, rank);
      }
    } else {
      const dirs: Array<[number, number]> = [];
      if (piece.type === 'b' || piece.type === 'q') dirs.push([1, 1], [1, -1], [-1, 1], [-1, -1]);
      if (piece.type === 'r' || piece.type === 'q') dirs.push([1, 0], [-1, 0], [0, 1], [0, -1]);
      for (const [df, dr] of dirs) {
        for (let step = 1; step < 8; step++) {
          const nf = file + df * step;
          const nr = rank + dr * step;
          if (nf < 0 || nf > 7 || nr < 0 || nr > 7) break;
          push(nf, nr);
        }
      }
    }
    return out;
  }

  private isChessDraw(): boolean {
    if (!this.chess.isDraw()) return false;
    if (
      this.lichessMode === 'none' &&
      this.activeVariant === 'koth' &&
      this.chess.isInsufficientMaterial()
    ) {
      const halfmoves = parseInt(this.chess.fen().split(' ')[4] ?? '0', 10);
      return this.chess.isStalemate() || this.chess.isThreefoldRepetition() || halfmoves >= 100;
    }
    return true;
  }

  private isChessTerminal(): boolean {
    return this.chess.isCheckmate() || this.isChessDraw();
  }

  private isAiTurn(): boolean {
    if (this.lichessMode !== 'none') return false;
    if (this.isChessTerminal() || this.flaggedWinner || this.kothWinner) return false;
    const turn = this.chess.turn();
    if (this.mode === 'ai-white') return turn === 'b';
    if (this.mode === 'ai-black') return turn === 'w';
    if (this.mode === 'ai-vs-ai') return true;
    return false;
  }

  private isLichessGameActive(): boolean {
    return isLichessStatusLive(this.lichessGameStatus);
  }

  private getActiveLichessColor(): PieceColor {
    return this.lichessStreamReady
      ? this.lichessMyColor
      : (this.lichessColorHint ?? this.chess.turn());
  }

  private explainBlockedGrab(sq: string): void {
    const piece = this.chess.get(sq as Square);
    if (!piece) return;
    if (this.viewPly !== null) {
      this.showToast('Viewing history — click Live or press → to resume');
      return;
    }
    if (this.lichessMode === 'tv') {
      this.showToast('Spectating Lichess TV — click Exit in the drawer to play');
      return;
    }
    if (this.lichessMode === 'game') {
      if (!this.isLichessGameActive()) {
        this.showToast(`Lichess match ended (${this.lichessGameStatus})`);
        return;
      }
      const myColor = this.getActiveLichessColor();
      if (piece.color !== myColor) {
        this.showToast(
          `You are playing ${myColor === 'w' ? 'White' : 'Black'} in this Lichess match`
        );
      }
    }
  }

  private canInteractWithSquare(sq: string): boolean {
    if (this.coordTrainerActive) return true;
    if (this.viewPly !== null) return false;
    if (this.isChessTerminal() || this.flaggedWinner || this.kothWinner || this.pendingPromotion) return false;
    if (this.lichessMode === 'tv') return false;
    if (this.lichessMode === 'puzzle') {
      if (this.puzzleSolved || this.puzzleBusy) return false;
      const piece = this.chess.get(sq as Square);
      return Boolean(piece && piece.color === this.chess.turn());
    }
    if (this.lichessMode === 'game') {
      if (!this.isLichessGameActive()) return false;
      // Allow picking up own pieces immediately (and during opponent's turn to queue premoves!)
      const piece = this.chess.get(sq as Square);
      return Boolean(piece && piece.color === this.getActiveLichessColor());
    }
    if (this.isAiTurn() || this.aiThinking) return false;
    const piece = this.chess.get(sq as Square);
    return Boolean(piece && piece.color === this.chess.turn());
  }

  private computeCapturedForChess(chessInstance: Chess): {
    white: PieceType[];
    black: PieceType[];
  } {
    const rankOrder: Record<PieceType, number> = { q: 0, r: 1, b: 2, n: 3, p: 4, k: 5 };
    const history = chessInstance.history({ verbose: true });

    if (history.length > 0 || this.lichessMode !== 'tv') {
      const white: PieceType[] = [];
      const black: PieceType[] = [];
      for (const m of history) {
        if (m.captured) {
          const cap = m.captured as PieceType;
          if (m.color === 'w') black.push(cap);
          else white.push(cap);
        }
      }
      white.sort((a, b) => rankOrder[a] - rankOrder[b]);
      black.sort((a, b) => rankOrder[a] - rankOrder[b]);
      return { white, black };
    }

    // Fallback for mid-game Lichess TV snapshots with no prior move history
    const board = chessInstance.board();
    const countsW: Record<PieceType, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };
    const countsB: Record<PieceType, number> = { p: 0, n: 0, b: 0, r: 0, q: 0, k: 0 };

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = board[r][f];
        if (!cell) continue;
        if (cell.color === 'w') countsW[cell.type]++;
        else countsB[cell.type]++;
      }
    }

    const promotedW =
      Math.max(0, countsW.q - 1) +
      Math.max(0, countsW.r - 2) +
      Math.max(0, countsW.b - 2) +
      Math.max(0, countsW.n - 2);
    const promotedB =
      Math.max(0, countsB.q - 1) +
      Math.max(0, countsB.r - 2) +
      Math.max(0, countsB.b - 2) +
      Math.max(0, countsB.n - 2);

    const order: PieceType[] = ['q', 'r', 'b', 'n', 'p'];
    const white: PieceType[] = [];
    const black: PieceType[] = [];
    for (const t of order) {
      let lostW = Math.max(0, START_PIECE_COUNTS[t] - countsW[t]);
      let lostB = Math.max(0, START_PIECE_COUNTS[t] - countsB[t]);
      if (t === 'p') {
        lostW = Math.max(0, lostW - promotedW);
        lostB = Math.max(0, lostB - promotedB);
      }
      for (let i = 0; i < lostW; i++) white.push(t);
      for (let i = 0; i < lostB; i++) black.push(t);
    }
    return { white, black };
  }

  private computeCaptured(): { white: PieceType[]; black: PieceType[] } {
    return this.computeCapturedForChess(this.chess);
  }

  private findKingSquare(color: PieceColor, chessInstance: Chess = this.chess): string | null {
    const board = chessInstance.board();
    const files = 'abcdefgh';
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const p = board[r][f];
        if (p && p.type === 'k' && p.color === color) {
          return `${files[f]}${8 - r}`;
        }
      }
    }
    return null;
  }

  private selectSquare(sq: string | null): void {
    this.selectedSquare = sq;
    if (!sq) {
      this.scene.setSelection(null, []);
      return;
    }
    if (this.lichessMode === 'game' && this.chess.turn() !== this.getActiveLichessColor()) {
      this.scene.setSelection(sq, this.getPremoveTargets(sq));
      return;
    }
    const moves = this.chess.moves({ square: sq as Square, verbose: true });
    const targets = moves.map((m) => ({
      to: m.to,
      isCapture: Boolean(m.captured),
    }));
    this.scene.setSelection(sq, targets);
  }

  private isPromotionMove(from: string, to: string): boolean {
    const piece = this.chess.get(from as Square);
    if (!piece || piece.type !== 'p') return false;
    const targetRank = to[1];
    return (piece.color === 'w' && targetRank === '8') || (piece.color === 'b' && targetRank === '1');
  }

  private handleSquareClick(sq: string): void {
    if (this.coordTrainerActive) {
      this.handleCoordTrainerClick(sq);
      return;
    }
    if (this.viewPly !== null) {
      this.showToast('Viewing history — click Live or press → to resume');
      return;
    }
    if (this.isChessTerminal() || this.flaggedWinner || this.kothWinner || this.pendingPromotion) return;
    if (this.lichessMode === 'tv' || this.puzzleBusy || this.puzzleSolved) return;
    if (this.isAiTurn() || this.aiThinking) return;

    const mySide = this.lichessMode === 'game' ? this.getActiveLichessColor() : this.chess.turn();

    if (this.selectedSquare) {
      if (this.selectedSquare === sq) {
        this.selectSquare(null);
        return;
      }
      const clickedPiece = this.chess.get(sq as Square);
      // Re-select another friendly piece
      if (clickedPiece && clickedPiece.color === mySide && this.canInteractWithSquare(sq)) {
        this.audio.playPickup();
        this.selectSquare(sq);
        return;
      }
      // Attempt move (or queue premove on Lichess)
      this.tryExecuteHumanMove(this.selectedSquare, sq);
      return;
    }

    if (this.canInteractWithSquare(sq)) {
      this.audio.playPickup();
      this.selectSquare(sq);
    } else if (this.lichessMode === 'game') {
      this.explainBlockedGrab(sq);
    }
  }

  private handleDragMove(from: string, to: string): boolean {
    return this.tryExecuteHumanMove(from, to);
  }

  private tryExecuteHumanMove(from: string, to: string): boolean {
    // Queue Lichess premove when it's the opponent's turn
    if (this.lichessMode === 'game' && this.chess.turn() !== this.getActiveLichessColor()) {
      if (!this.isLichessGameActive()) return false;
      const targets = this.getPremoveTargets(from);
      if (!targets.some((t) => t.to === to)) {
        this.selectSquare(null);
        return false;
      }
      const promotion: PieceType | undefined = this.isPromotionMove(from, to) ? 'q' : undefined;
      this.lichessPremove = { from, to, promotion };
      this.scene.setPremove(from, to);
      this.selectSquare(null);
      this.showToast(`Premove queued: ${from} → ${to} (Right-click to cancel)`);
      return false; // Snap visual piece back until opponent actually moves
    }

    const legal = this.chess.moves({ square: from as Square, verbose: true });
    const match = legal.find((m) => m.to === to);
    if (!match) {
      this.selectSquare(null);
      return false;
    }

    if (this.isPromotionMove(from, to)) {
      this.openPromotionModal(from, to, this.chess.turn());
      return false; // Hold piece cleanly until user picks promotion piece
    }

    this.scene.clearUserAnnotations();
    if (this.lichessMode === 'puzzle') {
      return this.submitPuzzleMove(from, to);
    }
    if (this.lichessMode === 'game') {
      return this.submitLichessMove(from, to);
    }

    if (this.confirmMoveEnabled && !this.isAiTurn()) {
      this.promptConfirmMove(from, to, undefined, match.san);
      this.selectSquare(null);
      return false;
    }

    this.executeMove(from, to);
    return true;
  }

  private animateAppliedMove(move: Move): void {
    let capturedSquare: string | undefined;
    if (move.captured) {
      if (move.flags.includes('e')) {
        const capRank = move.color === 'w' ? parseInt(move.to[1], 10) - 1 : parseInt(move.to[1], 10) + 1;
        capturedSquare = `${move.to[0]}${capRank}`;
      } else {
        capturedSquare = move.to;
      }
    }

    const isCastle: 'k' | 'q' | undefined = move.flags.includes('k')
      ? 'k'
      : move.flags.includes('q')
        ? 'q'
        : undefined;

    const captured = this.computeCaptured();
    this.scene.syncPosition(this.chess.board(), captured.white, captured.black, {
      animateMove: {
        from: move.from,
        to: move.to,
        piece: move.piece,
        color: move.color,
        captured: move.captured as PieceType | undefined,
        capturedSquare,
        isCastle,
        promotion: move.promotion as PieceType | undefined,
      },
    });

    if (move.promotion) this.audio.playPromote();
    else if (isCastle) this.audio.playCastle();
    else if (move.captured) this.audio.playCapture(move.piece);
    else this.audio.playPlace(move.piece, 1.0);

    if (this.lichessMode !== 'tv') {
      this.audio.playClockPress();
    }

    if (this.isChessTerminal() || this.kothWinner) {
      this.audio.playGameOver(!this.chess.isCheckmate() && !this.kothWinner);
    } else if (this.chess.inCheck()) {
      this.audio.playCheck();
    }

    // Cinematic highlight pulse on mate, promotion, Queen capture, or King of the Hill win
    if (this.cinematicEnabled) {
      if (this.chess.isCheckmate() || this.kothWinner) {
        const winKing = this.kothWinner
          ? this.findKingSquare(this.kothWinner)
          : this.findKingSquare(this.chess.turn());
        if (winKing) this.scene.triggerCinematicPulse(winKing, 0xf7cf68);
      } else if (move.promotion) {
        this.scene.triggerCinematicPulse(move.to, 0x52d484);
      } else if (move.captured === 'q') {
        this.scene.triggerCinematicPulse(move.to, 0xf27d52);
      }
    }

    if (this.voiceAnnounceEnabled && this.lichessMode !== 'tv') {
      this.speakMove(move.san);
    }
  }

  private executeMove(from: string, to: string, promotion?: PieceType): Move | null {
    if (this.lichessMode === 'puzzle') {
      this.submitPuzzleMove(from, to, promotion);
      return null;
    }
    if (this.lichessMode === 'game') {
      this.submitLichessMove(from, to, promotion);
      return null;
    }

    const move = this.chess.move({ from, to, promotion });
    if (!move) return null;

    if (!this.hasMadeFirstMove) {
      this.hasMadeFirstMove = true;
      this.elControlsHint.classList.add('faded');
    }

    // Apply time increment to the side that just moved
    if (this.timeControlSec > 0 && this.timeIncrementSec > 0) {
      if (move.color === 'w') this.clockWhite += this.timeIncrementSec;
      else this.clockBlack += this.timeIncrementSec;
    }

    this.historyUci.push(move.from + move.to + (move.promotion ?? ''));
    this.selectSquare(null);
    this.scene.setHintMove(null, null);

    // Check King of the Hill instant victory
    if (this.activeVariant === 'koth') {
      const hill = ['d4', 'e4', 'd5', 'e5'];
      if (move.piece === 'k' && hill.includes(move.to)) {
        this.kothWinner = move.color;
      }
    }

    this.animateAppliedMove(move);

    // Auto-flip in Pass & Play mode
    if (this.mode === 'pvp' && this.autoFlip2P && !this.isChessTerminal() && !this.kothWinner) {
      const wantFlip = this.chess.turn() === 'b';
      if (wantFlip !== this.isFlipped) {
        this.isFlipped = wantFlip;
        this.scene.setFlipped(wantFlip);
      }
    }

    this.updateOverlays();
    this.updateUI();

    if (this.isChessTerminal() || this.kothWinner) {
      setTimeout(() => this.showGameOverModal(), 550);
    } else if (this.isAiTurn()) {
      this.scheduleAiMove();
    } else {
      this.requestQuickEval();
    }

    return move;
  }

  private openPromotionModal(from: string, to: string, color: PieceColor): void {
    this.pendingPromotion = { from, to, color };
    const glyphs = color === 'w' ? PIECE_GLYPH_WHITE : PIECE_GLYPH_BLACK;
    this.elPromoChoices.querySelectorAll('.promo-btn').forEach((btn) => {
      const p = (btn as HTMLElement).dataset.piece as PieceType;
      const gSpan = btn.querySelector('.promo-glyph');
      if (gSpan) gSpan.textContent = glyphs[p];
    });
    this.elPromoModal.classList.remove('hidden');
  }

  private cancelPendingRequests(): void {
    this.currentReqId++;
    this.aiThinking = false;
    if (this.aiTimeoutId !== null) {
      window.clearTimeout(this.aiTimeoutId);
      this.aiTimeoutId = null;
    }
    this.elAiSpinner.classList.add('hidden');
  }

  private scheduleAiMove(): void {
    this.cancelPendingRequests();
    this.aiThinking = true;
    this.updateStatusHeader();
    this.elAiSpinner.classList.remove('hidden');

    const reqId = ++this.currentReqId;
    const delay = this.mode === 'ai-vs-ai' ? 520 : 320;
    this.aiTimeoutId = window.setTimeout(() => {
      this.aiTimeoutId = null;
      if (
        reqId !== this.currentReqId ||
        this.isChessTerminal() ||
        this.flaggedWinner ||
        this.kothWinner
      ) {
        return;
      }
      const req: EngineRequest = {
        id: reqId,
        type: 'move',
        fen: this.chess.fen(),
        difficulty: this.difficulty,
        variant: this.activeVariant,
        historyUci: [...this.historyUci],
      };
      this.worker.postMessage(req);
    }, delay);
  }

  private requestQuickEval(): void {
    if (this.isChessTerminal() || this.flaggedWinner || this.kothWinner) return;
    const reqId = ++this.currentReqId;
    const req: EngineRequest = {
      id: reqId,
      type: 'eval',
      fen: this.chess.fen(),
      difficulty: 'casual',
      variant: this.activeVariant,
    };
    this.worker.postMessage(req);
  }

  private requestHint(): void {
    if (this.lichessMode === 'tv') return;
    if (this.lichessMode === 'puzzle' && this.puzzleData && !this.puzzleSolved) {
      const uci = this.puzzleData.puzzle.solution[this.puzzleStep];
      if (uci) {
        this.scene.setHintMove(uci.slice(0, 2), uci.slice(2, 4));
        this.showToast(`Puzzle Hint: ${uci.slice(0, 2)} → ${uci.slice(2, 4)}`);
      }
      return;
    }
    if (
      this.isChessTerminal() ||
      this.flaggedWinner ||
      this.kothWinner ||
      this.aiThinking ||
      this.isAiTurn()
    ) {
      return;
    }
    this.showToast('Calculating best move…');
    const reqId = ++this.currentReqId;
    const req: EngineRequest = {
      id: reqId,
      type: 'hint',
      fen: this.chess.fen(),
      difficulty: 'master',
      variant: this.activeVariant,
      historyUci: [...this.historyUci],
    };
    this.worker.postMessage(req);
  }

  private requestGameReview(): void {
    const history = this.chess.history({ verbose: true });
    if (history.length === 0) {
      this.showToast('Play at least one move to analyze');
      return;
    }
    this.elGameOverModal.classList.add('hidden');
    this.elSideDrawer.classList.remove('collapsed');
    this.syncDrawerInset(false);

    let replay: Chess;
    try {
      replay = new Chess(this.baseFen);
    } catch {
      replay = new Chess();
    }
    const fens: string[] = [replay.fen()];
    const sans: string[] = [];
    for (const m of history) {
      replay.move({ from: m.from, to: m.to, promotion: m.promotion });
      fens.push(replay.fen());
      sans.push(m.san);
    }

    this.reviewLoading = true;
    this.elBtnAnalyzeGame.textContent = 'Analyzing…';
    this.elBtnAnalyzeGame.disabled = true;
    this.showToast(`Analyzing ${sans.length} plies…`);

    const reqId = ++this.currentReqId;
    const req: EngineRequest = {
      id: reqId,
      type: 'review',
      fen: this.chess.fen(),
      difficulty: 'club',
      variant: this.activeVariant,
      fens,
      sans,
    };
    this.worker.postMessage(req);
  }

  private renderGameReview(review: GameReviewResult): void {
    this.currentReview = review;
    this.reviewLoading = false;
    this.elBtnAnalyzeGame.textContent = 'Analyze';
    this.elBtnAnalyzeGame.disabled = false;
    this.elReviewSummary.classList.remove('hidden');
    this.elReviewAccWhite.textContent = String(review.whiteAccuracy);
    this.elReviewAccBlack.textContent = String(review.blackAccuracy);

    const w = 260;
    const h = 44;
    const items = review.items;
    const pts = items.map((it, idx) => {
      const x = items.length === 1 ? w / 2 : (idx / (items.length - 1)) * w;
      const norm = Math.tanh(Math.max(-900, Math.min(900, it.scoreCp)) / 420);
      const y = h / 2 - norm * (h / 2 - 3);
      return { x, y, ply: it.ply };
    });
    const linePath = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const areaPath = `${linePath} L${pts[pts.length - 1].x.toFixed(1)},${h / 2} L${pts[0].x.toFixed(1)},${h / 2} Z`;
    this.elReviewChart.innerHTML = `
      <line x1="0" y1="${h / 2}" x2="${w}" y2="${h / 2}" stroke="rgba(229,193,122,0.28)" stroke-dasharray="3,3" stroke-width="1" />
      <path d="${areaPath}" fill="rgba(245,236,218,0.16)" />
      <path d="${linePath}" fill="none" stroke="#f0cc74" stroke-width="1.8" stroke-linejoin="round" />
    `;
    this.updateMovesList();
    this.showToast(`Review ready — W ${review.whiteAccuracy}% · B ${review.blackAccuracy}%`);
  }

  private scheduleExplorerFetch(): void {
    if (this.explorerDebounce !== null) window.clearTimeout(this.explorerDebounce);
    if (!this.explorerEnabled || this.lichessMode === 'puzzle' || this.chess.history().length > 16) {
      this.elExplorerBox.classList.add('hidden');
      return;
    }
    const fen = this.chess.fen();
    if (fen === this.lastExplorerFen && !this.elExplorerBox.classList.contains('hidden')) return;
    this.explorerDebounce = window.setTimeout(async () => {
      try {
        const data = await this.lichess.getMastersExplorer(fen);
        this.lastExplorerFen = fen;
        this.renderMastersExplorer(data.moves, data.white + data.draws + data.black);
      } catch {
        this.elExplorerBox.classList.add('hidden');
      }
    }, 320);
  }

  private renderMastersExplorer(moves: MastersExplorerMove[], total: number): void {
    if (!this.explorerEnabled || !moves.length) {
      this.elExplorerBox.classList.add('hidden');
      return;
    }
    this.elExplorerBox.classList.remove('hidden');
    this.elExplorerTotal.textContent = total > 1000 ? `${(total / 1000).toFixed(1)}k games` : `${total} games`;
    this.elExplorerMoves.innerHTML = moves
      .map((m) => {
        const sum = Math.max(1, m.white + m.draws + m.black);
        const wp = (m.white / sum) * 100;
        const dp = (m.draws / sum) * 100;
        const bp = (m.black / sum) * 100;
        const cntLabel = sum >= 1000 ? `${(sum / 1000).toFixed(1)}k` : String(sum);
        return `<div class="explorer-row" data-uci="${m.uci}" data-san="${m.san}">
          <span class="explorer-san">${m.san}</span>
          <span class="explorer-cnt">${cntLabel}</span>
          <div class="wdl-bar" title="W ${wp.toFixed(0)}% / D ${dp.toFixed(0)}% / B ${bp.toFixed(0)}%">
            <span class="wdl-w" style="width:${wp.toFixed(1)}%"></span>
            <span class="wdl-d" style="width:${dp.toFixed(1)}%"></span>
            <span class="wdl-b" style="width:${bp.toFixed(1)}%"></span>
          </div>
        </div>`;
      })
      .join('');

    this.elExplorerMoves.querySelectorAll('.explorer-row').forEach((row) => {
      const uci = (row as HTMLElement).dataset.uci!;
      row.addEventListener('mouseenter', () => {
        if (uci.length >= 4) this.scene.setHintMove(uci.slice(0, 2), uci.slice(2, 4));
      });
      row.addEventListener('mouseleave', () => this.scene.setHintMove(null, null));
      row.addEventListener('click', () => {
        if (this.viewPly !== null) this.setViewPly(null);
        if (this.lichessMode === 'none' && !this.isAiTurn() && !this.isChessTerminal() && !this.kothWinner) {
          this.executeMove(uci.slice(0, 2), uci.slice(2, 4), (uci[4] as PieceType) || undefined);
        } else {
          this.scene.clearUserAnnotations();
          this.scene.toggleUserArrow(uci.slice(0, 2), uci.slice(2, 4), 0x52c47d);
        }
      });
    });
  }

  private handleWorkerMessage(res: EngineResponse): void {
    if (res.id !== this.currentReqId) return;

    if (res.type === 'review' && res.review) {
      this.renderGameReview(res.review);
      return;
    }

    this.lastScoreCp = res.scoreCp;
    this.lastMateIn = res.mateIn;
    this.updateEvalBar();

    if (res.type === 'move') {
      this.aiThinking = false;
      this.elAiSpinner.classList.add('hidden');
      if (res.bestMove && !this.isChessTerminal() && !this.flaggedWinner && !this.kothWinner) {
        this.executeMove(res.bestMove.from, res.bestMove.to, res.bestMove.promotion);
      }
      return;
    }

    if (res.type === 'hint' && res.bestMove) {
      this.scene.setHintMove(res.bestMove.from, res.bestMove.to);
      this.showToast(`Hint: ${res.bestMove.from} → ${res.bestMove.to}`);
    }
  }

  private updateOverlays(): void {
    const history = this.chess.history({ verbose: true });
    if (history.length > 0) {
      const last = history[history.length - 1];
      this.scene.setLastMove(last.from, last.to);
    } else {
      this.scene.setLastMove(null, null);
    }

    if (this.chess.inCheck()) {
      this.scene.setCheckSquare(this.findKingSquare(this.chess.turn()));
    } else {
      this.scene.setCheckSquare(null);
    }
    this.scene.setHillHighlight(this.activeVariant === 'koth');
    this.updateThreatOverlay();
  }

  private syncEverything(checkAi = true): void {
    const captured = this.computeCaptured();
    this.scene.syncPosition(this.chess.board(), captured.white, captured.black);
    this.scene.setSelection(null, []);
    this.scene.setHintMove(null, null);
    this.updateOverlays();
    this.updateUI();
    if (checkAi && this.isAiTurn()) {
      this.scheduleAiMove();
    }
  }

  private updateStatusHeader(): void {
    this.elTurnDot.className = 'turn-dot';
    if (this.kothWinner) {
      const label = this.kothWinner === 'w' ? 'White Wins (Hill!)' : 'Black Wins (Hill!)';
      this.elTurnDot.classList.add(this.kothWinner === 'w' ? 'white' : 'black');
      this.elStatusText.textContent = label;
      return;
    }

    if (this.flaggedWinner) {
      const label = this.flaggedWinner === 'w' ? 'White Wins (Time)' : 'Black Wins (Time)';
      this.elTurnDot.classList.add(this.flaggedWinner === 'w' ? 'white' : 'black');
      this.elStatusText.textContent = label;
      return;
    }

    if (this.chess.isCheckmate()) {
      const winner = this.chess.turn() === 'w' ? 'Black' : 'White';
      this.elTurnDot.classList.add('check');
      this.elStatusText.textContent = `Checkmate · ${winner} Wins`;
      return;
    }

    if (this.isChessDraw()) {
      this.elTurnDot.classList.add('white');
      if (this.chess.isStalemate()) this.elStatusText.textContent = 'Draw · Stalemate';
      else if (this.chess.isThreefoldRepetition()) this.elStatusText.textContent = 'Draw · Repetition';
      else if (this.chess.isInsufficientMaterial()) this.elStatusText.textContent = 'Draw · Insufficient Material';
      else this.elStatusText.textContent = 'Draw · 50-Move Rule';
      return;
    }

    if (this.lichessMode === 'tv') {
      this.elTurnDot.classList.add(this.chess.turn() === 'w' ? 'white' : 'black');
      this.elStatusText.textContent = `Lichess TV · ${this.chess.turn() === 'w' ? 'White' : 'Black'} to Move`;
      return;
    }

    if (this.lichessMode === 'puzzle') {
      if (this.puzzleSolved) {
        this.elTurnDot.classList.add('white');
        this.elStatusText.textContent = 'Puzzle Solved!';
      } else {
        this.elTurnDot.classList.add(this.chess.turn() === 'w' ? 'white' : 'black');
        this.elStatusText.textContent = `Puzzle · Find Best Move (${this.chess.turn() === 'w' ? 'White' : 'Black'})`;
      }
      return;
    }

    if (this.lichessMode === 'game' && !this.isLichessGameActive()) {
      const res = formatLichessResult(this.lichessGameStatus, this.lichessWinner, this.lichessMyColor);
      if (this.lichessGameStatus === 'mate') this.elTurnDot.classList.add('check');
      else if (this.lichessWinner) this.elTurnDot.classList.add(this.lichessWinner === 'w' ? 'white' : 'black');
      else this.elTurnDot.classList.add('white');
      this.elStatusText.textContent = res.headerText;
      return;
    }

    const turn = this.chess.turn();
    const isCheck = this.chess.inCheck();
    if (isCheck) this.elTurnDot.classList.add('check');
    else this.elTurnDot.classList.add(turn === 'w' ? 'white' : 'black');

    if (this.aiThinking) {
      this.elStatusText.textContent = `${turn === 'w' ? 'White' : 'Black'} Thinking…`;
    } else if (isCheck) {
      this.elStatusText.textContent = `${turn === 'w' ? 'White' : 'Black'} in Check`;
    } else if (this.lichessMode === 'game') {
      const myColor = this.getActiveLichessColor();
      this.elStatusText.textContent =
        turn === myColor ? 'Lichess · Your Turn' : "Lichess · Opponent's Turn";
    } else {
      this.elStatusText.textContent = `${turn === 'w' ? 'White' : 'Black'} to Move`;
    }
  }

  private updateEvalBar(): void {
    if (this.lastMateIn !== undefined) {
      const whiteMating = this.lastMateIn > 0;
      this.elEvalBarWhite.style.width = whiteMating ? '100%' : '0%';
      this.elEvalScore.textContent = this.lastMateIn === 0 ? 'MATE' : `M${Math.abs(this.lastMateIn)}`;
      return;
    }
    const clamped = Math.max(-900, Math.min(900, this.lastScoreCp));
    // Logistic curve for pleasing visual sensitivity
    const pct = 50 + 50 * Math.tanh(clamped / 420);
    this.elEvalBarWhite.style.width = `${pct.toFixed(1)}%`;
    const pawns = (this.lastScoreCp / 100).toFixed(1);
    this.elEvalScore.textContent = this.lastScoreCp > 0 ? `+${pawns}` : pawns;
  }

  private updatePlayerCards(): void {
    const captured = this.computeCaptured();
    const board = this.chess.board();
    let matWhiteOnBoard = 0;
    let matBlackOnBoard = 0;
    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = board[r][f];
        if (!cell) continue;
        if (cell.color === 'w') matWhiteOnBoard += PIECE_VALUE[cell.type];
        else matBlackOnBoard += PIECE_VALUE[cell.type];
      }
    }
    const whiteAdv = matWhiteOnBoard - matBlackOnBoard;

    const topColor: PieceColor = this.isFlipped ? 'w' : 'b';
    const bottomColor: PieceColor = this.isFlipped ? 'b' : 'w';

    const labelFor = (color: PieceColor): string => {
      if (this.lichessMode === 'game') {
        return color === 'w' ? this.lichessWhiteName : this.lichessBlackName;
      }
      if (this.lichessMode === 'tv') {
        return color === 'w' ? this.tvWhiteName : this.tvBlackName;
      }
      if (this.lichessMode === 'puzzle' && this.puzzleData) {
        const longColor = color === 'w' ? 'white' : 'black';
        const pl = this.puzzleData.game.players.find((p) => p.color === longColor);
        if (pl) return `${pl.name}${pl.rating ? ` (${pl.rating})` : ''}`;
      }
      if (this.mode === 'ai-vs-ai') return `Atelier Engine (${DIFFICULTY_LABEL[this.difficulty]})`;
      if (this.mode === 'pvp') return color === 'w' ? 'Player 1 (White)' : 'Player 2 (Black)';
      const humanColor: PieceColor = this.mode === 'ai-white' ? 'w' : 'b';
      if (color === humanColor) return `You (${color === 'w' ? 'White' : 'Black'})`;
      return `Atelier Engine (${DIFFICULTY_LABEL[this.difficulty]})`;
    };

    const renderCaptured = (el: HTMLElement, side: PieceColor) => {
      // Show pieces this side has captured (opponent's lost pieces)
      const list = side === 'w' ? captured.black : captured.white;
      const glyphs = side === 'w' ? PIECE_GLYPH_BLACK : PIECE_GLYPH_WHITE;
      const diff = side === 'w' ? whiteAdv : -whiteAdv;
      const html = list.map((p) => `<span>${glyphs[p]}</span>`).join('');
      el.innerHTML = diff > 0 ? `${html}<span class="mat-diff">+${diff}</span>` : html;
    };

    this.elTopBadge.className = `player-badge ${topColor === 'w' ? 'white' : 'black'}`;
    this.elTopBadge.textContent = topColor === 'w' ? '♔' : '♚';
    this.elTopName.textContent = labelFor(topColor);
    renderCaptured(this.elTopCaptured, topColor);

    this.elBottomBadge.className = `player-badge ${bottomColor === 'w' ? 'white' : 'black'}`;
    this.elBottomBadge.textContent = bottomColor === 'w' ? '♔' : '♚';
    this.elBottomName.textContent = labelFor(bottomColor);
    renderCaptured(this.elBottomCaptured, bottomColor);

    const turn = this.chess.turn();
    const lichessLive = this.lichessMode !== 'game' || this.isLichessGameActive();
    const gameLive = !this.isChessTerminal() && !this.flaggedWinner && !this.kothWinner && lichessLive;
    this.elTopRow.classList.toggle('active-turn', gameLive && turn === topColor);
    this.elBottomRow.classList.toggle('active-turn', gameLive && turn === bottomColor);

    this.updateClockDisplays();
  }

  private updateClockDisplays(): void {
    const topColor: PieceColor = this.isFlipped ? 'w' : 'b';
    const bottomColor: PieceColor = this.isFlipped ? 'b' : 'w';
    const isOver = this.isChessTerminal() || Boolean(this.flaggedWinner) || Boolean(this.kothWinner);
    if (this.timeControlSec === 0) {
      this.elTopClock.textContent = '∞';
      this.elBottomClock.textContent = '∞';
      this.elTopClock.classList.remove('low-time');
      this.elBottomClock.classList.remove('low-time');
      this.scene.setClockState('∞', '∞', isOver ? null : this.chess.turn());
      return;
    }
    const wText = formatClock(this.clockWhite);
    const bText = formatClock(this.clockBlack);
    const topSec = topColor === 'w' ? this.clockWhite : this.clockBlack;
    const botSec = bottomColor === 'w' ? this.clockWhite : this.clockBlack;
    this.elTopClock.textContent = formatClock(topSec);
    this.elBottomClock.textContent = formatClock(botSec);
    this.elTopClock.classList.toggle('low-time', topSec < 30);
    this.elBottomClock.classList.toggle('low-time', botSec < 30);
    const lichessLive =
      this.lichessMode !== 'game' || this.isLichessGameActive();
    const gameLive = !isOver && lichessLive;
    this.scene.setClockState(wText, bText, gameLive ? this.chess.turn() : null);
  }

  private setViewPly(ply: number | null): void {
    const history = this.chess.history({ verbose: true });
    if (ply === null || ply >= history.length) {
      this.viewPly = null;
      this.syncEverything(false);
      return;
    }

    const targetPly = Math.max(0, ply);
    this.viewPly = targetPly;
    this.selectSquare(null);
    this.scene.setHintMove(null, null);

    let replay: Chess;
    try {
      replay = new Chess(this.baseFen);
    } catch {
      replay = new Chess();
    }
    let lastMove: Move | null = null;
    for (let i = 0; i < targetPly; i++) {
      const m = history[i];
      lastMove = replay.move({ from: m.from, to: m.to, promotion: m.promotion }) ?? lastMove;
    }

    const captured = this.computeCapturedForChess(replay);
    this.scene.syncPosition(replay.board(), captured.white, captured.black);
    if (lastMove) this.scene.setLastMove(lastMove.from, lastMove.to);
    else this.scene.setLastMove(null, null);
    this.scene.setCheckSquare(replay.inCheck() ? this.findKingSquare(replay.turn(), replay) : null);
    this.updateThreatOverlay();
    this.updateMovesList();
  }

  private updateMovesList(): void {
    const san = this.chess.history();
    const total = san.length;
    if (this.lichessMode === 'puzzle' && this.puzzleData) {
      this.elOpeningBanner.textContent = `Themes: ${this.puzzleData.puzzle.themes.slice(0, 3).join(' · ')}`;
    } else if (this.lichessMode === 'tv') {
      this.elOpeningBanner.textContent = `Lichess TV Live · ${detectOpeningName(san)}`;
    } else if (this.activeVariant === 'chess960') {
      this.elOpeningBanner.textContent = `Chess960 · ${total === 0 ? 'Starting Position' : `${Math.ceil(total / 2)} Moves`}`;
    } else if (this.activeVariant === 'koth') {
      this.elOpeningBanner.textContent = `King of the Hill · ${detectOpeningName(san)}`;
    } else if (this.activeOdds !== 'none') {
      this.elOpeningBanner.textContent = `Odds (${this.activeOdds}) · ${detectOpeningName(san)}`;
    } else {
      this.elOpeningBanner.textContent = detectOpeningName(san);
    }

    // Update replay banner & buttons
    const isViewingHistory = this.viewPly !== null && total > 0;
    const activePly = isViewingHistory ? this.viewPly! : total;
    this.elReplayBanner.classList.toggle('hidden', !isViewingHistory);
    if (isViewingHistory) {
      this.elReplayBannerText.textContent =
        activePly === 0 ? 'Viewing Starting Position' : `Viewing Move ${Math.ceil(activePly / 2)} (${activePly}/${total})`;
    }
    this.elBtnReplayStart.disabled = total === 0 || activePly === 0;
    this.elBtnReplayPrev.disabled = total === 0 || activePly === 0;
    this.elBtnReplayNext.disabled = total === 0 || !isViewingHistory;
    this.elBtnReplayLive.disabled = total === 0 || !isViewingHistory;
    this.elBtnReplayLive.classList.toggle('live-active', isViewingHistory);

    if (san.length === 0) {
      this.elMovesList.innerHTML =
        '<div class="moves-empty">Make a move to begin the match. Drag or click any piece.</div>';
      return;
    }

    let html = '';
    for (let i = 0; i < san.length; i += 2) {
      const moveNum = Math.floor(i / 2) + 1;
      const wPly = i + 1;
      const bPly = i + 2;
      const wMove = san[i];
      const bMove = san[i + 1];
      const wCls = isViewingHistory && activePly === wPly ? ' viewing' : !isViewingHistory && i === san.length - 1 ? ' latest' : '';
      const bCls = isViewingHistory && activePly === bPly ? ' viewing' : !isViewingHistory && i + 1 === san.length - 1 ? ' latest' : '';
      const wRev = this.currentReview?.items[i];
      const bRev = this.currentReview?.items[i + 1];
      const wBadge = wRev && CLS_SYMBOL[wRev.classification] ? `<span class="cls-badge ${wRev.classification}">${CLS_SYMBOL[wRev.classification]}</span>` : '';
      const bBadge = bRev && CLS_SYMBOL[bRev.classification] ? `<span class="cls-badge ${bRev.classification}">${CLS_SYMBOL[bRev.classification]}</span>` : '';
      html += `<div class="move-pair-row">
        <span class="move-num">${moveNum}.</span>
        <span class="move-san${wCls}" data-ply="${wPly}">${wMove}${wBadge}</span>
        <span class="move-san${bCls}"${bMove ? ` data-ply="${bPly}"` : ''}>${bMove ? `${bMove}${bBadge}` : ''}</span>
      </div>`;
    }
    this.elMovesList.innerHTML = html;
    this.elMovesList.querySelectorAll('.move-san[data-ply]').forEach((el) => {
      el.addEventListener('click', () => {
        const ply = parseInt((el as HTMLElement).dataset.ply!, 10);
        if (!Number.isNaN(ply)) this.setViewPly(ply >= total ? null : ply);
      });
    });
    if (!isViewingHistory) {
      this.elMovesList.scrollTop = this.elMovesList.scrollHeight;
    }
  }

  private updateUI(): void {
    this.updateStatusHeader();
    this.updatePlayerCards();
    this.updateMovesList();
    this.updateEvalBar();
    this.elBtnUndo.disabled = this.lichessMode !== 'none' || this.chess.history().length === 0;
    this.elBtnHint.disabled =
      this.lichessMode === 'tv' ||
      this.lichessMode === 'game' ||
      this.isChessTerminal() ||
      Boolean(this.flaggedWinner) ||
      Boolean(this.kothWinner) ||
      this.isAiTurn();
    this.elRowDifficulty.style.display =
      this.lichessMode !== 'none' || this.mode === 'pvp' ? 'none' : 'flex';
    this.updateLichessDotAndBar();
    this.scheduleExplorerFetch();
  }

  private startClockLoop(): void {
    if (this.clockTimer !== null) window.clearInterval(this.clockTimer);
    this.clockTimer = window.setInterval(() => {
      this.checkLichessStreamHealth();
      if (
        this.lichessMode === 'puzzle' ||
        (this.lichessMode === 'none' && this.timeControlSec === 0) ||
        (this.lichessMode === 'none' && this.chess.history().length === 0) ||
        this.isChessTerminal() ||
        this.flaggedWinner ||
        this.kothWinner
      ) {
        return;
      }
      // On Lichess, main clocks do not tick down until both sides have played their first move
      if (
        this.lichessMode === 'game' &&
        (!this.isLichessGameActive() || this.lichessAppliedMoves.length < 2)
      ) {
        return;
      }
      if (this.chess.turn() === 'w') {
        this.clockWhite = Math.max(0, this.clockWhite - 1);
        if (this.clockWhite === 0 && this.lichessMode === 'none') this.handleTimeout('b');
      } else {
        this.clockBlack = Math.max(0, this.clockBlack - 1);
        if (this.clockBlack === 0 && this.lichessMode === 'none') this.handleTimeout('w');
      }
      this.updateClockDisplays();
    }, 1000);
  }

  private handleTimeout(winner: PieceColor): void {
    this.flaggedWinner = winner;
    this.cancelPendingRequests();
    this.audio.playGameOver(false);
    this.updateUI();
    this.showGameOverModal();
  }

  private showGameOverModal(): void {
    let title = 'Game Over';
    let subtitle = '';
    let crown = '♔';

    if (this.lichessMode === 'game' && !this.isLichessGameActive()) {
      const res = formatLichessResult(this.lichessGameStatus, this.lichessWinner, this.lichessMyColor);
      title = res.title;
      subtitle = res.subtitle;
      crown = res.crown;
    } else if (this.kothWinner) {
      title = 'King of the Hill!';
      subtitle = `${this.kothWinner === 'w' ? 'White' : 'Black'} reached the center throne`;
      crown = this.kothWinner === 'w' ? '♔' : '♚';
    } else if (this.flaggedWinner) {
      title = 'Time Expired';
      subtitle = `${this.flaggedWinner === 'w' ? 'White' : 'Black'} wins on the clock`;
      crown = this.flaggedWinner === 'w' ? '♔' : '♚';
    } else if (this.chess.isCheckmate()) {
      const winner = this.chess.turn() === 'w' ? 'Black' : 'White';
      title = 'Checkmate';
      subtitle = `${winner} claims victory`;
      crown = winner === 'White' ? '♔' : '♚';
    } else {
      title = 'Draw';
      crown = '½';
      if (this.chess.isStalemate()) subtitle = 'Stalemate — no legal moves remain';
      else if (this.chess.isThreefoldRepetition()) subtitle = 'Threefold repetition';
      else if (this.chess.isInsufficientMaterial()) subtitle = 'Insufficient mating material';
      else subtitle = 'Fifty-move rule';
    }

    const totalMoves = Math.ceil(this.chess.history().length / 2);
    const opening = detectOpeningName(this.chess.history());

    this.elGameOverCrown.textContent = crown;
    this.elGameOverTitle.textContent = title;
    this.elGameOverSubtitle.textContent = subtitle;
    this.elGameOverStats.innerHTML = `
      <div class="stat-chip"><div class="val">${totalMoves}</div><div class="lbl">Moves</div></div>
      <div class="stat-chip"><div class="val">${this.elEvalScore.textContent}</div><div class="lbl">Eval</div></div>
      <div class="stat-chip"><div class="val">${opening.split('·')[0].trim().slice(0, 10)}</div><div class="lbl">Opening</div></div>
    `;
    document.getElementById('btn-rematch')!.textContent =
      this.lichessMode === 'game' ? 'Rematch' : 'Play Again';
    this.elGameOverModal.classList.remove('hidden');
  }

  public newGame(customFen?: string): void {
    this.stopMuseumAutoPlay();
    this.stopCoordTrainer();
    this.clearPendingConfirmMove();
    this.exitLichessMode(false);
    this.cancelPendingRequests();

    const humanColor: PieceColor = this.mode === 'ai-black' ? 'b' : 'w';
    let targetFen = customFen ?? START_FEN;
    if (!customFen) {
      if (this.activeVariant === 'chess960') {
        targetFen = generateChess960Fen();
      } else if (this.activeOdds !== 'none') {
        targetFen = buildOddsFen(this.activeOdds, humanColor);
      }
    }

    this.chess = new Chess(targetFen);
    this.baseFen = targetFen;
    this.currentReview = null;
    this.elReviewSummary.classList.add('hidden');
    this.viewPly = null;
    this.clearPremove();
    this.scene.clearUserAnnotations();
    this.historyUci = [];
    this.flaggedWinner = null;
    this.kothWinner = null;
    this.lichessWinner = null;
    this.lichessGameOverShown = false;
    this.pendingPromotion = null;
    this.selectedSquare = null;
    this.lastScoreCp = 0;
    this.lastMateIn = undefined;
    this.clockWhite = this.timeControlSec;
    this.clockBlack = this.timeControlSec;
    this.elPromoModal.classList.add('hidden');
    this.elGameOverModal.classList.add('hidden');
    this.museumMode = 'none';
    this.updateMuseumBar();
    this.updateVariantBadge();

    // Orient board cleanly toward the player
    const shouldFlip = this.mode === 'ai-black';
    if (shouldFlip !== this.isFlipped) {
      this.isFlipped = shouldFlip;
      this.scene.setFlipped(shouldFlip);
    }

    this.syncEverything(true);
    const label =
      this.activeVariant === 'chess960'
        ? 'New Chess960 match started'
        : this.activeVariant === 'koth'
          ? 'New King of the Hill match started'
          : this.activeOdds !== 'none'
            ? 'New odds match started'
            : 'New match started';
    this.showToast(label);
  }

  public undoMove(): void {
    if (this.chess.history().length === 0) return;
    this.cancelPendingRequests();
    this.viewPly = null;
    this.scene.clearUserAnnotations();
    this.flaggedWinner = null;
    this.kothWinner = null;
    this.currentReview = null;
    this.elReviewSummary.classList.add('hidden');
    this.pendingPromotion = null;
    this.elPromoModal.classList.add('hidden');
    this.elGameOverModal.classList.add('hidden');

    const popOne = () => {
      this.chess.undo();
      this.historyUci.pop();
    };

    if (this.mode === 'ai-white' || this.mode === 'ai-black') {
      const humanColor: PieceColor = this.mode === 'ai-white' ? 'w' : 'b';
      popOne();
      if (this.chess.turn() !== humanColor && this.chess.history().length > 0) {
        popOne();
      }
    } else {
      popOne();
    }

    this.syncEverything(false);
    this.requestQuickEval();
    this.showToast('Move undone');
  }

  private setTheme(themeId: ThemeId): void {
    this.theme = themeId;
    const bundle = getThemeBundle(themeId);
    this.scene.setTheme(themeId);
    this.audio.setMaterial(bundle.audioMaterial);
    this.elThemeSubtitle.textContent = bundle.subtitle;
    document.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.theme === themeId);
    });
    this.savePreferences();
  }

  private setCameraPreset(preset: CameraPreset): void {
    this.currentCameraPreset = preset;
    this.scene.setCameraPreset(preset);
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.cam === preset);
    });
    this.savePreferences();
  }

  private flipBoard(): void {
    this.isFlipped = !this.isFlipped;
    this.scene.setFlipped(this.isFlipped);
    this.updatePlayerCards();
  }

  private toggleSound(): void {
    const next = !this.audio.isEnabled();
    this.audio.setEnabled(next);
    this.elSoundOn.classList.toggle('hidden', !next);
    this.elSoundOff.classList.toggle('hidden', next);
    this.elBtnSound.setAttribute('aria-pressed', String(next));
    this.savePreferences();
    this.showToast(next ? 'Audio enabled' : 'Audio muted');
  }

  private showToast(msg: string, durationMs = 2400): void {
    this.elToast.textContent = msg;
    this.elToast.classList.remove('hidden');
    if (this.toastTimer !== null) window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.elToast.classList.add('hidden');
    }, durationMs);
  }

  // ==================== STUDIO, ATMOSPHERE, TRAINING, MUSEUM & VARIANTS ====================

  private openStudioModal(tab: 'atmosphere' | 'training' | 'variants' = 'atmosphere'): void {
    this.elStudioModal.classList.remove('hidden');
    this.setStudioTab(tab);
  }

  private closeStudioModal(): void {
    this.elStudioModal.classList.add('hidden');
  }

  private setStudioTab(tab: 'atmosphere' | 'training' | 'variants'): void {
    document.querySelectorAll('.studio-tab').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.studioTab === tab);
    });
    document.getElementById('studio-tab-atmosphere')!.classList.toggle('hidden', tab !== 'atmosphere');
    document.getElementById('studio-tab-training')!.classList.toggle('hidden', tab !== 'training');
    document.getElementById('studio-tab-variants')!.classList.toggle('hidden', tab !== 'variants');
  }

  private toggleZenMode(force?: boolean): void {
    this.zenMode = typeof force === 'boolean' ? force : !this.zenMode;
    if (document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }
    document.body.classList.toggle('zen-mode', this.zenMode);
    this.elZenExitBar.classList.toggle('hidden', !this.zenMode);
    if (this.zenMode) this.closeStudioModal();
    this.syncDrawerInset(false);
    this.showToast(this.zenMode ? 'Zen mode enabled (Press Z or Esc to exit)' : 'Zen mode exited');
  }

  private captureSnapshot(): void {
    try {
      const dataUrl = this.scene.captureSnapshotDataUrl();
      const link = document.createElement('a');
      link.download = `grandmaster-atelier-${Date.now()}.png`;
      link.href = dataUrl;
      link.click();
      this.showToast('Studio photo snapshot saved (PNG)');
    } catch {
      this.showToast('Snapshot capture failed');
    }
  }

  private setAtmosphereMood(mood: AtmosphereMood): void {
    this.atmosphereMood = mood;
    this.scene.setAtmosphereMood(mood);
    document.querySelectorAll('.mood-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.mood === mood);
    });
    this.savePreferences();
    this.showToast(`Mood: ${mood === 'morning' ? 'Morning' : mood === 'golden' ? 'Golden Hour' : 'Candlelight'}`);
  }

  private setAmbience(mode: AmbienceMode): void {
    this.ambienceMode = mode;
    this.audio.setAmbience(mode);
    document.querySelectorAll('.ambience-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn as HTMLElement).dataset.ambience === mode);
    });
    this.savePreferences();
    const label =
      mode === 'off' ? 'Ambience off' : mode === 'rain' ? 'Rain on windowpanes' : mode === 'fireplace' ? 'Fireplace crackle' : 'Quiet study clock';
    this.showToast(label);
  }

  private speakMove(san: string): void {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(sanToSpeech(san));
      utter.rate = 1.02;
      utter.pitch = 1.0;
      utter.volume = 0.85;
      window.speechSynthesis.speak(utter);
    } catch {
      // Ignore speech synthesis failures
    }
  }

  private toggleVoiceInput(): void {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;
    if (!SpeechRec) {
      this.showToast('Voice input is not supported in this browser');
      return;
    }

    if (this.voiceListening && this.voiceRecognition) {
      this.voiceRecognition.stop();
      this.voiceListening = false;
      this.elBtnVoiceInput.classList.remove('listening');
      return;
    }

    const rec = new SpeechRec() as {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      start: () => void;
      stop: () => void;
      onresult: ((ev: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
      onerror: (() => void) | null;
      onend: (() => void) | null;
    };
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 3;

    rec.onresult = (ev) => {
      const transcripts: string[] = [];
      for (let i = 0; i < ev.results[0].length; i++) {
        transcripts.push(ev.results[0][i].transcript);
      }
      this.handleSpokenMove(transcripts);
    };
    rec.onerror = () => {
      this.showToast('Could not hear move — try again');
    };
    rec.onend = () => {
      this.voiceListening = false;
      this.elBtnVoiceInput.classList.remove('listening');
    };

    this.voiceRecognition = rec;
    this.voiceListening = true;
    this.elBtnVoiceInput.classList.add('listening');
    this.showToast('Listening… speak a move (e.g. "Knight F3" or "e4")');
    try {
      rec.start();
    } catch {
      this.voiceListening = false;
      this.elBtnVoiceInput.classList.remove('listening');
    }
  }

  private handleSpokenMove(transcripts: string[]): void {
    if (
      this.isChessTerminal() ||
      this.flaggedWinner ||
      this.kothWinner ||
      this.viewPly !== null ||
      this.isAiTurn() ||
      this.lichessMode === 'tv'
    ) {
      return;
    }
    const legal = this.chess.moves({ verbose: true });

    const normalize = (s: string) =>
      s
        .toLowerCase()
        .replace(/castle\s*queen\s*side|long\s*castle/g, 'o-o-o')
        .replace(/castle\s*king\s*side|short\s*castle|castles?/g, 'o-o')
        .replace(/\bknight\b|\bnight\b|\bhorse\b/g, 'n')
        .replace(/\bbishop\b/g, 'b')
        .replace(/\brook\b|\btower\b|\bcastle\b/g, 'r')
        .replace(/\bqueen\b/g, 'q')
        .replace(/\bking\b/g, 'k')
        .replace(/\bpawn\b/g, '')
        .replace(/\btakes\b|\bcaptures\b|\bto\b|\bmove\b/g, '')
        .replace(/\bfor\b|\bfour\b/g, '4')
        .replace(/\btoo\b|\btwo\b/g, '2')
        .replace(/\bone\b|\bwon\b/g, '1')
        .replace(/\bthree\b|\btree\b/g, '3')
        .replace(/\bfive\b/g, '5')
        .replace(/\bsix\b/g, '6')
        .replace(/\bseven\b/g, '7')
        .replace(/\beight\b|\bate\b/g, '8')
        .replace(/\s+/g, '')
        .replace(/[^a-h1-8noqrk-]/g, '');

    for (const raw of transcripts) {
      const clean = normalize(raw);
      const match = legal.find((m) => {
        const s = m.san.toLowerCase().replace(/[+#x=]/g, '');
        return s === clean || (m.from + m.to).toLowerCase() === clean;
      });
      if (match) {
        this.showToast(`Voice move: ${match.san}`);
        this.executeMove(match.from, match.to, match.promotion as PieceType | undefined);
        return;
      }
    }
    this.showToast(`Unrecognized move: "${transcripts[0]}"`);
  }

  private promptConfirmMove(from: string, to: string, promotion: PieceType | undefined, label: string): void {
    this.pendingConfirmMove = { from, to, promotion, label };
    this.elConfirmMoveText.textContent = `Confirm move: ${label} (${from} → ${to})?`;
    this.elConfirmMoveBar.classList.remove('hidden');
  }

  private clearPendingConfirmMove(): void {
    this.pendingConfirmMove = null;
    this.elConfirmMoveBar.classList.add('hidden');
  }

  private updateThreatOverlay(): void {
    if (!this.threatsEnabled || this.coordTrainerActive) {
      this.scene.setThreatSquares([], []);
      return;
    }

    const activeChess = this.getBoardChessForCurrentView();
    const board = activeChess.board();
    const files = 'abcdefgh';
    const hanging: string[] = [];

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const p = board[r][f];
        if (!p || p.type === 'k') continue;
        const sq = `${files[f]}${8 - r}` as Square;
        const enemy: PieceColor = p.color === 'w' ? 'b' : 'w';
        const isAttacked = activeChess.isAttacked(sq, enemy);
        if (!isAttacked) continue;
        const isDefended = activeChess.isAttacked(sq, p.color);
        if (!isDefended) hanging.push(sq);
      }
    }

    const hoverAttacks: string[] = [];
    if (this.hoveredSquare) {
      const sq = this.hoveredSquare as Square;
      const piece = activeChess.get(sq);
      if (piece) {
        try {
          const cloned = new Chess(activeChess.fen());
          // Generate pseudolegal-style attack targets by setting turn to hovered piece's color if needed
          const fenParts = cloned.fen().split(' ');
          fenParts[1] = piece.color;
          fenParts[3] = '-';
          const sightChess = new Chess(fenParts.join(' '));
          const moves = sightChess.moves({ square: sq, verbose: true });
          for (const m of moves) hoverAttacks.push(m.to);
        } catch {
          // Ignore edge cases (e.g., king in check on swapped turn)
        }
      }
    }

    this.scene.setThreatSquares(hanging, hoverAttacks);
  }

  private getBoardChessForCurrentView(): Chess {
    if (this.viewPly === null) return this.chess;
    const history = this.chess.history({ verbose: true });
    let replay: Chess;
    try {
      replay = new Chess(this.baseFen);
    } catch {
      replay = new Chess();
    }
    for (let i = 0; i < Math.min(this.viewPly, history.length); i++) {
      const m = history[i];
      replay.move({ from: m.from, to: m.to, promotion: m.promotion });
    }
    return replay;
  }

  private populateStudioLists(): void {
    const museumList = document.getElementById('museum-games-list')!;
    museumList.innerHTML = FAMOUS_GAMES.map(
      (g) => `<button class="studio-item-card" data-museum-id="${g.id}">
        <div class="studio-item-title">${g.title}</div>
        <div class="studio-item-meta">${g.players} · ${g.year}</div>
        <div class="studio-item-sub">${g.description}</div>
      </button>`
    ).join('');
    museumList.querySelectorAll('[data-museum-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.museumId!;
        const game = FAMOUS_GAMES.find((x) => x.id === id);
        if (game) this.loadFamousGame(game);
      });
    });

    const drillsList = document.getElementById('endgame-drills-list')!;
    drillsList.innerHTML = ENDGAME_DRILLS.map(
      (d) => `<button class="studio-item-card" data-drill-id="${d.id}">
        <div class="studio-item-title">${d.title}</div>
        <div class="studio-item-meta">${d.difficulty} · ${d.side === 'w' ? 'White to move' : 'Black to move'}</div>
        <div class="studio-item-sub">${d.description}</div>
      </button>`
    ).join('');
    drillsList.querySelectorAll('[data-drill-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = (btn as HTMLElement).dataset.drillId!;
        const drill = ENDGAME_DRILLS.find((x) => x.id === id);
        if (drill) this.loadEndgameDrill(drill);
      });
    });
  }

  private updateMuseumBar(): void {
    if (this.museumMode === 'none') {
      this.elMuseumBar.classList.add('hidden');
      return;
    }
    this.elMuseumBar.classList.remove('hidden');
    this.elMuseumBadge.textContent = this.museumMode === 'game' ? 'MUSEUM' : 'DRILL';
    this.elMuseumBarTitle.textContent = this.activeMuseumTitle;
    this.elBtnMuseumAutoplay.classList.toggle('hidden', this.museumMode !== 'game');
    this.elBtnMuseumPlayfrom.classList.toggle('hidden', this.museumMode !== 'game');
    this.elBtnMuseumAutoplay.textContent = this.museumAutoPlayTimer !== null ? 'Pause' : 'Auto-Play';
  }

  private loadFamousGame(game: FamousGame): void {
    this.stopMuseumAutoPlay();
    this.stopCoordTrainer();
    this.exitLichessMode(false);
    this.cancelPendingRequests();
    this.closeStudioModal();
    this.elGameOverModal.classList.add('hidden');

    const c = new Chess();
    const uciList: string[] = [];
    for (const san of game.moves) {
      const m = c.move(san);
      if (!m) {
        this.showToast(`Failed loading move ${san} in ${game.title}`);
        return;
      }
      uciList.push(m.from + m.to + (m.promotion ?? ''));
    }

    this.activeVariant = 'standard';
    this.activeOdds = 'none';
    this.updateVariantBadge();
    this.chess = c;
    this.baseFen = START_FEN;
    this.historyUci = uciList;
    this.currentReview = null;
    this.elReviewSummary.classList.add('hidden');
    this.kothWinner = null;
    this.flaggedWinner = null;
    this.museumMode = 'game';
    this.activeMuseumTitle = `${game.title} (${game.year})`;
    this.updateMuseumBar();

    this.setViewPly(0);
    this.updateUI();
    this.showToast(`Loaded ${game.title} — click Auto-Play or press → to step through`);
  }

  private toggleMuseumAutoPlay(): void {
    if (this.museumAutoPlayTimer !== null) {
      this.stopMuseumAutoPlay();
      return;
    }
    const total = this.chess.history().length;
    if (total === 0) return;
    if (this.viewPly === null) {
      this.setViewPly(0);
    }
    this.museumAutoPlayTimer = window.setInterval(() => {
      const len = this.chess.history().length;
      const cur = this.viewPly ?? len;
      if (cur >= len) {
        this.stopMuseumAutoPlay();
        this.showToast('Reached end of game');
        return;
      }
      const next = cur + 1;
      const history = this.chess.history({ verbose: true });
      const move = history[next - 1];
      this.viewPly = next >= len ? null : next;
      const replay = this.getBoardChessForCurrentView();
      const captured = this.computeCapturedForChess(replay);
      if (move) {
        let capturedSquare: string | undefined;
        if (move.captured) {
          if (move.flags.includes('e')) {
            const capRank =
              move.color === 'w' ? parseInt(move.to[1], 10) - 1 : parseInt(move.to[1], 10) + 1;
            capturedSquare = `${move.to[0]}${capRank}`;
          } else {
            capturedSquare = move.to;
          }
        }
        this.scene.syncPosition(replay.board(), captured.white, captured.black, {
          animateMove: {
            from: move.from,
            to: move.to,
            piece: move.piece,
            color: move.color,
            captured: move.captured as PieceType | undefined,
            capturedSquare,
            isCastle: move.flags.includes('k') ? 'k' : move.flags.includes('q') ? 'q' : undefined,
            promotion: move.promotion as PieceType | undefined,
          },
        });
        if (move.captured) this.audio.playCapture(move.piece);
        else this.audio.playPlace(move.piece, 0.9);
        this.scene.setLastMove(move.from, move.to);
        this.scene.setCheckSquare(replay.inCheck() ? this.findKingSquare(replay.turn(), replay) : null);
        if (this.voiceAnnounceEnabled) this.speakMove(move.san);
      }
      this.updateMovesList();
      this.updateThreatOverlay();
    }, 1250);
    this.updateMuseumBar();
  }

  private stopMuseumAutoPlay(): void {
    if (this.museumAutoPlayTimer !== null) {
      window.clearInterval(this.museumAutoPlayTimer);
      this.museumAutoPlayTimer = null;
    }
    this.updateMuseumBar();
  }

  private playFromMuseumPosition(): void {
    this.stopMuseumAutoPlay();
    const curChess = this.getBoardChessForCurrentView();
    const fen = curChess.fen();
    this.museumMode = 'none';
    this.updateMuseumBar();
    this.mode = curChess.turn() === 'w' ? 'ai-white' : 'ai-black';
    (document.getElementById('select-mode') as HTMLSelectElement).value = this.mode;
    this.newGame(fen);
    this.showToast('Playing from this historic position vs Engine');
  }

  private loadEndgameDrill(drill: EndgameDrill): void {
    this.stopMuseumAutoPlay();
    this.stopCoordTrainer();
    this.exitLichessMode(false);
    this.closeStudioModal();
    this.activeVariant = 'standard';
    this.activeOdds = 'none';
    this.mode = drill.side === 'w' ? 'ai-white' : 'ai-black';
    (document.getElementById('select-mode') as HTMLSelectElement).value = this.mode;
    this.newGame(drill.fen);
    this.museumMode = 'drill';
    this.activeMuseumTitle = `${drill.title} — ${drill.goal}`;
    this.updateMuseumBar();
    this.showToast(`Drill: ${drill.title} (${drill.goal})`);
  }

  private importPgnOrFen(): void {
    const raw = this.elInputPgnFen.value.trim();
    if (!raw) {
      this.showToast('Paste a FEN or PGN first');
      return;
    }
    // Try FEN first if it looks like 8 slash-separated ranks
    if (/^[pnbrqkPNBRQK1-8/]+(\s+[wb])/.test(raw)) {
      try {
        const test = new Chess(raw);
        if (this.activeVariant === 'chess960') {
          this.activeVariant = 'standard';
        }
        this.activeOdds = 'none';
        this.closeStudioModal();
        this.newGame(test.fen());
        this.showToast('FEN position loaded');
        return;
      } catch {
        this.showToast('Invalid FEN string');
        return;
      }
    }

    // Try PGN
    try {
      const test = new Chess();
      test.loadPgn(raw);
      if (test.history().length === 0) {
        this.showToast('No valid moves found in PGN');
        return;
      }
      this.stopMuseumAutoPlay();
      this.exitLichessMode(false);
      this.cancelPendingRequests();
      this.closeStudioModal();
      this.activeVariant = 'standard';
      this.activeOdds = 'none';
      this.updateVariantBadge();
      this.chess = test;
      this.currentReview = null;
      this.elReviewSummary.classList.add('hidden');
      const verboseHist = test.history({ verbose: true });
      const headerFen = test.getHeaders()['FEN'];
      this.baseFen = verboseHist[0]?.before
        ? normalizeFen(verboseHist[0].before)
        : headerFen
          ? normalizeFen(headerFen)
          : START_FEN;
      this.historyUci = verboseHist.map((m) => m.from + m.to + (m.promotion ?? ''));
      this.viewPly = null;
      this.kothWinner = null;
      this.flaggedWinner = null;
      this.museumMode = 'game';
      this.activeMuseumTitle = 'Imported PGN Game';
      this.updateMuseumBar();
      this.syncEverything(false);
      this.showToast(`Loaded PGN (${test.history().length} plies)`);
    } catch {
      this.showToast('Could not parse PGN or FEN');
    }
  }

  private startCoordTrainer(): void {
    this.stopMuseumAutoPlay();
    this.closeStudioModal();
    this.coordTrainerActive = true;
    this.coordTrainerScore = 0;
    this.coordTrainerTime = 30;
    const coordsChk = document.getElementById('toggle-coords') as HTMLInputElement;
    this.coordRestoreVisible = coordsChk.checked;
    this.scene.setCoordinatesVisible(false);
    this.elCoordHud.classList.remove('hidden');
    this.elCoordScore.textContent = '0';
    this.elCoordTimer.textContent = '30s';
    this.pickNextCoordTarget();

    if (this.coordTrainerTimer !== null) window.clearInterval(this.coordTrainerTimer);
    this.coordTrainerTimer = window.setInterval(() => {
      this.coordTrainerTime--;
      this.elCoordTimer.textContent = `${Math.max(0, this.coordTrainerTime)}s`;
      if (this.coordTrainerTime <= 0) {
        const finalScore = this.coordTrainerScore;
        if (finalScore > this.coordTrainerBest) {
          this.coordTrainerBest = finalScore;
          this.elCoordBestScore.textContent = String(finalScore);
          this.savePreferences();
        }
        this.stopCoordTrainer();
        this.audio.playPromote();
        this.showToast(`Time's up! Score: ${finalScore} (Best: ${this.coordTrainerBest})`);
      }
    }, 1000);
  }

  private stopCoordTrainer(): void {
    if (!this.coordTrainerActive) return;
    this.coordTrainerActive = false;
    if (this.coordTrainerTimer !== null) {
      window.clearInterval(this.coordTrainerTimer);
      this.coordTrainerTimer = null;
    }
    this.elCoordHud.classList.add('hidden');
    this.scene.setCoordinatesVisible(this.coordRestoreVisible);
  }

  private pickNextCoordTarget(): void {
    const files = 'abcdefgh';
    let next = this.coordTrainerTarget;
    while (next === this.coordTrainerTarget) {
      next = `${files[Math.floor(Math.random() * 8)]}${1 + Math.floor(Math.random() * 8)}`;
    }
    this.coordTrainerTarget = next;
    this.elCoordTarget.textContent = next.toUpperCase();
  }

  private handleCoordTrainerClick(sq: string): void {
    const ok = sq === this.coordTrainerTarget;
    this.scene.flashSquare(sq, ok);
    if (ok) {
      this.coordTrainerScore++;
      this.elCoordScore.textContent = String(this.coordTrainerScore);
      this.audio.playPromote();
      this.pickNextCoordTarget();
    } else {
      this.audio.playCheck();
      this.showToast(`That was ${sq.toUpperCase()} — find ${this.coordTrainerTarget.toUpperCase()}`);
    }
  }

  private updateVariantBadge(): void {
    const label =
      this.activeVariant === 'chess960'
        ? 'Chess960'
        : this.activeVariant === 'koth'
          ? 'King of the Hill'
          : this.activeOdds !== 'none'
            ? `Odds (${this.activeOdds})`
            : 'Standard';
    this.elActiveVariantBadge.textContent = label;
    document.getElementById('btn-var-standard')?.classList.toggle(
      'active',
      this.activeVariant === 'standard' && this.activeOdds === 'none'
    );
    document.getElementById('btn-var-chess960')?.classList.toggle('active', this.activeVariant === 'chess960');
    document.getElementById('btn-var-koth')?.classList.toggle('active', this.activeVariant === 'koth');
    const oddsSel = document.getElementById('select-odds') as HTMLSelectElement | null;
    if (oddsSel) oddsSel.value = this.activeOdds;
    this.scene.setHillHighlight(this.activeVariant === 'koth');
  }

  // ==================== LICHESS INTEGRATION ====================

  private updateLichessDotAndBar(): void {
    this.elLichessDot.className = 'lichess-dot';
    if (this.lichessMode !== 'none') this.elLichessDot.classList.add('live');
    else if (this.lichessAccount) this.elLichessDot.classList.add('connected');

    if (this.lichessMode === 'none') {
      this.elLichessLiveBar.classList.add('hidden');
      return;
    }

    this.elLichessLiveBar.classList.remove('hidden');
    const gameLive = this.lichessMode === 'game' && this.isLichessGameActive();
    this.elBtnLichessDraw.classList.toggle('hidden', !gameLive || this.lichessAppliedMoves.length < 2);
    this.elBtnLichessResign.classList.toggle('hidden', !gameLive);
    this.elBtnLichessTakeback.classList.toggle('hidden', !gameLive || this.lichessAppliedMoves.length === 0);
    this.elBtnLichessRematch.classList.toggle('hidden', this.lichessMode !== 'game' || this.isLichessGameActive());
    this.elBtnLichessChatToggle.classList.toggle('hidden', this.lichessMode !== 'game');
    this.elBtnLichessRetry.classList.toggle('hidden', this.lichessMode !== 'puzzle');
    this.elBtnLichessNextPuzzle.classList.toggle('hidden', this.lichessMode !== 'puzzle');
    if (this.lichessMode !== 'game') {
      this.elLichessChatBox.classList.add('hidden');
    }

    if (this.lichessMode === 'game') {
      const reconnecting =
        this.lichessGameReconnectTimer !== null && this.isLichessGameActive();
      this.elLichessLiveBadge.textContent = reconnecting
        ? 'LICHESS · RECONNECTING…'
        : this.isLichessGameActive()
          ? 'LICHESS LIVE'
          : `LICHESS · ${this.lichessGameStatus.toUpperCase()}`;
      this.elLichessGameLink.href = this.lichessGameId
        ? `https://lichess.org/${this.lichessGameId}`
        : 'https://lichess.org';
      this.elBtnLichessResign.textContent = this.lichessAppliedMoves.length < 2 ? 'Abort' : 'Resign';
    } else if (this.lichessMode === 'tv') {
      this.elLichessLiveBadge.textContent = 'LICHESS TV · LIVE';
      this.elLichessGameLink.href = this.tvGameId
        ? `https://lichess.org/${this.tvGameId}`
        : 'https://lichess.org/tv';
    } else if (this.lichessMode === 'puzzle') {
      const r = this.puzzleData?.puzzle.rating ?? '';
      this.elLichessLiveBadge.textContent = `DAILY PUZZLE${r ? ` · ${r}` : ''}`;
      this.elLichessGameLink.href = this.puzzleData
        ? `https://lichess.org/training/${this.puzzleData.puzzle.id}`
        : 'https://lichess.org/training/daily';
    }
  }

  private openLichessModal(): void {
    this.elLichessModal.classList.remove('hidden');
    if (this.lichessAccount) {
      this.refreshOngoingGames();
    }
  }

  private closeLichessModal(): void {
    this.elLichessModal.classList.add('hidden');
  }

  private clearSavedActiveLichessGame(): void {
    try {
      window.localStorage.removeItem(LICHESS_ACTIVE_GAME_STORAGE_KEY);
      window.sessionStorage.removeItem(LICHESS_ACTIVE_GAME_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  }

  private getSavedActiveLichessGame(): string | null {
    try {
      return (
        window.localStorage.getItem(LICHESS_ACTIVE_GAME_STORAGE_KEY) ||
        window.sessionStorage.getItem(LICHESS_ACTIVE_GAME_STORAGE_KEY)
      );
    } catch {
      return null;
    }
  }

  private saveActiveLichessGame(gameId: string): void {
    try {
      window.localStorage.setItem(LICHESS_ACTIVE_GAME_STORAGE_KEY, gameId);
      window.sessionStorage.setItem(LICHESS_ACTIVE_GAME_STORAGE_KEY, gameId);
    } catch {
      // Ignore storage errors
    }
  }

  private wakeLichessConnections(): void {
    if (!this.lichessAccount && this.lichess.getToken()) {
      this.restoreLichessSession(0);
      return;
    }
    if (this.lichessAccount && this.lichessEventReconnectTimer !== null) {
      this.startLichessEventStream();
    }
    if (
      this.lichessMode === 'game' &&
      this.lichessGameId &&
      this.isLichessGameActive()
    ) {
      const stale = this.lichessLastChunkAt > 0 && Date.now() - this.lichessLastChunkAt > 12000;
      if (this.lichessGameReconnectTimer !== null || stale) {
        this.joinLichessGame(this.lichessGameId, true);
      }
    } else if (this.lichessMode === 'tv' && this.tvReconnectTimer !== null) {
      this.startLichessTv(true);
    }
  }

  private checkLichessStreamHealth(): void {
    if (!this.lichessAccount && this.lichess.getToken() && this.lichessRestoreTimer === null) {
      this.restoreLichessSession(1);
    }
    if (
      this.lichessMode === 'game' &&
      this.lichessGameId &&
      this.isLichessGameActive() &&
      this.lichessGameReconnectTimer === null &&
      this.lichessLastChunkAt > 0 &&
      Date.now() - this.lichessLastChunkAt > 20000
    ) {
      this.joinLichessGame(this.lichessGameId, true);
    }
  }

  private async restoreLichessSession(attempt = 0): Promise<void> {
    if (this.lichessRestoreTimer !== null) {
      window.clearTimeout(this.lichessRestoreTimer);
      this.lichessRestoreTimer = null;
    }
    if (!this.lichess.getToken()) return;
    try {
      const acc = await this.lichess.getAccount();
      this.setLichessAccount(acc);
    } catch (err) {
      if (err instanceof LichessApiError && err.status === 401) {
        this.lichess.setToken(null);
        this.setLichessAccount(null);
        this.showToast('Lichess token expired or invalid — please reconnect');
        return;
      }
      if (attempt === 0) {
        this.showToast('Lichess unreachable — retrying…');
      }
      const isRateLimited = err instanceof LichessApiError && err.status === 429;
      const delay = isRateLimited
        ? 12000
        : Math.min(15000, 2500 * 2 ** Math.min(3, attempt));
      this.lichessRestoreTimer = window.setTimeout(() => {
        this.lichessRestoreTimer = null;
        this.restoreLichessSession(attempt + 1);
      }, delay);
    }
  }

  private setLichessAccount(acc: LichessAccount | null): void {
    this.lichessAccount = acc;
    this.elLichessAuthDisconn.classList.toggle('hidden', Boolean(acc));
    this.elLichessAuthConn.classList.toggle('hidden', !acc);
    this.elLichessAuthError.classList.add('hidden');

    if (acc) {
      this.elLichessUsername.textContent = acc.username;
      const r = acc.perfs?.rapid?.rating ?? acc.perfs?.blitz?.rating ?? acc.perfs?.classical?.rating;
      this.elLichessRating.textContent = r ? `(${r})` : '';
      this.startLichessEventStream();
      this.refreshOngoingGames(true);
    } else {
      if (this.lichessRestoreTimer !== null) {
        window.clearTimeout(this.lichessRestoreTimer);
        this.lichessRestoreTimer = null;
      }
      if (this.lichessEventReconnectTimer !== null) {
        window.clearTimeout(this.lichessEventReconnectTimer);
        this.lichessEventReconnectTimer = null;
      }
      this.clearSavedActiveLichessGame();
      this.lichessEventAbort?.abort();
      this.lichessEventAbort = null;
      this.lichessSeekAbort?.abort();
      this.lichessSeekAbort = null;
      this.elBtnLichessSeek.textContent = 'Seek Rapid Match';
    }
    this.updateLichessDotAndBar();
    this.scheduleExplorerFetch();
  }

  private startLichessEventStream(): void {
    if (this.lichessEventReconnectTimer !== null) {
      window.clearTimeout(this.lichessEventReconnectTimer);
      this.lichessEventReconnectTimer = null;
    }
    this.lichessEventAbort?.abort();
    const ac = new AbortController();
    this.lichessEventAbort = ac;

    const scheduleReconnect = (err?: Error) => {
      if (ac.signal.aborted || !this.lichessAccount) return;
      if (err instanceof LichessApiError && err.status === 401) {
        this.lichess.setToken(null);
        this.setLichessAccount(null);
        this.showToast('Lichess token expired or invalid — please reconnect');
        return;
      }
      this.lichessEventRetries++;
      const isRateLimited = err instanceof LichessApiError && err.status === 429;
      const delay = isRateLimited
        ? 10000
        : !err && this.lichessEventRetries === 1
          ? 800
          : Math.min(20000, 1500 * 2 ** Math.min(4, this.lichessEventRetries - 1));
      this.lichessEventReconnectTimer = window.setTimeout(() => {
        this.lichessEventReconnectTimer = null;
        if (this.lichessAccount) this.startLichessEventStream();
      }, delay);
    };

    this.lichess.streamEvents(
      (ev) => {
        this.lichessEventRetries = 0;
        if (ev.type === 'gameStart') {
          const g = (
            ev as {
              game?: {
                id?: string;
                gameId?: string;
                fullId?: string;
                color?: 'white' | 'black';
                fen?: string;
              };
            }
          ).game;
          const gid = extractLichessGameId(g);
          if (gid) {
            if (gid !== this.lichessGameId) {
              this.lichessSeekAbort?.abort();
              this.lichessSeekAbort = null;
              this.elBtnLichessSeek.textContent = 'Seek Rapid Match';
              this.closeLichessModal();
              this.joinLichessGame(gid, false, { color: g?.color, fen: g?.fen });
            } else if (this.lichessGameReconnectTimer !== null || !this.lichessStreamReady) {
              this.joinLichessGame(gid, true, { color: g?.color, fen: g?.fen });
            }
          }
        } else if (ev.type === 'gameFinish') {
          const g = (
            ev as {
              game?: {
                id?: string;
                gameId?: string;
                fullId?: string;
                status?: { name?: string };
                winner?: 'white' | 'black';
              };
            }
          ).game;
          const gid = extractLichessGameId(g);
          if (
            this.lichessMode === 'game' &&
            gid &&
            gid === this.lichessGameId &&
            !this.lichessGameOverShown
          ) {
            if (g?.status?.name) this.lichessGameStatus = g.status.name;
            else if (this.isLichessGameActive()) {
              this.lichessGameStatus = 'finished';
            }
            if (g?.winner === 'white') this.lichessWinner = 'w';
            else if (g?.winner === 'black') this.lichessWinner = 'b';
            this.clearSavedActiveLichessGame();
            this.clearPremove();
            this.updateUI();
            this.triggerLichessGameOver(false);
          }
          this.refreshOngoingGames();
        } else if (ev.type === 'challenge') {
          const ch = (
            ev as {
              challenge: {
                id: string;
                challenger?: { name: string; rating?: number };
                timeControl?: { show?: string };
                rated?: boolean;
              };
            }
          ).challenge;
          if (ch?.id) {
            this.pendingChallenge = {
              id: ch.id,
              challenger: `${ch.challenger?.name ?? 'Opponent'}${ch.challenger?.rating ? ` (${ch.challenger.rating})` : ''}`,
              meta: `${ch.timeControl?.show ?? 'Standard'} · ${ch.rated ? 'Rated' : 'Casual'}`,
            };
            this.elChallengeTitle.textContent = `Challenge from ${this.pendingChallenge.challenger}`;
            this.elChallengeMeta.textContent = this.pendingChallenge.meta;
            this.elChallengeCard.classList.remove('hidden');
            this.showToast(`Incoming challenge from ${ch.challenger?.name ?? 'opponent'}`);
          }
        }
      },
      ac.signal,
      (err) => scheduleReconnect(err),
      () => scheduleReconnect()
    );
  }

  private async refreshOngoingGames(autoRejoin = false): Promise<void> {
    if (!this.lichessAccount) return;
    try {
      const games = await this.lichess.getOngoingGames();
      this.renderOngoingGames(games);
      if (autoRejoin && this.lichessMode === 'none') {
        const savedId = this.getSavedActiveLichessGame();
        const savedGame = savedId ? games.find((g) => extractLichessGameId(g) === savedId) : undefined;
        if (savedId && savedGame) {
          this.closeLichessModal();
          this.joinLichessGame(savedId, true, { color: savedGame.color, fen: savedGame.fen });
          this.showToast('Reconnected to live Lichess game');
          return;
        }
        if (savedId && !savedGame) {
          this.clearSavedActiveLichessGame();
        }
        if (games.length === 1) {
          const g0 = games[0];
          const gid = extractLichessGameId(g0);
          if (gid) {
            this.closeLichessModal();
            this.joinLichessGame(gid, false, { color: g0.color, fen: g0.fen });
          }
        }
      }
    } catch {
      this.elLichessOngoingList.innerHTML = '<div class="moves-empty">Could not load active games.</div>';
    }
  }

  private renderOngoingGames(games: LichessOngoingGame[]): void {
    if (games.length === 0) {
      this.elLichessOngoingList.innerHTML = '<div class="moves-empty">No active games right now.</div>';
      return;
    }
    this.elLichessOngoingList.innerHTML = games
      .map((g) => {
        const gid = extractLichessGameId(g) ?? g.gameId;
        const opp = g.opponent.ai
          ? `Stockfish Lv ${g.opponent.ai}`
          : `${g.opponent.username}${g.opponent.rating ? ` (${g.opponent.rating})` : ''}`;
        const turnText = g.isMyTurn ? 'Your turn' : 'Waiting';
        return `<div class="ongoing-game-row">
          <div class="meta">
            <span class="opp">vs ${opp}</span>
            <span class="sub">${g.perf} · ${g.color} · ${turnText}</span>
          </div>
          <button class="text-btn" data-join-game="${gid}" data-join-color="${g.color}">Play</button>
        </div>`;
      })
      .join('');
    this.elLichessOngoingList.querySelectorAll('[data-join-game]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const el = btn as HTMLElement;
        const id = el.dataset.joinGame;
        const color = el.dataset.joinColor as 'white' | 'black' | undefined;
        const matched = games.find((g) => (extractLichessGameId(g) ?? g.gameId) === id);
        if (id) {
          this.closeLichessModal();
          this.joinLichessGame(id, false, { color, fen: matched?.fen });
        }
      });
    });
  }

  private stopLichessStreams(): void {
    if (this.lichessHandshakeTimer !== null) {
      window.clearTimeout(this.lichessHandshakeTimer);
      this.lichessHandshakeTimer = null;
    }
    if (this.lichessGameReconnectTimer !== null) {
      window.clearTimeout(this.lichessGameReconnectTimer);
      this.lichessGameReconnectTimer = null;
    }
    if (this.tvReconnectTimer !== null) {
      window.clearTimeout(this.tvReconnectTimer);
      this.tvReconnectTimer = null;
    }
    this.lichessGameAbort?.abort();
    this.lichessGameAbort = null;
    this.tvAbort?.abort();
    this.tvAbort = null;
  }

  private exitLichessMode(resetBoard = true): void {
    this.stopLichessStreams();
    this.lichessSeekAbort?.abort();
    this.lichessSeekAbort = null;
    this.elBtnLichessSeek.textContent = 'Seek Rapid Match';
    this.clearSavedActiveLichessGame();
    this.clearPremove();
    this.viewPly = null;
    this.scene.clearUserAnnotations();
    this.lichessMode = 'none';
    this.lichessGameId = null;
    this.lichessColorHint = null;
    this.lichessStreamReady = false;
    this.lichessInitialFen = START_FEN;
    this.lichessLastChunkAt = 0;
    this.lichessWinner = null;
    this.lichessGameOverShown = false;
    this.lichessAppliedMoves = [];
    this.tvGameId = null;
    this.puzzleData = null;
    this.puzzleStep = 0;
    this.puzzleSolved = false;
    this.puzzleBusy = false;
    const timeSel = document.getElementById('select-time') as HTMLSelectElement | null;
    if (timeSel) {
      const val = parseInt(timeSel.value, 10);
      if (!Number.isNaN(val)) {
        this.timeControlSec = val;
        this.timeIncrementSec = val === 900 ? 10 : 0;
      }
    }
    if (resetBoard) {
      this.newGame();
    } else {
      this.updateLichessDotAndBar();
    this.scheduleExplorerFetch();
    }
  }

  private parseSelectedLichessTime(): { limitMin: number; limitSec: number; incrementSec: number } {
    const val = (document.getElementById('sel-lichess-time') as HTMLSelectElement).value;
    const [m, inc] = val.split('+').map((n) => parseInt(n, 10));
    return { limitMin: m || 10, limitSec: (m || 10) * 60, incrementSec: inc || 0 };
  }

  private async connectLichessToken(): Promise<void> {
    const raw = this.elInputLichessToken.value.trim();
    if (!raw) {
      this.elLichessAuthError.textContent = 'Please paste your Lichess Personal API token.';
      this.elLichessAuthError.classList.remove('hidden');
      return;
    }
    this.elLichessAuthError.classList.add('hidden');
    try {
      const acc = await this.lichess.getAccount(raw);
      this.lichess.setToken(raw, true);
      this.elInputLichessToken.value = '';
      this.setLichessAccount(acc);
      this.showToast(`Connected as ${acc.username}`);
    } catch (err) {
      this.elLichessAuthError.textContent = err instanceof Error ? err.message : 'Invalid Lichess token';
      this.elLichessAuthError.classList.remove('hidden');
    }
  }

  private joinLichessGame(
    gameId: string,
    isReconnect = false,
    hint?: { color?: 'white' | 'black'; fen?: string }
  ): void {
    const cleanId = extractLichessGameId({ gameId }) ?? gameId;
    this.stopMuseumAutoPlay();
    this.stopCoordTrainer();
    this.clearPendingConfirmMove();
    this.cancelPendingRequests();
    this.stopLichessStreams();
    this.lichessSeekAbort?.abort();
    this.lichessSeekAbort = null;
    this.elBtnLichessSeek.textContent = 'Seek Rapid Match';

    if (hint?.color === 'white' || hint?.color === 'black') {
      this.lichessColorHint = hint.color === 'black' ? 'b' : 'w';
      if (!this.lichessStreamReady || !isReconnect) {
        this.lichessMyColor = this.lichessColorHint;
      }
    } else if (!isReconnect) {
      this.lichessColorHint = null;
    }

    if (!isReconnect) {
      this.elGameOverModal.classList.add('hidden');
      this.elPromoModal.classList.add('hidden');
      this.currentReview = null;
      this.elReviewSummary.classList.add('hidden');
      this.museumMode = 'none';
      this.updateMuseumBar();
      this.activeVariant = 'standard';
      this.activeOdds = 'none';
      this.updateVariantBadge();
      this.clearPremove();
      this.viewPly = null;
      this.selectSquare(null);
      this.scene.clearUserAnnotations();
    }
    this.flaggedWinner = null;
    this.kothWinner = null;
    this.pendingPromotion = null;
    this.lichessMode = 'game';
    this.lichessGameId = cleanId;
    if (!isReconnect) {
      this.lichessGameStatus = 'created';
      this.lichessStreamReady = false;
      const startFen = normalizeFen(hint?.fen ?? START_FEN);
      this.lichessInitialFen = START_FEN;
      this.baseFen = startFen;
      try {
        this.chess = new Chess(startFen);
      } catch {
        this.chess = new Chess();
        this.baseFen = START_FEN;
      }
      this.lichessAppliedMoves = [];
      this.historyUci = [];
      this.lichessGameRetries = 0;
      this.lichessWinner = null;
      this.lichessGameOverShown = false;
      if (this.lichessColorHint) {
        this.lichessMyColor = this.lichessColorHint;
        this.isFlipped = this.lichessMyColor === 'b';
        this.scene.setFlipped(this.isFlipped);
      }
      this.syncEverything(false);
    }
    this.lichessLastChunkAt = Date.now();
    this.timeControlSec = 600; // ensures clock display shows real Lichess times
    this.saveActiveLichessGame(cleanId);
    this.updateLichessDotAndBar();

    const ac = new AbortController();
    this.lichessGameAbort = ac;
    if (!isReconnect) {
      this.showToast('Connecting to Lichess game…');
    }

    // Safety handshake watchdog: if gameFull hasn't arrived within 4s, re-establish stream
    this.lichessHandshakeTimer = window.setTimeout(() => {
      this.lichessHandshakeTimer = null;
      if (
        !ac.signal.aborted &&
        this.lichessMode === 'game' &&
        this.lichessGameId === cleanId &&
        !this.lichessStreamReady
      ) {
        this.joinLichessGame(cleanId, true);
      }
    }, 4000);

    const scheduleGameReconnect = (err?: Error) => {
      if (
        ac.signal.aborted ||
        this.lichessMode !== 'game' ||
        this.lichessGameId !== cleanId ||
        !this.isLichessGameActive()
      ) {
        return;
      }
      if (err instanceof LichessApiError) {
        if (err.status === 401) {
          this.showToast('Lichess token expired or invalid — please reconnect', 4500);
          return;
        }
        if (err.status === 400 || err.status === 403 || err.status === 404) {
          this.showToast(`Lichess Board API: ${err.message}`, 5200);
          this.exitLichessMode(false);
          this.updateUI();
          return;
        }
      }
      this.lichessGameRetries++;
      const isRateLimited = err instanceof LichessApiError && err.status === 429;
      const delay = isRateLimited
        ? 8000
        : !err && this.lichessGameRetries === 1
          ? 600
          : Math.min(10000, 1200 * 2 ** Math.min(3, this.lichessGameRetries - 1));
      if (this.lichessGameRetries === 2) {
        this.showToast('Reconnecting to Lichess game…');
      }
      this.lichessGameReconnectTimer = window.setTimeout(() => {
        this.lichessGameReconnectTimer = null;
        if (
          this.lichessMode === 'game' &&
          this.lichessGameId === cleanId &&
          this.isLichessGameActive()
        ) {
          this.joinLichessGame(cleanId, true);
        }
      }, delay);
      this.updateLichessDotAndBar();
    };

    this.lichess.streamGame(
      cleanId,
      (ev) => {
        if (this.lichessHandshakeTimer !== null) {
          window.clearTimeout(this.lichessHandshakeTimer);
          this.lichessHandshakeTimer = null;
        }
        this.lichessLastChunkAt = Date.now();
        this.lichessGameRetries = 0;
        this.lichessStreamReady = true;
        if (ev.type === 'gameFull') {
          const full = ev as LichessGameFull;
          this.lichessInitialFen = normalizeFen(full.initialFen);
          this.lichessWhiteName = formatLichessPlayer(full.white);
          this.lichessBlackName = formatLichessPlayer(full.black);
          this.lichessMyColor = resolveLichessMyColor(
            full,
            this.lichessAccount,
            this.lichessColorHint
          );
          const isBlack = this.lichessMyColor === 'b';
          const oppPlayer = isBlack ? full.white : full.black;
          this.lastLichessAiLevel = oppPlayer.aiLevel ?? null;
          this.lastLichessOppName = oppPlayer.name ?? oppPlayer.username ?? oppPlayer.id ?? '';
          if (!isReconnect || this.lichessAppliedMoves.length === 0) {
            this.isFlipped = isBlack;
            this.scene.setFlipped(isBlack);
          }
          if (!isReconnect) {
            this.elLichessChatLog.innerHTML = '';
          }
          this.applyLichessGameState(
            this.lichessInitialFen,
            full.state,
            isReconnect && this.lichessAppliedMoves.length > 0
          );
        } else if (ev.type === 'chatLine') {
          const line = ev as LichessChatLine;
          const row = document.createElement('div');
          row.innerHTML = `<strong>${line.username}:</strong> ${String(line.text ?? '').replace(/</g, '&lt;')}`;
          this.elLichessChatLog.appendChild(row);
          this.elLichessChatLog.scrollTop = this.elLichessChatLog.scrollHeight;
        } else if (ev.type === 'opponentGone') {
          if (ev.gone) {
            this.showToast('Opponent temporarily disconnected on Lichess…', 3200);
          }
        } else if (
          ev.type === 'gameState' ||
          ('moves' in ev && typeof (ev as LichessGameState).status === 'string')
        ) {
          // CRITICAL: Always pass this.lichessInitialFen (not mid-game this.chess.fen()!)
          this.applyLichessGameState(this.lichessInitialFen, ev as LichessGameState, true);
        }
      },
      ac.signal,
      (err) => scheduleGameReconnect(err),
      () => scheduleGameReconnect(),
      () => {
        this.lichessLastChunkAt = Date.now();
      }
    );
  }

  private triggerLichessGameOver(skipAudio = false): void {
    if (this.lichessGameOverShown) return;
    this.lichessGameOverShown = true;

    const res = formatLichessResult(this.lichessGameStatus, this.lichessWinner, this.lichessMyColor);
    if (!skipAudio) {
      this.audio.playGameOver(res.isDraw);
    }
    if (this.cinematicEnabled && this.lichessWinner) {
      const targetKing =
        this.findKingSquare(this.lichessWinner) ?? this.findKingSquare(this.chess.turn());
      if (targetKing) {
        this.scene.triggerCinematicPulse(targetKing, 0xf7cf68);
      }
    }
    this.showToast(`${res.title} — ${res.subtitle}`);
    window.setTimeout(() => {
      if (this.lichessMode === 'game' && this.lichessGameOverShown) {
        this.showGameOverModal();
      }
    }, 450);
  }

  private async triggerLichessRematch(): Promise<void> {
    const { limitSec, incrementSec } = this.parseSelectedLichessTime();
    try {
      if (this.lastLichessAiLevel) {
        const res = await this.lichess.challengeAi({
          level: this.lastLichessAiLevel,
          limitSec,
          incrementSec,
          color: 'random',
        });
        if (res.id) this.joinLichessGame(res.id);
      } else if (this.lastLichessOppName) {
        await this.lichess.challengeUser(this.lastLichessOppName, {
          limitSec,
          incrementSec,
          rated: false,
          color: 'random',
        });
        this.showToast(`Rematch sent to ${this.lastLichessOppName}!`);
      } else {
        this.showToast('No opponent to rematch — start a new seek in Lichess Hub');
      }
    } catch (err) {
      this.showToast(`Rematch failed: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  private applyLichessGameState(initialFen: string, state: LichessGameState, incremental = false): void {
    if (!state || typeof state.status !== 'string') return;
    const incomingMoves = state.moves ? state.moves.trim().split(/\s+/).filter(Boolean) : [];
    if (typeof state.wtime === 'number' && Number.isFinite(state.wtime)) {
      this.clockWhite = Math.max(0, state.wtime / 1000);
    }
    if (typeof state.btime === 'number' && Number.isFinite(state.btime)) {
      this.clockBlack = Math.max(0, state.btime / 1000);
    }
    this.lichessGameStatus = state.status;
    if (state.winner === 'white') this.lichessWinner = 'w';
    else if (state.winner === 'black') this.lichessWinner = 'b';
    else this.lichessWinner = null;

    let playedEndAudioOnMove = false;
    let handledIncrementally = false;

    if (
      incremental &&
      incomingMoves.length === this.lichessAppliedMoves.length + 1 &&
      incomingMoves.slice(0, -1).every((m, idx) => m === this.lichessAppliedMoves[idx])
    ) {
      // Animate single new move from opponent!
      const uci = incomingMoves[incomingMoves.length - 1];
      let move: Move | null = null;
      try {
        move = this.chess.move({
          from: uci.slice(0, 2),
          to: uci.slice(2, 4),
          promotion: (uci[4] as PieceType) || undefined,
        });
      } catch {
        move = null;
      }
      if (move) {
        handledIncrementally = true;
        this.lichessAppliedMoves = incomingMoves;
        this.historyUci = [...incomingMoves];
        if (this.viewPly === null) {
          this.animateAppliedMove(move);
          this.updateOverlays();
          if (this.chess.isGameOver()) playedEndAudioOnMove = true;
        }
        this.updateUI();
        this.requestQuickEval();
        // Auto-execute queued premove when it becomes our turn!
        if (
          this.lichessPremove &&
          this.isLichessGameActive() &&
          this.chess.turn() === this.lichessMyColor
        ) {
          const pm = this.lichessPremove;
          this.clearPremove();
          const testMoves = this.chess.moves({ square: pm.from as Square, verbose: true });
          if (testMoves.some((m) => m.to === pm.to)) {
            window.setTimeout(() => {
              this.viewPly = null;
              this.submitLichessMove(pm.from, pm.to, pm.promotion);
            }, 80);
          } else {
            this.showToast('Premove cancelled (not legal)');
          }
        }
      }
    }

    if (!handledIncrementally) {
      if (
        !incremental ||
        incomingMoves.length !== this.lichessAppliedMoves.length ||
        incomingMoves.some((m, idx) => m !== this.lichessAppliedMoves[idx])
      ) {
        this.baseFen = normalizeFen(initialFen);
        this.viewPly = null;
        this.chess = new Chess(this.baseFen);
        const applied: string[] = [];
        for (const uci of incomingMoves) {
          try {
            const m = this.chess.move({
              from: uci.slice(0, 2),
              to: uci.slice(2, 4),
              promotion: (uci[4] as PieceType) || undefined,
            });
            if (m) applied.push(uci);
          } catch {
            break;
          }
        }
        this.lichessAppliedMoves = applied;
        this.historyUci = [...applied];
        this.syncEverything(false);
        this.requestQuickEval();
      } else {
        this.updateUI();
      }
    }

    if (this.chess.isCheckmate() && !this.lichessWinner) {
      this.lichessWinner = this.chess.turn() === 'w' ? 'b' : 'w';
    }

    const isEnded = !isLichessStatusLive(state.status) || this.chess.isGameOver();
    if (isEnded) {
      if (isLichessStatusLive(state.status)) {
        this.lichessGameStatus = this.chess.isCheckmate()
          ? 'mate'
          : this.chess.isStalemate()
            ? 'stalemate'
            : 'draw';
      }
      this.clearSavedActiveLichessGame();
      this.clearPremove();
      this.updateUI();
      this.triggerLichessGameOver(playedEndAudioOnMove);
    }
  }

  private submitLichessMove(from: string, to: string, promotion?: PieceType): boolean {
    if (!this.lichessGameId) return false;
    const gameId = this.lichessGameId;
    const uci = from + to + (promotion ?? '');
    let move: Move | null = null;
    try {
      move = this.chess.move({ from, to, promotion });
    } catch {
      return false;
    }
    if (!move) return false;

    this.selectSquare(null);
    this.scene.setHintMove(null, null);
    this.lichessAppliedMoves.push(uci);
    this.historyUci.push(uci);
    this.animateAppliedMove(move);
    this.updateOverlays();
    this.updateUI();

    if (this.chess.isGameOver()) {
      this.lichessGameStatus = this.chess.isCheckmate()
        ? 'mate'
        : this.chess.isStalemate()
          ? 'stalemate'
          : 'draw';
      this.lichessWinner = this.chess.isCheckmate() ? this.lichessMyColor : null;
      this.updateUI();
      this.triggerLichessGameOver(true);
    }

    const sendMove = (attempt = 0) => {
      this.lichess.makeMove(gameId, uci).catch((err) => {
        const isClientErr =
          err instanceof LichessApiError && err.status >= 400 && err.status < 500 && err.status !== 429;
        if (!isClientErr && attempt === 0 && this.lichessMode === 'game' && this.lichessGameId === gameId) {
          window.setTimeout(() => sendMove(1), 650);
          return;
        }
        // Only roll back locally if no subsequent moves arrived on the stream
        if (this.lichessAppliedMoves[this.lichessAppliedMoves.length - 1] === uci) {
          this.chess.undo();
          this.lichessAppliedMoves.pop();
          this.historyUci.pop();
          this.syncEverything(false);
        } else if (this.lichessMode === 'game' && this.lichessGameId === gameId) {
          this.joinLichessGame(gameId, true);
        }
        this.showToast(`Move rejected: ${err instanceof Error ? err.message : String(err)}`);
      });
    };
    sendMove(0);
    return true;
  }

  private startLichessTv(isReconnect = false): void {
    this.stopMuseumAutoPlay();
    this.stopCoordTrainer();
    this.clearPendingConfirmMove();
    this.cancelPendingRequests();
    this.stopLichessStreams();
    if (!isReconnect) {
      this.closeLichessModal();
      this.elGameOverModal.classList.add('hidden');
      this.elPromoModal.classList.add('hidden');
      this.currentReview = null;
      this.elReviewSummary.classList.add('hidden');
      this.museumMode = 'none';
      this.updateMuseumBar();
      this.activeVariant = 'standard';
      this.activeOdds = 'none';
      this.updateVariantBadge();
      this.flaggedWinner = null;
      this.kothWinner = null;
      this.tvRetries = 0;
    }
    this.lichessMode = 'tv';
    this.timeControlSec = 600;
    this.updateUI();

    const ac = new AbortController();
    this.tvAbort = ac;
    const channel = ((document.getElementById('sel-lichess-tv-channel') as HTMLSelectElement)?.value || 'top') as LichessTvChannel;
    if (!isReconnect) {
      this.showToast(`Connecting to Lichess TV (${channel})…`);
    }

    const scheduleTvReconnect = () => {
      if (ac.signal.aborted || this.lichessMode !== 'tv') return;
      this.tvRetries++;
      const delay = Math.min(12000, 1200 * 2 ** Math.min(3, this.tvRetries - 1));
      this.tvReconnectTimer = window.setTimeout(() => {
        this.tvReconnectTimer = null;
        if (this.lichessMode === 'tv') this.startLichessTv(true);
      }, delay);
    };

    this.lichess.streamTvFeed(
      (msg) => {
        this.tvRetries = 0;
        if (msg.t === 'featured') {
          const d = msg.d;
          this.tvGameId = d.id;
          const w = d.players.find((p) => p.color === 'white');
          const b = d.players.find((p) => p.color === 'black');
          this.tvWhiteName = `${w?.user?.title ? w.user.title + ' ' : ''}${w?.user?.name ?? 'White'}${w?.rating ? ` (${w.rating})` : ''}`;
          this.tvBlackName = `${b?.user?.title ? b.user.title + ' ' : ''}${b?.user?.name ?? 'Black'}${b?.rating ? ` (${b.rating})` : ''}`;
          this.clockWhite = w?.seconds ?? 60;
          this.clockBlack = b?.seconds ?? 60;
          this.isFlipped = d.orientation === 'black';
          this.scene.setFlipped(this.isFlipped);
          try {
            this.chess = new Chess(normalizeFen(d.fen));
          } catch {
            this.chess = new Chess();
          }
          this.baseFen = this.chess.fen();
          this.viewPly = null;
          this.historyUci = [];
          this.syncEverything(false);
          this.requestQuickEval();
        } else if (msg.t === 'fen') {
          const d = msg.d;
          if (typeof d.wc === 'number') this.clockWhite = d.wc;
          if (typeof d.bc === 'number') this.clockBlack = d.bc;
          if (d.lm && d.lm.length >= 4) {
            let move: Move | null = null;
            try {
              move = this.chess.move({
                from: d.lm.slice(0, 2),
                to: d.lm.slice(2, 4),
                promotion: (d.lm[4] as PieceType) || undefined,
              });
            } catch {
              move = null;
            }
            if (move) {
              this.animateAppliedMove(move);
              this.updateOverlays();
              this.updateUI();
              this.requestQuickEval();
              return;
            }
          }
          try {
            this.chess = new Chess(normalizeFen(d.fen));
            this.syncEverything(false);
          } catch {
            // Keep last valid board
          }
        }
      },
      ac.signal,
      () => scheduleTvReconnect(),
      channel,
      () => scheduleTvReconnect()
    );
  }

  private async loadNextPuzzle(): Promise<void> {
    if (this.lichessAccount) {
      try {
        const data = await this.lichess.getNextPuzzle();
        this.applyPuzzleData(data);
        return;
      } catch {
        // Fallback smoothly to curated classics
      }
    }
    const next = FALLBACK_PUZZLES[this.fallbackPuzzleIdx % FALLBACK_PUZZLES.length];
    this.fallbackPuzzleIdx++;
    this.applyPuzzleData(next);
  }

  private applyPuzzleData(data: LichessDailyPuzzle, isDaily = false): void {
    this.stopMuseumAutoPlay();
    this.stopCoordTrainer();
    this.clearPendingConfirmMove();
    this.puzzleData = data;
    this.puzzleStep = 0;
    this.puzzleSolved = false;
    this.puzzleBusy = false;
    this.lichessMode = 'puzzle';
    this.timeControlSec = 0;
    this.flaggedWinner = null;
    this.kothWinner = null;
    this.currentReview = null;
    this.elReviewSummary.classList.add('hidden');
    this.museumMode = 'none';
    this.updateMuseumBar();
    this.activeVariant = 'standard';
    this.activeOdds = 'none';
    this.updateVariantBadge();
    this.chess = new Chess(normalizeFen(data.puzzle.fen));
    this.baseFen = this.chess.fen();
    this.viewPly = null;
    this.scene.clearUserAnnotations();
    this.isFlipped = this.chess.turn() === 'b';
    this.scene.setFlipped(this.isFlipped);

    const captured = this.computeCaptured();
    this.scene.syncPosition(this.chess.board(), captured.white, captured.black);
    this.scene.setSelection(null, []);
    this.scene.setHintMove(null, null);

    const lm = data.puzzle.lastMove;
    if (lm && lm.length >= 4) {
      this.scene.setLastMove(lm.slice(0, 2), lm.slice(2, 4));
    } else {
      this.scene.setLastMove(null, null);
    }
    this.scene.setCheckSquare(this.chess.inCheck() ? this.findKingSquare(this.chess.turn()) : null);
    this.updateUI();
    this.requestQuickEval();
    this.showToast(
      `${isDaily ? 'Daily Puzzle' : 'Puzzle'} (${data.puzzle.rating}) · ${this.chess.turn() === 'w' ? 'White' : 'Black'} to move`
    );
  }

  private async startLichessDailyPuzzle(): Promise<void> {
    this.cancelPendingRequests();
    this.stopLichessStreams();
    this.closeLichessModal();
    this.elGameOverModal.classList.add('hidden');
    this.elPromoModal.classList.add('hidden');
    this.showToast('Loading today’s Lichess puzzle…');

    try {
      const data = await this.lichess.getDailyPuzzle();
      this.applyPuzzleData(data, true);
    } catch (err) {
      this.showToast(`Puzzle error: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  private submitPuzzleMove(from: string, to: string, promotion?: PieceType): boolean {
    if (!this.puzzleData || this.puzzleSolved || this.puzzleBusy) return false;
    const expected = this.puzzleData.puzzle.solution[this.puzzleStep];
    const uci = from + to + (promotion ?? '');
    const move = this.chess.move({ from, to, promotion });
    if (!move) return false;

    this.selectSquare(null);
    this.scene.setHintMove(null, null);
    this.animateAppliedMove(move);
    this.updateOverlays();
    this.updateUI();

    const isCorrect = uci === expected || this.chess.isCheckmate();
    if (!isCorrect) {
      this.puzzleBusy = true;
      this.showToast('Not the best move — try again!');
      window.setTimeout(() => {
        this.chess.undo();
        this.puzzleBusy = false;
        this.syncEverything(false);
        const lm = this.puzzleData?.puzzle.lastMove;
        if (this.puzzleStep === 0 && lm && lm.length >= 4) {
          this.scene.setLastMove(lm.slice(0, 2), lm.slice(2, 4));
        }
      }, 480);
      return true;
    }

    this.puzzleStep++;
    if (this.puzzleStep >= this.puzzleData.puzzle.solution.length || this.chess.isCheckmate()) {
      this.puzzleSolved = true;
      this.audio.playGameOver(false);
      this.updateUI();
      this.showToast('Puzzle Solved! Brilliant!');
      return true;
    }

    // Play opponent's forced response smoothly
    this.puzzleBusy = true;
    const replyUci = this.puzzleData.puzzle.solution[this.puzzleStep];
    window.setTimeout(() => {
      if (this.lichessMode !== 'puzzle' || !replyUci) return;
      const reply = this.chess.move({
        from: replyUci.slice(0, 2),
        to: replyUci.slice(2, 4),
        promotion: (replyUci[4] as PieceType) || undefined,
      });
      this.puzzleStep++;
      this.puzzleBusy = false;
      if (reply) {
        this.animateAppliedMove(reply);
        this.updateOverlays();
      }
      this.updateUI();
      this.showToast('Good move! Keep going…');
    }, 480);
    return true;
  }

  private bindUI(): void {
    document.getElementById('btn-new-game')!.addEventListener('click', () => this.newGame());
    document.getElementById('btn-rematch')!.addEventListener('click', () => {
      if (this.lichessMode === 'game') {
        this.elGameOverModal.classList.add('hidden');
        this.triggerLichessRematch();
      } else {
        this.newGame();
      }
    });
    document.getElementById('btn-inspect-board')!.addEventListener('click', () => {
      this.elGameOverModal.classList.add('hidden');
    });
    this.elBtnUndo.addEventListener('click', () => this.undoMove());
    this.elBtnHint.addEventListener('click', () => this.requestHint());
    document.getElementById('btn-flip')!.addEventListener('click', () => this.flipBoard());
    this.elBtnSound.addEventListener('click', () => this.toggleSound());
    document.getElementById('btn-toggle-drawer')!.addEventListener('click', () => {
      this.elSideDrawer.classList.toggle('collapsed');
      this.syncDrawerInset(false);
      this.savePreferences();
    });

    // Replay / move scrubbing buttons
    this.elBtnReplayStart.addEventListener('click', () => this.setViewPly(0));
    this.elBtnReplayPrev.addEventListener('click', () => {
      const total = this.chess.history().length;
      const cur = this.viewPly ?? total;
      this.setViewPly(Math.max(0, cur - 1));
    });
    this.elBtnReplayNext.addEventListener('click', () => {
      const total = this.chess.history().length;
      if (this.viewPly === null) return;
      this.setViewPly(this.viewPly + 1 >= total ? null : this.viewPly + 1);
    });
    this.elBtnReplayLive.addEventListener('click', () => this.setViewPly(null));
    document.getElementById('btn-replay-banner-live')!.addEventListener('click', () => this.setViewPly(null));

    // Camera presets
    document.querySelectorAll('.seg-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const cam = (btn as HTMLElement).dataset.cam as CameraPreset;
        this.setCameraPreset(cam);
      });
    });

    // Atelier themes
    document.querySelectorAll('.swatch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const theme = (btn as HTMLElement).dataset.theme as ThemeId;
        this.setTheme(theme);
      });
    });

    // Promotion choice buttons
    this.elPromoChoices.querySelectorAll('.promo-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (!this.pendingPromotion) return;
        const piece = (btn as HTMLElement).dataset.piece as PieceType;
        const { from, to } = this.pendingPromotion;
        this.pendingPromotion = null;
        this.elPromoModal.classList.add('hidden');
        if (this.lichessMode === 'none' && this.confirmMoveEnabled && !this.isAiTurn()) {
          this.promptConfirmMove(from, to, piece, `${from}→${to}=${piece.toUpperCase()}`);
          this.selectSquare(null);
          return;
        }
        this.executeMove(from, to, piece);
      });
    });

    // Copy PGN / FEN
    document.getElementById('btn-copy-pgn')!.addEventListener('click', () => {
      navigator.clipboard?.writeText(this.chess.pgn()).catch(() => {});
      this.showToast('PGN copied to clipboard');
    });
    document.getElementById('btn-copy-fen')!.addEventListener('click', () => {
      navigator.clipboard?.writeText(this.chess.fen()).catch(() => {});
      this.showToast('FEN copied to clipboard');
    });

    // Match settings
    const modeSel = document.getElementById('select-mode') as HTMLSelectElement;
    modeSel.addEventListener('change', () => {
      modeSel.blur();
      this.mode = modeSel.value as GameMode;
      this.savePreferences();
      this.newGame();
    });

    const diffSel = document.getElementById('select-difficulty') as HTMLSelectElement;
    diffSel.addEventListener('change', () => {
      diffSel.blur();
      this.difficulty = diffSel.value as Difficulty;
      this.savePreferences();
      this.updatePlayerCards();
      this.showToast(`Engine set to ${DIFFICULTY_LABEL[this.difficulty]}`);
    });

    const timeSel = document.getElementById('select-time') as HTMLSelectElement;
    timeSel.addEventListener('change', () => {
      timeSel.blur();
      const val = parseInt(timeSel.value, 10);
      this.timeControlSec = val;
      this.timeIncrementSec = val === 900 ? 10 : 0;
      this.savePreferences();
      this.newGame();
    });

    const autoFlipChk = document.getElementById('toggle-autoflip') as HTMLInputElement;
    autoFlipChk.addEventListener('change', () => {
      this.autoFlip2P = autoFlipChk.checked;
      this.savePreferences();
    });

    const coordsChk = document.getElementById('toggle-coords') as HTMLInputElement;
    coordsChk.addEventListener('change', () => {
      this.scene.setCoordinatesVisible(coordsChk.checked);
      this.savePreferences();
    });

    const evalChk = document.getElementById('toggle-eval') as HTMLInputElement;
    evalChk.addEventListener('change', () => {
      this.elEvalBarWrap.classList.toggle('hidden', !evalChk.checked);
      this.savePreferences();
    });

    const explorerChk = document.getElementById('toggle-explorer') as HTMLInputElement;
    explorerChk.addEventListener('change', () => {
      this.explorerEnabled = explorerChk.checked;
      this.savePreferences();
      this.scheduleExplorerFetch();
    });

    const threatsChk = document.getElementById('toggle-threats') as HTMLInputElement;
    threatsChk.addEventListener('change', () => {
      this.threatsEnabled = threatsChk.checked;
      this.savePreferences();
      this.updateThreatOverlay();
      this.showToast(this.threatsEnabled ? 'Threat Vision enabled' : 'Threat Vision disabled');
    });

    // Populate museum & drills lists and wire Atelier Studio controls
    this.populateStudioLists();
    document.getElementById('btn-studio')!.addEventListener('click', () => this.openStudioModal('atmosphere'));
    document.getElementById('btn-close-studio')!.addEventListener('click', () => this.closeStudioModal());
    document.querySelectorAll('.studio-tab').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = (btn as HTMLElement).dataset.studioTab as 'atmosphere' | 'training' | 'variants';
        this.setStudioTab(tab);
      });
    });

    document.getElementById('btn-zen')!.addEventListener('click', () => this.toggleZenMode());
    document.getElementById('btn-zen-exit')!.addEventListener('click', () => this.toggleZenMode(false));
    document.getElementById('btn-studio-zen')!.addEventListener('click', () => this.toggleZenMode(true));

    document.getElementById('btn-snapshot')!.addEventListener('click', () => this.captureSnapshot());
    document.getElementById('btn-studio-snapshot')!.addEventListener('click', () => this.captureSnapshot());

    this.elBtnVoiceInput.addEventListener('click', () => this.toggleVoiceInput());
    document.getElementById('btn-studio-voice-input')!.addEventListener('click', () => {
      this.closeStudioModal();
      this.toggleVoiceInput();
    });

    document.querySelectorAll('.mood-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setAtmosphereMood((btn as HTMLElement).dataset.mood as AtmosphereMood);
      });
    });

    document.querySelectorAll('.ambience-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.setAmbience((btn as HTMLElement).dataset.ambience as AmbienceMode);
      });
    });

    const cinematicChk = document.getElementById('toggle-cinematic') as HTMLInputElement;
    cinematicChk.addEventListener('change', () => {
      this.cinematicEnabled = cinematicChk.checked;
      this.savePreferences();
    });

    const confirmChk = document.getElementById('toggle-confirm-move') as HTMLInputElement;
    confirmChk.addEventListener('change', () => {
      this.confirmMoveEnabled = confirmChk.checked;
      this.savePreferences();
    });

    const voiceAnnChk = document.getElementById('toggle-voice-announce') as HTMLInputElement;
    voiceAnnChk.addEventListener('change', () => {
      this.voiceAnnounceEnabled = voiceAnnChk.checked;
      this.savePreferences();
    });

    document.getElementById('btn-confirm-move')!.addEventListener('click', () => {
      if (!this.pendingConfirmMove) return;
      const pm = this.pendingConfirmMove;
      this.clearPendingConfirmMove();
      this.executeMove(pm.from, pm.to, pm.promotion);
    });
    document.getElementById('btn-cancel-move')!.addEventListener('click', () => {
      this.clearPendingConfirmMove();
      this.showToast('Move cancelled');
    });

    this.elBtnMuseumAutoplay.addEventListener('click', () => this.toggleMuseumAutoPlay());
    this.elBtnMuseumPlayfrom.addEventListener('click', () => this.playFromMuseumPosition());
    document.getElementById('btn-museum-exit')!.addEventListener('click', () => {
      this.stopMuseumAutoPlay();
      this.museumMode = 'none';
      this.newGame();
    });

    document.getElementById('btn-start-coords-trainer')!.addEventListener('click', () => this.startCoordTrainer());
    document.getElementById('btn-coord-stop')!.addEventListener('click', () => this.stopCoordTrainer());

    document.getElementById('btn-import-position')!.addEventListener('click', () => this.importPgnOrFen());
    document.getElementById('btn-import-clear')!.addEventListener('click', () => {
      this.elInputPgnFen.value = '';
    });

    document.getElementById('btn-var-standard')!.addEventListener('click', () => {
      this.activeVariant = 'standard';
      this.activeOdds = 'none';
      this.closeStudioModal();
      this.newGame();
    });
    document.getElementById('btn-var-chess960')!.addEventListener('click', () => {
      this.activeVariant = 'chess960';
      this.activeOdds = 'none';
      this.closeStudioModal();
      this.newGame();
    });
    document.getElementById('btn-var-koth')!.addEventListener('click', () => {
      this.activeVariant = 'koth';
      this.activeOdds = 'none';
      this.closeStudioModal();
      this.newGame();
    });
    document.getElementById('btn-start-odds')!.addEventListener('click', () => {
      const odds = (document.getElementById('select-odds') as HTMLSelectElement).value as OddsPreset;
      this.activeVariant = 'standard';
      this.activeOdds = odds;
      this.closeStudioModal();
      this.newGame();
    });

    const angleSlider = document.getElementById('range-light-angle') as HTMLInputElement;
    angleSlider.addEventListener('input', () => {
      this.lightAngleDeg = parseInt(angleSlider.value, 10);
      this.scene.setLightingTuning(this.lightAngleDeg, this.lightWarmth / 100);
    });
    angleSlider.addEventListener('change', () => this.savePreferences());

    const warmthSlider = document.getElementById('range-light-warmth') as HTMLInputElement;
    warmthSlider.addEventListener('input', () => {
      this.lightWarmth = parseInt(warmthSlider.value, 10);
      this.scene.setLightingTuning(this.lightAngleDeg, this.lightWarmth / 100);
    });
    warmthSlider.addEventListener('change', () => this.savePreferences());

    // Post-game review & interactive eval graph
    this.elBtnAnalyzeGame.addEventListener('click', () => this.requestGameReview());
    document.getElementById('btn-gameover-review')!.addEventListener('click', () => this.requestGameReview());
    this.elReviewChart.addEventListener('click', (e) => {
      if (!this.currentReview?.items.length) return;
      const rect = this.elReviewChart.getBoundingClientRect();
      const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
      const idx = Math.round(frac * (this.currentReview.items.length - 1));
      const ply = this.currentReview.items[idx]?.ply;
      if (ply) this.setViewPly(ply >= this.chess.history().length ? null : ply);
    });

    // Lichess Challenge Accept / Decline
    document.getElementById('btn-challenge-accept')!.addEventListener('click', async () => {
      if (!this.pendingChallenge) return;
      const id = extractLichessGameId({ id: this.pendingChallenge.id }) ?? this.pendingChallenge.id;
      this.pendingChallenge = null;
      this.elChallengeCard.classList.add('hidden');
      try {
        await this.lichess.acceptChallenge(id);
        this.closeLichessModal();
        if (this.lichessGameId !== id) {
          this.joinLichessGame(id);
        }
        this.showToast('Challenge accepted!');
      } catch (err) {
        this.showToast(`Accept failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    });
    document.getElementById('btn-challenge-decline')!.addEventListener('click', async () => {
      if (!this.pendingChallenge) return;
      const id = this.pendingChallenge.id;
      this.pendingChallenge = null;
      this.elChallengeCard.classList.add('hidden');
      this.lichess.declineChallenge(id).catch(() => {});
    });

    // Lichess Chat, Takeback, Rematch, Next Puzzle
    this.elBtnLichessChatToggle.addEventListener('click', () => {
      this.elLichessChatBox.classList.toggle('hidden');
    });
    const sendChat = () => {
      const text = this.elInputLichessChat.value.trim();
      if (!text || !this.lichessGameId) return;
      this.elInputLichessChat.value = '';
      this.lichess.sendChat(this.lichessGameId, text).catch((err) => this.showToast(String(err)));
    };
    document.getElementById('btn-lichess-chat-send')!.addEventListener('click', sendChat);
    this.elInputLichessChat.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') sendChat();
    });
    this.elBtnLichessTakeback.addEventListener('click', () => {
      if (this.lichessGameId) {
        this.lichess.offerTakeback(this.lichessGameId).then(() => this.showToast('Takeback requested')).catch((e) => this.showToast(String(e)));
      }
    });
    this.elBtnLichessRematch.addEventListener('click', () => {
      this.triggerLichessRematch();
    });
    this.elBtnLichessNextPuzzle.addEventListener('click', () => this.loadNextPuzzle());

    // Lichess Hub bindings
    document.getElementById('btn-lichess')!.addEventListener('click', () => this.openLichessModal());
    document.getElementById('btn-close-lichess')!.addEventListener('click', () => this.closeLichessModal());
    document.getElementById('btn-lichess-tv')!.addEventListener('click', () => this.startLichessTv());
    document.getElementById('btn-lichess-puzzle')!.addEventListener('click', () => this.startLichessDailyPuzzle());
    document.getElementById('btn-lichess-connect')!.addEventListener('click', () => this.connectLichessToken());
    this.elInputLichessToken.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') this.connectLichessToken();
    });
    document.getElementById('btn-lichess-disconnect')!.addEventListener('click', () => {
      this.lichess.setToken(null);
      this.setLichessAccount(null);
      this.showToast('Disconnected from Lichess');
    });
    document.getElementById('btn-lichess-refresh-games')!.addEventListener('click', () => this.refreshOngoingGames());
    document.getElementById('btn-lichess-exit')!.addEventListener('click', () => this.exitLichessMode(true));
    this.elBtnLichessRetry.addEventListener('click', () => this.startLichessDailyPuzzle());
    this.elBtnLichessDraw.addEventListener('click', () => {
      if (this.lichessGameId) {
        this.lichess.offerDraw(this.lichessGameId).then(() => this.showToast('Draw offer sent')).catch((e) => this.showToast(String(e)));
      }
    });
    this.elBtnLichessResign.addEventListener('click', () => {
      if (!this.lichessGameId) return;
      const fn =
        this.lichessAppliedMoves.length < 2
          ? this.lichess.abortGame(this.lichessGameId)
          : this.lichess.resignGame(this.lichessGameId);
      fn.then(() => this.showToast('Game ended')).catch((e) => this.showToast(String(e)));
    });

    document.getElementById('btn-lichess-play-ai')!.addEventListener('click', async () => {
      const level = parseInt((document.getElementById('sel-lichess-ai-level') as HTMLSelectElement).value, 10);
      const color = (document.getElementById('sel-lichess-color') as HTMLSelectElement).value as 'white' | 'black' | 'random';
      const { limitSec, incrementSec } = this.parseSelectedLichessTime();
      try {
        const res = await this.lichess.challengeAi({ level, limitSec, incrementSec, color });
        const gid = extractLichessGameId(res);
        if (gid) {
          this.closeLichessModal();
          this.joinLichessGame(gid, false, {
            color: color === 'random' ? undefined : color,
          });
        }
      } catch (err) {
        this.showToast(`AI challenge failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    });

    this.elBtnLichessSeek.addEventListener('click', () => {
      if (this.lichessSeekAbort) {
        this.lichessSeekAbort.abort();
        this.lichessSeekAbort = null;
        this.elBtnLichessSeek.textContent = 'Seek Rapid Match';
        this.showToast('Seek cancelled');
        return;
      }
      const { limitMin, incrementSec } = this.parseSelectedLichessTime();
      const rated = (document.getElementById('chk-lichess-rated') as HTMLInputElement).checked;
      const color = (document.getElementById('sel-lichess-color') as HTMLSelectElement).value as 'white' | 'black' | 'random';
      const timeMin = Math.max(10, limitMin); // Lichess Board API seeks require Rapid/Classical (>= 10m)
      const ac = new AbortController();
      this.lichessSeekAbort = ac;
      this.elBtnLichessSeek.textContent = 'Cancel Seek…';
      this.showToast(`Seeking ${timeMin}+${incrementSec} opponent on Lichess…`);
      this.lichess.startSeek(
        { timeMin, incrementSec, rated, color },
        ac.signal,
        {
          onClose: () => {
            this.lichessSeekAbort = null;
            this.elBtnLichessSeek.textContent = 'Seek Rapid Match';
            // When Lichess pairs a seek, /api/board/seek closes cleanly; poll ongoing games as a fallback if gameStart lagged
            window.setTimeout(() => {
              if (!ac.signal.aborted && this.lichessMode !== 'game' && this.lichessAccount) {
                this.refreshOngoingGames(true);
              }
            }, 600);
          },
          onError: (err) => {
            this.lichessSeekAbort = null;
            this.elBtnLichessSeek.textContent = 'Seek Rapid Match';
            this.showToast(`Seek error: ${err.message}`);
          },
        }
      );
    });

    document.getElementById('btn-lichess-challenge')!.addEventListener('click', async () => {
      const friend = this.elInputLichessFriend.value.trim();
      if (!friend) {
        this.showToast('Enter a Lichess username');
        return;
      }
      const { limitSec, incrementSec } = this.parseSelectedLichessTime();
      const rated = (document.getElementById('chk-lichess-rated') as HTMLInputElement).checked;
      const color = (document.getElementById('sel-lichess-color') as HTMLSelectElement).value as 'white' | 'black' | 'random';
      try {
        await this.lichess.challengeUser(friend, { limitSec, incrementSec, rated, color });
        this.showToast(`Challenge sent to ${friend}!`);
      } catch (err) {
        this.showToast(`Challenge failed: ${err instanceof Error ? err.message : String(err)}`);
      }
    });
  }

  private bindKeyboard(): void {
    window.addEventListener('keydown', (e) => {
      if (e.target instanceof HTMLTextAreaElement || (e.target instanceof HTMLElement && e.target.isContentEditable)) {
        return;
      }
      if (e.target instanceof HTMLInputElement) {
        const nonTextTypes = new Set(['checkbox', 'radio', 'range', 'button']);
        if (!nonTextTypes.has(e.target.type)) return;
      }
      if (e.target instanceof HTMLSelectElement) {
        // Allow Escape & Z even if a select has focus; block typing keys that navigate select options
        const lower = e.key.toLowerCase();
        if (lower !== 'escape' && lower !== 'z') return;
      }

      const key = e.key.toLowerCase();
      if ((e.ctrlKey || e.metaKey) && key === 'z') {
        e.preventDefault();
        this.undoMove();
        return;
      }
      if (key === 'tab') {
        e.preventDefault();
        this.elSideDrawer.classList.toggle('collapsed');
        this.syncDrawerInset(false);
        this.savePreferences();
        return;
      }
      if (key === 'escape') {
        if (this.zenMode) this.toggleZenMode(false);
        this.clearPendingConfirmMove();
        this.pendingPromotion = null;
        this.elPromoModal.classList.add('hidden');
        this.stopCoordTrainer();
        this.selectSquare(null);
        this.clearPremove();
        this.scene.clearUserAnnotations();
        this.elGameOverModal.classList.add('hidden');
        this.closeLichessModal();
        this.closeStudioModal();
        return;
      }
      if (e.key === 'ArrowLeft') {
        const total = this.chess.history().length;
        if (total > 0) {
          e.preventDefault();
          const cur = this.viewPly ?? total;
          this.setViewPly(Math.max(0, cur - 1));
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        if (this.viewPly !== null) {
          e.preventDefault();
          const total = this.chess.history().length;
          this.setViewPly(this.viewPly + 1 >= total ? null : this.viewPly + 1);
        }
        return;
      }
      if (e.key === 'Home') {
        if (this.chess.history().length > 0) {
          e.preventDefault();
          this.setViewPly(0);
        }
        return;
      }
      if (e.key === 'End') {
        if (this.viewPly !== null) {
          e.preventDefault();
          this.setViewPly(null);
        }
        return;
      }
      if (key === 'l') {
        if (this.elLichessModal.classList.contains('hidden')) this.openLichessModal();
        else this.closeLichessModal();
        return;
      }
      if (key === 's') {
        if (this.elStudioModal.classList.contains('hidden')) this.openStudioModal();
        else this.closeStudioModal();
        return;
      }
      if (key === 'z') {
        this.toggleZenMode();
        return;
      }
      if (key === 'n') this.newGame();
      else if (key === 'h') this.requestHint();
      else if (key === 'f') this.flipBoard();
      else if (key === 'm') this.toggleSound();
      else if (key === '1') this.setCameraPreset('classic');
      else if (key === '2') this.setCameraPreset('overhead');
      else if (key === '3') this.setCameraPreset('dramatic');
      else if (key === '4') this.setCameraPreset('side');
    });
  }
}

new ChessGameController();

// Register PWA service worker only in production builds; actively unregister any stale SW in Vite dev mode
const isViteDev = Boolean((import.meta as unknown as { env?: { DEV?: boolean } }).env?.DEV);
if ('serviceWorker' in navigator) {
  if (isViteDev) {
    navigator.serviceWorker
      .getRegistrations()
      .then((regs) => regs.forEach((r) => r.unregister()))
      .catch(() => {});
    if ('caches' in window) {
      window.caches
        .keys()
        .then((keys) => keys.forEach((k) => window.caches.delete(k)))
        .catch(() => {});
    }
  } else {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    });
  }
}
