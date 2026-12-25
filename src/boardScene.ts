import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import type { Chess } from 'chess.js';
import { CameraPreset, PieceColor, PieceType, ThemeId } from './types';
import { getThemeBundle, ThemeMaterialBundle } from './themes';
import { createPieceGroup } from './pieceGeometry';
import {
  createContactShadowTexture,
  createCoordinateTexture,
  createRadialGlowTexture,
} from './textures';

export interface AnimateMoveInfo {
  from: string;
  to: string;
  piece: PieceType;
  color: PieceColor;
  captured?: PieceType;
  capturedSquare?: string;
  isCastle?: 'k' | 'q';
  promotion?: PieceType;
}

export type AtmosphereMood = 'morning' | 'golden' | 'candlelight';

export interface BoardSceneCallbacks {
  onSquareClick: (sq: string) => void;
  onDragMove: (from: string, to: string) => boolean;
  onPickup: (sq: string) => boolean;
  canInteractWithSquare: (sq: string) => boolean;
  onBlockedGrab?: (sq: string) => void;
  onRightClick?: () => void;
  onSquareHover?: (sq: string | null) => void;
}

interface ActivePieceAnim {
  group: THREE.Group;
  shadow: THREE.Mesh | null;
  startPos: THREE.Vector3;
  endPos: THREE.Vector3;
  startScale: number;
  endScale: number;
  arcHeight: number;
  duration: number;
  elapsed: number;
  tiltDir: THREE.Vector2;
  onDone?: () => void;
}

interface PieceEntry {
  group: THREE.Group;
  shadow: THREE.Mesh;
  color: PieceColor;
  type: PieceType;
  square: string;
}

const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];

function squareToIndices(sq: string): { file: number; rank: number } {
  return {
    file: sq.charCodeAt(0) - 97,
    rank: parseInt(sq[1], 10) - 1,
  };
}

function indicesToSquare(file: number, rank: number): string {
  return `${FILES[file]}${rank + 1}`;
}

function squareToWorld(sq: string): THREE.Vector3 {
  const { file, rank } = squareToIndices(sq);
  return new THREE.Vector3(file - 3.5, 0, 3.5 - rank);
}

/** Smooth cubic ease-in-out */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

/** Soft landing settle curve */
function easeOutQuint(t: number): number {
  return 1 - Math.pow(1 - t, 5);
}

const CAMERA_PRESETS: Record<CameraPreset, { pos: THREE.Vector3; target: THREE.Vector3 }> = {
  classic: {
    pos: new THREE.Vector3(0, 8.8, 11.2),
    target: new THREE.Vector3(0, 0.2, 0.2),
  },
  overhead: {
    pos: new THREE.Vector3(0, 14.2, 2.0),
    target: new THREE.Vector3(0, 0, 0),
  },
  dramatic: {
    pos: new THREE.Vector3(6.8, 3.8, 8.8),
    target: new THREE.Vector3(0, 0.5, 0),
  },
  side: {
    pos: new THREE.Vector3(12.2, 6.0, 0.4),
    target: new THREE.Vector3(0, 0.2, 0),
  },
};

const TRAY_SURFACE_Y = -0.22;
const CAPTURED_SCALE = 0.72;

export class BoardScene {
  private container: HTMLElement;
  private callbacks: BoardSceneCallbacks;

  private renderer: THREE.WebGLRenderer;
  private scene: THREE.Scene;
  private camera: THREE.PerspectiveCamera;
  private controls: OrbitControls;
  private pmrem: THREE.PMREMGenerator;
  private envRT: THREE.WebGLRenderTarget;

  private keyLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;
  private rimLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private candleLight: THREE.PointLight;
  private dustPoints!: THREE.Points;
  private dustPositions!: Float32Array;
  private dustPhases!: Float32Array;
  private atmosphereMood: AtmosphereMood = 'golden';

  private themeBundle: ThemeMaterialBundle;

  // Scene structural groups
  private boardGroup = new THREE.Group();
  private lightSquareMeshes: THREE.Mesh[] = [];
  private darkSquareMeshes: THREE.Mesh[] = [];
  private squarePickMeshes: THREE.Mesh[] = [];
  private frameMeshes: THREE.Mesh[] = [];
  private inlayMeshes: THREE.Mesh[] = [];
  private trayFeltMeshes: THREE.Mesh[] = [];
  private tableMesh!: THREE.Mesh;
  private coordGroup = new THREE.Group();
  private coordMaterials: THREE.MeshBasicMaterial[] = [];

  // Pieces & contact shadows
  private piecesGroup = new THREE.Group();
  private capturedGroup = new THREE.Group();
  private shadowsGroup = new THREE.Group();
  private pieceMap = new Map<string, PieceEntry>();
  private capturedMeshesWhite: THREE.Group[] = [];
  private capturedMeshesBlack: THREE.Group[] = [];
  private contactShadowTex: THREE.CanvasTexture;
  private contactShadowGeo: THREE.PlaneGeometry;

  // Visual overlays
  private overlayGroup = new THREE.Group();
  private hoverFrame: THREE.Mesh;
  private selectTile: THREE.Mesh;
  private selectRing: THREE.Mesh;
  private lastMoveFromTile: THREE.Mesh;
  private lastMoveToTile: THREE.Mesh;
  private premoveFromTile: THREE.Mesh;
  private premoveToTile: THREE.Mesh;
  private legalMarkersGroup = new THREE.Group();
  private checkGlowMesh: THREE.Mesh;
  private hintArrowGroup = new THREE.Group();
  private hintVisible = false;
  private userMarkGroup = new THREE.Group();
  private markedSquares = new Map<string, { color: number; mesh: THREE.Mesh }>();
  private userArrows: Array<{ from: string; to: string; color: number; group: THREE.Group }> = [];
  private hillGroup = new THREE.Group();
  private threatGroup = new THREE.Group();
  private flashGroup = new THREE.Group();
  private pulseGroup = new THREE.Group();
  private activeFlashes: Array<{ mesh: THREE.Mesh; elapsed: number; duration: number; baseOpacity: number }> = [];
  private activePulses: Array<{ mesh: THREE.Mesh; elapsed: number; duration: number }> = [];

  // Animation state
  private animations: ActivePieceAnim[] = [];
  private rafId = 0;
  private lastTime = 0;
  private clockTime = 0;
  private disposed = false;

  // Camera state
  private currentPreset: CameraPreset = 'classic';
  private isFlipped = false;
  private targetRightInsetPx = 0;
  private currentRightInsetPx = 0;
  private lightAngleDeg = -10;
  private lightWarmth = 0.75;

  // Interactive 3D wooden chess clock state
  private clockCanvas!: HTMLCanvasElement;
  private clockCtx!: CanvasRenderingContext2D;
  private clockTex!: THREE.CanvasTexture;
  private leftPlunger!: THREE.Mesh;
  private rightPlunger!: THREE.Mesh;
  private leftPlungerTargetY = 0.74;
  private rightPlungerTargetY = 0.74;
  private lastClockKey = '';
  private camAnim: {
    startPos: THREE.Vector3;
    endPos: THREE.Vector3;
    startTarget: THREE.Vector3;
    endTarget: THREE.Vector3;
    elapsed: number;
    duration: number;
  } | null = null;

  // Interaction & drag state
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();
  private dragPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), -0.45);
  private annotationDrag: { from: string; color: number } | null = null;
  private pointerDownInfo: {
    square: string;
    startX: number;
    startY: number;
    pointerId: number;
    canDrag: boolean;
  } | null = null;
  private dragging: {
    square: string;
    entry: PieceEntry;
    targetPos: THREE.Vector3;
    currentPos: THREE.Vector3;
    prevX: number;
    prevZ: number;
    velX: number;
    velZ: number;
  } | null = null;
  private hoveredSquare: string | null = null;
  private checkSquare: string | null = null;
  private selectedSquare: string | null = null;
  private legalTargetSquares = new Set<string>();

  // Shared overlay geometries
  private quietDotGeo = new THREE.CircleGeometry(0.14, 28);
  private captureRingGeo = new THREE.RingGeometry(0.35, 0.43, 36);
  private quietDotMat = new THREE.MeshBasicMaterial({
    color: 0xf4d58d,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  private captureRingMat = new THREE.MeshBasicMaterial({
    color: 0xf27d52,
    transparent: true,
    opacity: 0.88,
    depthWrite: false,
  });
  private threatRingGeo = new THREE.RingGeometry(0.36, 0.46, 32);
  private threatTileGeo = new THREE.PlaneGeometry(0.88, 0.88);
  private threatRingMat = new THREE.MeshBasicMaterial({
    color: 0xe85a5a,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
  });
  private threatTileMat = new THREE.MeshBasicMaterial({
    color: 0xf0aa4a,
    transparent: true,
    opacity: 0.28,
    depthWrite: false,
  });
  private coordPlaneGeo: THREE.PlaneGeometry | null = null;

  private resizeObserver: ResizeObserver;

  constructor(container: HTMLElement, callbacks: BoardSceneCallbacks) {
    this.container = container;
    this.callbacks = callbacks;
    this.themeBundle = getThemeBundle('walnut');

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.98;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    container.appendChild(this.renderer.domElement);

    // Scene & Fog
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(this.themeBundle.backgroundHex);
    this.scene.fog = new THREE.FogExp2(this.themeBundle.fogHex, 0.036);

    // Studio IBL reflections via RoomEnvironment
    this.pmrem = new THREE.PMREMGenerator(this.renderer);
    this.pmrem.compileEquirectangularShader();
    this.envRT = this.pmrem.fromScene(new RoomEnvironment(), 0.04);
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.30;

    // Camera
    const aspect = (container.clientWidth || window.innerWidth) / Math.max(1, container.clientHeight || window.innerHeight);
    this.camera = new THREE.PerspectiveCamera(40, aspect, 0.1, 80);
    this.camera.position.copy(CAMERA_PRESETS.classic.pos);

    // OrbitControls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.maxPolarAngle = Math.PI * 0.465;
    this.controls.minPolarAngle = 0.08;
    this.controls.minDistance = 5.5;
    this.controls.maxDistance = 18.5;
    this.controls.enablePan = false;
    this.controls.mouseButtons = {
      LEFT: THREE.MOUSE.ROTATE,
      MIDDLE: THREE.MOUSE.DOLLY,
      RIGHT: THREE.MOUSE.ROTATE,
    };
    this.controls.target.copy(CAMERA_PRESETS.classic.target);
    this.controls.update();

    // Cancel camera tween if user grabs the camera
    this.controls.addEventListener('start', () => {
      this.camAnim = null;
    });

    // Dramatic gallery side-lighting rig
    this.keyLight = new THREE.DirectionalLight(
      this.themeBundle.keyLightColor,
      this.themeBundle.keyLightIntensity * 1.14
    );
    this.keyLight.position.set(-14, 5.8, 2.2);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.left = -10.5;
    this.keyLight.shadow.camera.right = 10.5;
    this.keyLight.shadow.camera.top = 9.5;
    this.keyLight.shadow.camera.bottom = -9.5;
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 34;
    this.keyLight.shadow.bias = -0.0005;
    this.keyLight.shadow.normalBias = 0.02;
    this.keyLight.shadow.radius = 3.0;
    this.scene.add(this.keyLight);

    this.fillLight = new THREE.DirectionalLight(this.themeBundle.fillLightColor, 0.55);
    this.fillLight.position.set(11, 5.5, -2.5);
    this.scene.add(this.fillLight);

    this.rimLight = new THREE.DirectionalLight(
      this.themeBundle.rimLightColor,
      this.themeBundle.rimLightIntensity * 0.85
    );
    this.rimLight.position.set(-9.5, 4.5, -9.5);
    this.scene.add(this.rimLight);

    this.hemiLight = new THREE.HemisphereLight(0xffd49e, 0x24150c, 0.30);
    this.scene.add(this.hemiLight);

    // Subtle warm candlelight flicker light (activated in Candlelight mood)
    this.candleLight = new THREE.PointLight(0xffa44a, 0, 22, 1.4);
    this.candleLight.position.set(-5.2, 2.8, 3.6);
    this.scene.add(this.candleLight);

    // Drifting ambient dust motes
    this.buildDustMotes();

    // Contact shadow assets (hidden per user preference for shadow-free pieces)
    this.shadowsGroup.visible = false;
    this.contactShadowTex = createContactShadowTexture();
    this.contactShadowGeo = new THREE.PlaneGeometry(0.92, 0.92);
    this.contactShadowGeo.rotateX(-Math.PI / 2);

    // Build table, board, trays, coordinates, and 3D wooden chess clock
    this.buildTableAndBoard();
    this.buildCoordinates();
    this.buildChessClock();
    this.applyLightingTuning();

    // Overlays
    this.hoverFrame = this.createHoverFrame();
    this.selectTile = this.createTileOverlay(this.themeBundle.highlightAccent, 0.28, 0.004);
    this.selectRing = this.createCornerRing(this.themeBundle.highlightAccent);
    this.lastMoveFromTile = this.createTileOverlay(this.themeBundle.lastMoveAccent, 0.18, 0.0025);
    this.lastMoveToTile = this.createTileOverlay(this.themeBundle.lastMoveAccent, 0.25, 0.0025);
    this.premoveFromTile = this.createTileOverlay(0x9b6dff, 0.34, 0.0045);
    this.premoveToTile = this.createTileOverlay(0x9b6dff, 0.38, 0.0045);

    const checkTex = createRadialGlowTexture('rgba(230, 52, 52, 0.92)', 'rgba(180, 20, 20, 0.42)');
    const checkGeo = new THREE.PlaneGeometry(1.18, 1.18);
    checkGeo.rotateX(-Math.PI / 2);
    const checkMat = new THREE.MeshBasicMaterial({
      map: checkTex,
      transparent: true,
      opacity: 0.9,
      depthWrite: false,
    });
    this.checkGlowMesh = new THREE.Mesh(checkGeo, checkMat);
    this.checkGlowMesh.position.y = 0.005;
    this.checkGlowMesh.visible = false;

    this.overlayGroup.add(
      this.hillGroup,
      this.lastMoveFromTile,
      this.lastMoveToTile,
      this.premoveFromTile,
      this.premoveToTile,
      this.threatGroup,
      this.flashGroup,
      this.checkGlowMesh,
      this.selectTile,
      this.selectRing,
      this.hoverFrame,
      this.legalMarkersGroup,
      this.userMarkGroup,
      this.pulseGroup,
      this.hintArrowGroup
    );
    this.buildHillOverlay();

    this.scene.add(
      this.boardGroup,
      this.coordGroup,
      this.shadowsGroup,
      this.overlayGroup,
      this.piecesGroup,
      this.capturedGroup
    );

    // Pointer listeners (capture phase on pointerdown so board/piece gestures block OrbitControls immediately)
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', this.handlePointerDown, { capture: true });
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerUp);
    window.addEventListener('blur', this.handleWindowBlur);
    dom.addEventListener('contextmenu', this.handleContextMenu);

    // Responsive resize
    this.resizeObserver = new ResizeObserver(() => this.handleResize());
    this.resizeObserver.observe(container);

    // Start render loop
    this.lastTime = performance.now();
    this.animate(this.lastTime);
  }

  private buildTableAndBoard(): void {
    // Broad circular luxury study tabletop melting seamlessly into fog
    const tableGeo = new THREE.CircleGeometry(48, 72);
    tableGeo.rotateX(-Math.PI / 2);
    this.tableMesh = new THREE.Mesh(tableGeo, this.themeBundle.tableMat);
    this.tableMesh.position.y = -0.34;
    this.tableMesh.receiveShadow = true;
    this.scene.add(this.tableMesh);

    // Board inner structural plinth under the tiles
    const plinthGeo = new THREE.BoxGeometry(8.16, 0.24, 8.16);
    const plinthMesh = new THREE.Mesh(plinthGeo, this.themeBundle.frameMat);
    plinthMesh.position.y = -0.22;
    plinthMesh.receiveShadow = true;
    plinthMesh.castShadow = true;
    this.boardGroup.add(plinthMesh);
    this.frameMeshes.push(plinthMesh);

    // 64 individual slightly beveled square tiles with randomized UV offsets
    const baseTileGeo = new THREE.BoxGeometry(0.996, 0.14, 0.996);
    for (let rank = 0; rank < 8; rank++) {
      for (let file = 0; file < 8; file++) {
        const isLight = (file + rank) % 2 === 1;
        const geo = baseTileGeo.clone();
        const uv = geo.attributes.uv;
        // Deterministic pseudo-random offset & subtle crop so every square looks unique
        const seed = file * 13 + rank * 37 + 7;
        const offU = ((seed * 0.37) % 1) * 0.6;
        const offV = ((seed * 0.73) % 1) * 0.6;
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(i, uv.getX(i) * 0.42 + offU, uv.getY(i) * 0.42 + offV);
        }
        uv.needsUpdate = true;

        const mat = isLight ? this.themeBundle.lightSquareMat : this.themeBundle.darkSquareMat;
        const tile = new THREE.Mesh(geo, mat);
        const sq = indicesToSquare(file, rank);
        tile.position.set(file - 3.5, -0.07, 3.5 - rank);
        tile.receiveShadow = true;
        tile.castShadow = false;
        tile.userData = { square: sq };
        this.boardGroup.add(tile);
        this.squarePickMeshes.push(tile);
        if (isLight) {
          this.lightSquareMeshes.push(tile);
        } else {
          this.darkSquareMeshes.push(tile);
        }
      }
    }
    baseTileGeo.dispose();

    // Thin metallic brass inlay border framing the 8x8 playing grid (8.08 x 8.08)
    const inlayThickness = 0.04;
    const inlayHeight = 0.012;
    const inlaySpan = 8.08;
    const inlayCoords: Array<[number, number, number, number]> = [
      [0, -4.02, inlaySpan, inlayThickness],
      [0, 4.02, inlaySpan, inlayThickness],
      [-4.02, 0, inlayThickness, inlaySpan],
      [4.02, 0, inlayThickness, inlaySpan],
    ];
    for (const [x, z, w, d] of inlayCoords) {
      const geo = new THREE.BoxGeometry(w, inlayHeight, d);
      const mesh = new THREE.Mesh(geo, this.themeBundle.inlayMat);
      mesh.position.set(x, 0.001, z);
      mesh.receiveShadow = true;
      this.boardGroup.add(mesh);
      this.inlayMeshes.push(mesh);
    }

    // Outer mitered luxury hardwood/marble frame (9.16 x 9.16 outer, height 0.34)
    const railWidth = 0.56;
    const outerHalf = 4.58;
    const railCenter = 4.04 + railWidth / 2;
    const rails: Array<[number, number, number, number]> = [
      [0, railCenter, outerHalf * 2, railWidth], // South (Rank 1 side)
      [0, -railCenter, outerHalf * 2, railWidth], // North (Rank 8 side)
      [-railCenter, 0, railWidth, 8.08], // West
      [railCenter, 0, railWidth, 8.08], // East
    ];
    for (const [x, z, w, d] of rails) {
      // Main upper rail body
      const railGeo = new THREE.BoxGeometry(w, 0.24, d);
      const rail = new THREE.Mesh(railGeo, this.themeBundle.frameMat);
      rail.position.set(x, -0.125, z);
      rail.castShadow = true;
      rail.receiveShadow = true;
      this.boardGroup.add(rail);
      this.frameMeshes.push(rail);
    }

    // Stepped lower molding skirt resting on tabletop y = -0.34
    const skirtGeo = new THREE.BoxGeometry(9.42, 0.11, 9.42);
    const skirt = new THREE.Mesh(skirtGeo, this.themeBundle.frameMat);
    skirt.position.y = -0.285;
    skirt.castShadow = true;
    skirt.receiveShadow = true;
    this.boardGroup.add(skirt);
    this.frameMeshes.push(skirt);

    // Outer hairline brass trim around perimeter
    const outerInlayCoords: Array<[number, number, number, number]> = [
      [0, -4.54, 9.08, 0.03],
      [0, 4.54, 9.08, 0.03],
      [-4.54, 0, 0.03, 9.08],
      [4.54, 0, 0.03, 9.08],
    ];
    for (const [x, z, w, d] of outerInlayCoords) {
      const geo = new THREE.BoxGeometry(w, 0.01, d);
      const mesh = new THREE.Mesh(geo, this.themeBundle.inlayMat);
      mesh.position.set(x, -0.004, z);
      mesh.receiveShadow = true;
      this.boardGroup.add(mesh);
      this.inlayMeshes.push(mesh);
    }

    // Two felt-lined captured piece trays on left (x = -5.45) and right (x = +5.45)
    this.buildCapturedTray(-5.55);
    this.buildCapturedTray(5.55);
  }

  private buildCapturedTray(centerX: number): void {
    const trayGroup = new THREE.Group();
    trayGroup.position.set(centerX, 0, 0);

    const outerW = 1.62;
    const outerD = 7.4;
    const baseH = 0.12;

    // Tray base resting on table (y = -0.34 .. -0.22)
    const baseGeo = new THREE.BoxGeometry(outerW, baseH, outerD);
    const base = new THREE.Mesh(baseGeo, this.themeBundle.frameMat);
    base.position.y = -0.34 + baseH / 2;
    base.castShadow = true;
    base.receiveShadow = true;
    trayGroup.add(base);
    this.frameMeshes.push(base);

    // Baize felt liner at y = -0.22
    const feltGeo = new THREE.PlaneGeometry(outerW - 0.18, outerD - 0.18);
    feltGeo.rotateX(-Math.PI / 2);
    const felt = new THREE.Mesh(feltGeo, this.themeBundle.trayFeltMat);
    felt.position.y = TRAY_SURFACE_Y + 0.002;
    felt.receiveShadow = true;
    trayGroup.add(felt);
    this.trayFeltMeshes.push(felt);

    // Raised bevel rim walls
    const wallH = 0.14;
    const wallT = 0.11;
    const walls: Array<[number, number, number, number]> = [
      [0, outerD / 2 - wallT / 2, outerW, wallT],
      [0, -outerD / 2 + wallT / 2, outerW, wallT],
      [-outerW / 2 + wallT / 2, 0, wallT, outerD - wallT * 2],
      [outerW / 2 - wallT / 2, 0, wallT, outerD - wallT * 2],
    ];
    for (const [x, z, w, d] of walls) {
      const wGeo = new THREE.BoxGeometry(w, wallH, d);
      const wall = new THREE.Mesh(wGeo, this.themeBundle.frameMat);
      wall.position.set(x, -0.22 + wallH / 2, z);
      wall.castShadow = true;
      wall.receiveShadow = true;
      trayGroup.add(wall);
      this.frameMeshes.push(wall);
    }

    // Subtle brass accent strip on top inner rim
    const trimGeo = new THREE.BoxGeometry(outerW - 0.08, 0.012, 0.025);
    for (const sz of [outerD / 2 - 0.06, -outerD / 2 + 0.06]) {
      const trim = new THREE.Mesh(trimGeo, this.themeBundle.inlayMat);
      trim.position.set(0, -0.075, sz);
      trayGroup.add(trim);
      this.inlayMeshes.push(trim);
    }

    this.boardGroup.add(trayGroup);
  }

  private buildChessClock(): void {
    const clockGroup = new THREE.Group();
    clockGroup.position.set(-3.35, -0.34, -5.22);
    clockGroup.rotation.y = 0.14;

    // Beveled hardwood clock casing
    const bodyGeo = new THREE.BoxGeometry(2.04, 0.7, 0.62);
    const body = new THREE.Mesh(bodyGeo, this.themeBundle.frameMat);
    body.position.y = 0.35;
    body.castShadow = true;
    body.receiveShadow = true;
    clockGroup.add(body);
    this.frameMeshes.push(body);

    // Brushed brass faceplate bezel
    const bezelGeo = new THREE.BoxGeometry(1.88, 0.56, 0.04);
    const bezel = new THREE.Mesh(bezelGeo, this.themeBundle.inlayMat);
    bezel.position.set(0, 0.36, 0.305);
    clockGroup.add(bezel);
    this.inlayMeshes.push(bezel);

    // Live CanvasTexture dual display face
    this.clockCanvas = document.createElement('canvas');
    this.clockCanvas.width = 512;
    this.clockCanvas.height = 192;
    this.clockCtx = this.clockCanvas.getContext('2d')!;
    this.clockTex = new THREE.CanvasTexture(this.clockCanvas);
    this.clockTex.colorSpace = THREE.SRGBColorSpace;
    this.clockTex.anisotropy = 8;

    const faceGeo = new THREE.PlaneGeometry(1.78, 0.48);
    const faceMat = new THREE.MeshBasicMaterial({ map: this.clockTex });
    const face = new THREE.Mesh(faceGeo, faceMat);
    face.position.set(0, 0.36, 0.328);
    clockGroup.add(face);

    // Top mechanical brass plungers
    const plungerGeo = new THREE.CylinderGeometry(0.18, 0.2, 0.12, 24);
    this.leftPlunger = new THREE.Mesh(plungerGeo, this.themeBundle.inlayMat);
    this.leftPlunger.position.set(-0.52, 0.74, 0);
    this.leftPlunger.castShadow = true;
    clockGroup.add(this.leftPlunger);
    this.inlayMeshes.push(this.leftPlunger);

    this.rightPlunger = new THREE.Mesh(plungerGeo, this.themeBundle.inlayMat);
    this.rightPlunger.position.set(0.52, 0.74, 0);
    this.rightPlunger.castShadow = true;
    clockGroup.add(this.rightPlunger);
    this.inlayMeshes.push(this.rightPlunger);

    this.scene.add(clockGroup);
    this.setClockState('10:00', '10:00', 'w');
  }

  public setClockState(whiteText: string, blackText: string, activeTurn: PieceColor | null): void {
    if (!this.clockCtx) return;
    const key = `${whiteText}|${blackText}|${activeTurn ?? 'none'}`;
    if (key === this.lastClockKey) return;
    this.lastClockKey = key;

    // Depress active side's plunger (opposite button raised)
    this.leftPlungerTargetY = activeTurn === 'w' ? 0.7 : 0.755;
    this.rightPlungerTargetY = activeTurn === 'b' ? 0.7 : 0.755;

    const ctx = this.clockCtx;
    ctx.fillStyle = '#14110e';
    ctx.fillRect(0, 0, 512, 192);

    const drawSide = (x: number, label: string, time: string, isActive: boolean) => {
      ctx.fillStyle = isActive ? '#261f16' : '#181410';
      ctx.fillRect(x, 12, 236, 168);
      ctx.strokeStyle = isActive ? '#f0c869' : '#3d3326';
      ctx.lineWidth = isActive ? 4 : 2;
      ctx.strokeRect(x, 12, 236, 168);

      ctx.font = '600 22px Inter, system-ui, sans-serif';
      ctx.fillStyle = isActive ? '#f0c869' : '#7b6e5b';
      ctx.textAlign = 'center';
      ctx.fillText(label, x + 118, 52);

      if (isActive) {
        ctx.beginPath();
        ctx.arc(x + 206, 44, 8, 0, Math.PI * 2);
        ctx.fillStyle = '#f5ca64';
        ctx.fill();
      }

      ctx.font = '600 62px "JetBrains Mono", monospace';
      ctx.fillStyle = isActive ? '#ffe4a3' : '#9c8e78';
      ctx.fillText(time, x + 118, 134);
    };

    drawSide(14, 'WHITE', whiteText, activeTurn === 'w');
    drawSide(262, 'BLACK', blackText, activeTurn === 'b');
    this.clockTex.needsUpdate = true;
  }

  private applyLightingTuning(): void {
    const rad = (this.lightAngleDeg * Math.PI) / 180;
    const keyR = 14.2;
    this.keyLight.position.set(-Math.cos(rad) * keyR, 5.8, Math.sin(rad) * keyR + 0.6);
    this.fillLight.position.set(Math.cos(rad) * 11.2, 5.5, -Math.sin(rad) * 11.2);
    this.rimLight.position.set(-Math.cos(rad + 1.1) * 13.0, 4.5, Math.sin(rad + 1.1) * 13.0);

    // Warmth interpolation: 0 = crisp daylight, 0.75 = golden hour, 1.0 = fireplace amber
    const moodWarmBoost = this.atmosphereMood === 'morning' ? -0.35 : this.atmosphereMood === 'candlelight' ? 0.25 : 0;
    const effWarmth = Math.max(0, Math.min(1, this.lightWarmth + moodWarmBoost));

    const coolKey = new THREE.Color(0xfffbf2);
    const warmKey = new THREE.Color(0xffcc88);
    const amberKey = new THREE.Color(0xffa64d);
    const keyCol =
      effWarmth <= 0.75
        ? coolKey.clone().lerp(warmKey, effWarmth / 0.75)
        : warmKey.clone().lerp(amberKey, (effWarmth - 0.75) / 0.25);
    this.keyLight.color.copy(keyCol);

    const keyMult =
      this.atmosphereMood === 'morning' ? 1.28 : this.atmosphereMood === 'candlelight' ? 0.66 : 1.18;
    this.keyLight.intensity = this.themeBundle.keyLightIntensity * keyMult;

    const fillInt = this.atmosphereMood === 'morning' ? 0.8 : this.atmosphereMood === 'candlelight' ? 0.3 : 0.56;
    this.fillLight.intensity = fillInt;

    const rimMult =
      this.atmosphereMood === 'morning' ? 1.18 : this.atmosphereMood === 'candlelight' ? 0.92 : 1.12;
    this.rimLight.intensity = this.themeBundle.rimLightIntensity * rimMult;

    const hemiCol = new THREE.Color(0xfff8ed).lerp(new THREE.Color(0xffc078), effWarmth);
    this.hemiLight.color.copy(hemiCol);
    this.hemiLight.intensity = this.atmosphereMood === 'morning' ? 0.38 : this.atmosphereMood === 'candlelight' ? 0.2 : 0.25;

    if (this.dustPoints) {
      const mat = this.dustPoints.material as THREE.PointsMaterial;
      if (this.atmosphereMood === 'candlelight') {
        mat.opacity = 0.62;
        mat.color.setHex(0xffd28c);
      } else if (this.atmosphereMood === 'golden') {
        mat.opacity = 0.32;
        mat.color.setHex(0xffe6b8);
      } else {
        mat.opacity = 0.14;
        mat.color.setHex(0xffffff);
      }
    }
    this.renderer.toneMappingExposure =
      this.atmosphereMood === 'morning' ? 1.06 : this.atmosphereMood === 'candlelight' ? 0.92 : 0.98;
  }

  private buildDustMotes(): void {
    const count = 140;
    const positions = new Float32Array(count * 3);
    const phases = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 14;
      positions[i * 3 + 1] = 0.3 + Math.random() * 5.6;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
      phases[i] = Math.random() * Math.PI * 2;
    }
    this.dustPositions = positions;
    this.dustPhases = phases;

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const tex = createRadialGlowTexture('rgba(255, 240, 200, 0.95)', 'rgba(255, 205, 130, 0)');
    const mat = new THREE.PointsMaterial({
      map: tex,
      size: 0.11,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      color: 0xffe6b8,
    });
    this.dustPoints = new THREE.Points(geo, mat);
    this.scene.add(this.dustPoints);
  }

  private buildHillOverlay(): void {
    const hillSquares = ['d4', 'e4', 'd5', 'e5'];
    for (const sq of hillSquares) {
      const pos = squareToWorld(sq);
      const fillGeo = new THREE.PlaneGeometry(0.95, 0.95);
      fillGeo.rotateX(-Math.PI / 2);
      const fillMat = new THREE.MeshBasicMaterial({
        color: 0xf4c553,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      });
      const fill = new THREE.Mesh(fillGeo, fillMat);
      fill.position.set(pos.x, 0.0028, pos.z);
      this.hillGroup.add(fill);

      const frame = this.createCornerRing(0xf7cf68);
      frame.position.set(pos.x, 0.0052, pos.z);
      frame.visible = true;
      (frame.material as THREE.MeshBasicMaterial).opacity = 0.72;
      this.hillGroup.add(frame);
    }
    this.hillGroup.visible = false;
  }

  public setAtmosphereMood(mood: AtmosphereMood): void {
    this.atmosphereMood = mood;
    this.applyLightingTuning();
  }

  public setHillHighlight(visible: boolean): void {
    this.hillGroup.visible = visible;
  }

  public setThreatSquares(hangingSquares: string[], hoverAttackSquares: string[]): void {
    this.threatGroup.clear();
    for (const sq of hangingSquares) {
      const pos = squareToWorld(sq);
      const ring = new THREE.Mesh(this.threatRingGeo, this.threatRingMat);
      ring.rotation.x = -Math.PI / 2;
      ring.position.set(pos.x, 0.0062, pos.z);
      this.threatGroup.add(ring);
    }
    for (const sq of hoverAttackSquares) {
      const pos = squareToWorld(sq);
      const tile = new THREE.Mesh(this.threatTileGeo, this.threatTileMat);
      tile.rotation.x = -Math.PI / 2;
      tile.position.set(pos.x, 0.0056, pos.z);
      this.threatGroup.add(tile);
    }
  }

  public flashSquare(sq: string, isCorrect: boolean): void {
    const pos = squareToWorld(sq);
    const geo = new THREE.PlaneGeometry(0.98, 0.98);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: isCorrect ? 0x52d484 : 0xec5b5b,
      transparent: true,
      opacity: 0.8,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, 0.011, pos.z);
    this.flashGroup.add(mesh);
    this.activeFlashes.push({ mesh, elapsed: 0, duration: 0.55, baseOpacity: 0.8 });
  }

  public triggerCinematicPulse(sq: string, colorHex = 0xf5c962): void {
    const pos = squareToWorld(sq);
    const geo = new THREE.RingGeometry(0.24, 0.42, 40);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: colorHex,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, 0.018, pos.z);
    this.pulseGroup.add(mesh);
    this.activePulses.push({ mesh, elapsed: 0, duration: 0.95 });
  }

  public captureSnapshotDataUrl(): string {
    this.renderer.render(this.scene, this.camera);
    return this.renderer.domElement.toDataURL('image/png');
  }

  public setLightingTuning(angleDeg: number, warmth01: number): void {
    this.lightAngleDeg = angleDeg;
    this.lightWarmth = Math.max(0, Math.min(1, warmth01));
    this.applyLightingTuning();
  }

  private buildCoordinates(): void {
    for (const mat of this.coordMaterials) {
      mat.map?.dispose();
      mat.dispose();
    }
    this.coordMaterials = [];
    if (this.coordPlaneGeo) {
      this.coordPlaneGeo.dispose();
    }
    this.coordGroup.clear();
    const planeGeo = new THREE.PlaneGeometry(0.36, 0.36);
    planeGeo.rotateX(-Math.PI / 2);
    this.coordPlaneGeo = planeGeo;

    const makePlaque = (label: string, x: number, z: number, rotY = 0) => {
      const tex = createCoordinateTexture(label, this.themeBundle.coordColor);
      const mat = new THREE.MeshBasicMaterial({
        map: tex,
        transparent: true,
        opacity: 0.9,
        depthWrite: false,
      });
      this.coordMaterials.push(mat);
      const mesh = new THREE.Mesh(planeGeo, mat);
      mesh.position.set(x, 0.001, z);
      mesh.rotation.y = rotY;
      this.coordGroup.add(mesh);
    };

    for (let i = 0; i < 8; i++) {
      const fileLabel = FILES[i].toUpperCase();
      const rankLabel = String(i + 1);
      // Files along front (+z) and back (-z) rails
      makePlaque(fileLabel, i - 3.5, 4.3, 0);
      makePlaque(fileLabel, i - 3.5, -4.3, Math.PI);
      // Ranks along left (-x) and right (+x) rails
      makePlaque(rankLabel, -4.3, 3.5 - i, 0);
      makePlaque(rankLabel, 4.3, 3.5 - i, Math.PI);
    }
  }

  private createTileOverlay(color: number, opacity: number, y: number): THREE.Mesh {
    const geo = new THREE.PlaneGeometry(0.96, 0.96);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = y;
    mesh.visible = false;
    return mesh;
  }

  private createHoverFrame(): THREE.Mesh {
    const outer = 0.49;
    const inner = 0.44;
    const shape = new THREE.Shape();
    shape.moveTo(-outer, -outer);
    shape.lineTo(outer, -outer);
    shape.lineTo(outer, outer);
    shape.lineTo(-outer, outer);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-inner, -inner);
    hole.lineTo(-inner, inner);
    hole.lineTo(inner, inner);
    hole.lineTo(inner, -inner);
    hole.closePath();
    shape.holes.push(hole);

    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color: 0xffe4a0,
      transparent: true,
      opacity: 0.65,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.006;
    mesh.visible = false;
    return mesh;
  }

  private createCornerRing(color: number): THREE.Mesh {
    const outer = 0.49;
    const inner = 0.425;
    const shape = new THREE.Shape();
    shape.moveTo(-outer, -outer);
    shape.lineTo(outer, -outer);
    shape.lineTo(outer, outer);
    shape.lineTo(-outer, outer);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-inner, -inner);
    hole.lineTo(-inner, inner);
    hole.lineTo(inner, inner);
    hole.lineTo(inner, -inner);
    hole.closePath();
    shape.holes.push(hole);

    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.92,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.y = 0.0065;
    mesh.visible = false;
    return mesh;
  }

  private getTraySlotPosition(capturedColor: PieceColor, index: number): THREE.Vector3 {
    // Captured White pieces go to left tray (-5.55), captured Black pieces go to right tray (+5.55)
    const trayX = capturedColor === 'w' ? -5.55 : 5.55;
    const wrapped = index % 16;
    const tier = Math.floor(index / 16);
    const col = wrapped % 2;
    const row = Math.floor(wrapped / 2);
    const offsetX = (col === 0 ? -0.34 : 0.34) + tier * 0.12;
    const offsetZ = -2.85 + row * 0.81 + tier * 0.14;
    return new THREE.Vector3(trayX + offsetX, TRAY_SURFACE_Y, offsetZ);
  }

  private makeContactShadow(pos: THREE.Vector3): THREE.Mesh {
    const mat = new THREE.MeshBasicMaterial({
      map: this.contactShadowTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(this.contactShadowGeo, mat);
    mesh.position.set(pos.x, 0.003, pos.z);
    this.shadowsGroup.add(mesh);
    return mesh;
  }

  private finishAllAnimations(): void {
    for (const anim of this.animations) {
      anim.group.position.copy(anim.endPos);
      anim.group.scale.setScalar(anim.endScale);
      anim.group.rotation.x = 0;
      anim.group.rotation.z = 0;
      if (anim.shadow) {
        anim.shadow.position.set(anim.endPos.x, 0.003, anim.endPos.z);
        anim.shadow.scale.setScalar(1);
        (anim.shadow.material as THREE.MeshBasicMaterial).opacity = 0.72;
      }
      if (anim.onDone) anim.onDone();
    }
    this.animations = [];
  }

  private rebuildCapturedTrays(capturedWhite: PieceType[], capturedBlack: PieceType[]): void {
    this.capturedGroup.clear();
    this.capturedMeshesWhite = [];
    this.capturedMeshesBlack = [];

    const place = (list: PieceType[], color: PieceColor, store: THREE.Group[]) => {
      const mat = color === 'w' ? this.themeBundle.whitePieceMat : this.themeBundle.blackPieceMat;
      const accentMat = color === 'w' ? this.themeBundle.whiteAccentMat : this.themeBundle.blackAccentMat;
      list.forEach((type, idx) => {
        const g = createPieceGroup(
          type,
          color,
          mat,
          this.themeBundle.pieceFeltMat,
          accentMat,
          this.themeBundle.bishopCapMat
        );
        const pos = this.getTraySlotPosition(color, idx);
        const jitterX = (((idx * 37 + 13) % 100) / 100 - 0.5) * 0.06;
        const jitterZ = (((idx * 53 + 29) % 100) / 100 - 0.5) * 0.06;
        g.position.set(pos.x + jitterX, pos.y, pos.z + jitterZ);
        g.rotation.y += (((idx * 73 + (color === 'w' ? 11 : 37)) % 100) / 100 - 0.5) * 0.42;
        g.scale.setScalar(CAPTURED_SCALE);
        this.capturedGroup.add(g);
        store.push(g);
      });
    };

    place(capturedWhite, 'w', this.capturedMeshesWhite);
    place(capturedBlack, 'b', this.capturedMeshesBlack);
  }

  private clearActivePieces(): void {
    for (const entry of this.pieceMap.values()) {
      this.piecesGroup.remove(entry.group);
      this.shadowsGroup.remove(entry.shadow);
      (entry.shadow.material as THREE.Material).dispose();
    }
    this.pieceMap.clear();
  }

  public syncPosition(
    board: ReturnType<Chess['board']>,
    capturedWhite: PieceType[],
    capturedBlack: PieceType[],
    options?: { animateMove?: AnimateMoveInfo }
  ): void {
    // Cancel any active drag or pending pointer state cleanly
    if (this.dragging || this.pointerDownInfo || this.annotationDrag) {
      this.dragging = null;
      this.pointerDownInfo = null;
      this.annotationDrag = null;
      this.controls.enabled = true;
    }

    const anim = options?.animateMove;

    if (anim && this.pieceMap.has(anim.from)) {
      this.finishAllAnimations();

      const mover = this.pieceMap.get(anim.from)!;
      this.pieceMap.delete(anim.from);

      // Handle captured piece animation directly into side tray
      const capturedSq = anim.capturedSquare ?? anim.to;
      if (anim.captured && this.pieceMap.has(capturedSq)) {
        const capEntry = this.pieceMap.get(capturedSq)!;
        this.pieceMap.delete(capturedSq);
        this.shadowsGroup.remove(capEntry.shadow);
        (capEntry.shadow.material as THREE.Material).dispose();

        // Compute slot index matching rebuilt list
        const targetList = capEntry.color === 'w' ? capturedWhite : capturedBlack;
        const slotIdx = Math.max(0, targetList.length - 1);
        const trayPos = this.getTraySlotPosition(capEntry.color, slotIdx);

        // Move into capturedGroup and animate arc
        this.piecesGroup.remove(capEntry.group);
        this.capturedGroup.add(capEntry.group);
        const store = capEntry.color === 'w' ? this.capturedMeshesWhite : this.capturedMeshesBlack;
        store.push(capEntry.group);

        const capStart = capEntry.group.position.clone();
        const capDir = new THREE.Vector2(trayPos.x - capStart.x, trayPos.z - capStart.z);
        if (capDir.lengthSq() > 0.0001) capDir.normalize();
        this.animations.push({
          group: capEntry.group,
          shadow: null,
          startPos: capStart,
          endPos: trayPos,
          startScale: 1,
          endScale: CAPTURED_SCALE,
          arcHeight: 1.55,
          duration: 0.48,
          elapsed: 0,
          tiltDir: capDir,
        });
      } else {
        // Ensure tray counts are synced if anything drifted
        if (
          this.capturedMeshesWhite.length !== capturedWhite.length ||
          this.capturedMeshesBlack.length !== capturedBlack.length
        ) {
          this.rebuildCapturedTrays(capturedWhite, capturedBlack);
        }
      }

      // If promotion, replace mover mesh with promoted piece at destination after arrival (or immediately for crispness)
      let activeGroup = mover.group;
      let activeType = mover.type;
      if (anim.promotion) {
        const mat = anim.color === 'w' ? this.themeBundle.whitePieceMat : this.themeBundle.blackPieceMat;
        const accentMat = anim.color === 'w' ? this.themeBundle.whiteAccentMat : this.themeBundle.blackAccentMat;
        const promotedGroup = createPieceGroup(
          anim.promotion,
          anim.color,
          mat,
          this.themeBundle.pieceFeltMat,
          accentMat,
          this.themeBundle.bishopCapMat
        );
        promotedGroup.position.copy(mover.group.position);
        this.piecesGroup.remove(mover.group);
        this.piecesGroup.add(promotedGroup);
        activeGroup = promotedGroup;
        activeType = anim.promotion;
      }

      const startPos = activeGroup.position.clone();
      const endPos = squareToWorld(anim.to);
      const travel = new THREE.Vector2(endPos.x - startPos.x, endPos.z - startPos.z);
      const dist = travel.length();
      if (dist > 0.0001) travel.divideScalar(dist);

      const isKnight = anim.piece === 'n';
      const arcHeight = isKnight ? 1.45 : Math.min(0.88, 0.24 + dist * 0.09);
      const duration = isKnight ? 0.42 : Math.min(0.4, 0.28 + dist * 0.025);

      const newEntry: PieceEntry = {
        group: activeGroup,
        shadow: mover.shadow,
        color: mover.color,
        type: activeType,
        square: anim.to,
      };
      this.pieceMap.set(anim.to, newEntry);

      this.animations.push({
        group: activeGroup,
        shadow: mover.shadow,
        startPos,
        endPos,
        startScale: 1,
        endScale: 1,
        arcHeight,
        duration,
        elapsed: 0,
        tiltDir: travel,
      });

      // Handle simultaneous castling Rook animation
      if (anim.isCastle) {
        const rankStr = anim.color === 'w' ? '1' : '8';
        const rookFrom = (anim.isCastle === 'k' ? 'h' : 'a') + rankStr;
        const rookTo = (anim.isCastle === 'k' ? 'f' : 'd') + rankStr;
        const rookEntry = this.pieceMap.get(rookFrom);
        if (rookEntry) {
          this.pieceMap.delete(rookFrom);
          rookEntry.square = rookTo;
          this.pieceMap.set(rookTo, rookEntry);
          const rStart = rookEntry.group.position.clone();
          const rEnd = squareToWorld(rookTo);
          const rDir = new THREE.Vector2(rEnd.x - rStart.x, rEnd.z - rStart.z).normalize();
          this.animations.push({
            group: rookEntry.group,
            shadow: rookEntry.shadow,
            startPos: rStart,
            endPos: rEnd,
            startScale: 1,
            endScale: 1,
            arcHeight: 0.72,
            duration: 0.4,
            elapsed: 0,
            tiltDir: rDir,
          });
        }
      }

      // Sync tray counts for safety when not capturing
      if (anim.captured) {
        // Already appended animated captured piece; keep exact visual match
      }
      return;
    }

    // Full instant board rebuild (initial load, undo, new game, theme switch)
    this.finishAllAnimations();
    this.clearActivePieces();

    for (let r = 0; r < 8; r++) {
      for (let f = 0; f < 8; f++) {
        const cell = board[r][f];
        if (!cell) continue;
        // chess.js board[0] is rank 8, board[7] is rank 1
        const rankIdx = 7 - r;
        const sq = indicesToSquare(f, rankIdx);
        const pos = squareToWorld(sq);
        const mat = cell.color === 'w' ? this.themeBundle.whitePieceMat : this.themeBundle.blackPieceMat;
        const accentMat = cell.color === 'w' ? this.themeBundle.whiteAccentMat : this.themeBundle.blackAccentMat;
        const group = createPieceGroup(
          cell.type,
          cell.color,
          mat,
          this.themeBundle.pieceFeltMat,
          accentMat,
          this.themeBundle.bishopCapMat
        );
        group.position.copy(pos);
        this.piecesGroup.add(group);

        const shadow = this.makeContactShadow(pos);
        this.pieceMap.set(sq, {
          group,
          shadow,
          color: cell.color,
          type: cell.type,
          square: sq,
        });
      }
    }

    this.rebuildCapturedTrays(capturedWhite, capturedBlack);
  }

  public setTheme(themeId: ThemeId): void {
    const bundle = getThemeBundle(themeId);
    this.themeBundle = bundle;

    // Background, fog, lighting mood
    this.scene.background = new THREE.Color(bundle.backgroundHex);
    this.scene.fog = new THREE.FogExp2(bundle.fogHex, 0.036);
    this.keyLight.color.setHex(bundle.keyLightColor);
    this.keyLight.intensity = bundle.keyLightIntensity * 1.14;
    this.fillLight.color.setHex(bundle.fillLightColor);
    this.rimLight.color.setHex(bundle.rimLightColor);
    this.rimLight.intensity = bundle.rimLightIntensity * 0.85;
    this.applyLightingTuning();

    // Board & Table materials
    this.tableMesh.material = bundle.tableMat;
    this.lightSquareMeshes.forEach((m) => (m.material = bundle.lightSquareMat));
    this.darkSquareMeshes.forEach((m) => (m.material = bundle.darkSquareMat));
    this.frameMeshes.forEach((m) => (m.material = bundle.frameMat));
    this.inlayMeshes.forEach((m) => (m.material = bundle.inlayMat));
    this.trayFeltMeshes.forEach((m) => (m.material = bundle.trayFeltMat));

    // Overlay tints
    (this.selectTile.material as THREE.MeshBasicMaterial).color.setHex(bundle.highlightAccent);
    (this.selectRing.material as THREE.MeshBasicMaterial).color.setHex(bundle.highlightAccent);
    (this.lastMoveFromTile.material as THREE.MeshBasicMaterial).color.setHex(bundle.lastMoveAccent);
    (this.lastMoveToTile.material as THREE.MeshBasicMaterial).color.setHex(bundle.lastMoveAccent);

    // Update all pieces on board
    const updateGroupMats = (g: THREE.Group, color: PieceColor) => {
      const bodyMat = color === 'w' ? bundle.whitePieceMat : bundle.blackPieceMat;
      const accentMat = color === 'w' ? bundle.whiteAccentMat : bundle.blackAccentMat;
      g.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          if (obj.name === 'felt') obj.material = bundle.pieceFeltMat;
          else if (obj.name === 'accent') obj.material = accentMat;
          else if (obj.name === 'bishopCap') obj.material = bundle.bishopCapMat;
          else obj.material = bodyMat;
        }
      });
    };
    for (const entry of this.pieceMap.values()) {
      updateGroupMats(entry.group, entry.color);
    }
    this.capturedMeshesWhite.forEach((g) => updateGroupMats(g, 'w'));
    this.capturedMeshesBlack.forEach((g) => updateGroupMats(g, 'b'));

    // Refresh coordinate plaques
    const wasVisible = this.coordGroup.visible;
    this.buildCoordinates();
    this.coordGroup.visible = wasVisible;
  }

  public setCameraPreset(preset: CameraPreset, instant = false): void {
    this.currentPreset = preset;
    const base = CAMERA_PRESETS[preset];
    const targetPos = base.pos.clone();
    const targetLook = base.target.clone();
    if (this.isFlipped) {
      targetPos.x = -targetPos.x;
      targetPos.z = -targetPos.z;
      targetLook.x = -targetLook.x;
      targetLook.z = -targetLook.z;
    }

    if (instant) {
      this.camAnim = null;
      this.camera.position.copy(targetPos);
      this.controls.target.copy(targetLook);
      this.controls.update();
      return;
    }

    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos: targetPos,
      startTarget: this.controls.target.clone(),
      endTarget: targetLook,
      elapsed: 0,
      duration: 0.65,
    };
  }

  public setFlipped(flipped: boolean, instant = false): void {
    if (this.isFlipped === flipped) return;
    this.isFlipped = flipped;

    // Rotate target camera 180° around Y (use camAnim.endPos if a previous flip is still in flight)
    const refPos = this.camAnim ? this.camAnim.endPos : this.camera.position;
    const refTarget = this.camAnim ? this.camAnim.endTarget : this.controls.target;
    const endPos = refPos.clone();
    endPos.x = -endPos.x;
    endPos.z = -endPos.z;
    const endTarget = refTarget.clone();
    endTarget.x = -endTarget.x;
    endTarget.z = -endTarget.z;

    if (instant) {
      this.camAnim = null;
      this.camera.position.copy(endPos);
      this.controls.target.copy(endTarget);
      this.controls.update();
      return;
    }

    this.camAnim = {
      startPos: this.camera.position.clone(),
      endPos,
      startTarget: this.controls.target.clone(),
      endTarget,
      elapsed: 0,
      duration: 0.72,
    };
  }

  public setCoordinatesVisible(visible: boolean): void {
    this.coordGroup.visible = visible;
  }

  public setSelection(
    square: string | null,
    legalTargets: Array<{ to: string; isCapture: boolean }>
  ): void {
    this.selectedSquare = square;
    this.legalTargetSquares.clear();
    this.legalMarkersGroup.clear();

    if (!square) {
      this.selectTile.visible = false;
      this.selectRing.visible = false;
      return;
    }

    for (const t of legalTargets) {
      this.legalTargetSquares.add(t.to);
    }

    const pos = squareToWorld(square);
    this.selectTile.position.set(pos.x, 0.004, pos.z);
    this.selectRing.position.set(pos.x, 0.0065, pos.z);
    this.selectTile.visible = true;
    this.selectRing.visible = true;

    for (const target of legalTargets) {
      const tPos = squareToWorld(target.to);
      if (target.isCapture) {
        const ring = new THREE.Mesh(this.captureRingGeo, this.captureRingMat);
        ring.rotation.x = -Math.PI / 2;
        ring.position.set(tPos.x, 0.007, tPos.z);
        this.legalMarkersGroup.add(ring);
      } else {
        const dot = new THREE.Mesh(this.quietDotGeo, this.quietDotMat);
        dot.rotation.x = -Math.PI / 2;
        dot.position.set(tPos.x, 0.007, tPos.z);
        this.legalMarkersGroup.add(dot);
      }
    }
  }

  public setLastMove(from: string | null, to: string | null): void {
    if (!from || !to) {
      this.lastMoveFromTile.visible = false;
      this.lastMoveToTile.visible = false;
      return;
    }
    const pFrom = squareToWorld(from);
    const pTo = squareToWorld(to);
    this.lastMoveFromTile.position.set(pFrom.x, 0.0025, pFrom.z);
    this.lastMoveToTile.position.set(pTo.x, 0.0025, pTo.z);
    this.lastMoveFromTile.visible = true;
    this.lastMoveToTile.visible = true;
  }

  private applyCameraViewOffset(): void {
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    if (w <= 720 || this.currentRightInsetPx < 0.5) {
      this.camera.clearViewOffset();
    } else {
      // Shift view frustum rightward so the 3D board centers cleanly in [0, w - inset]
      this.camera.setViewOffset(w, h, this.currentRightInsetPx * 0.5, 0, w, h);
    }
    this.camera.updateProjectionMatrix();
  }

  public setRightInsetPx(px: number, instant = false): void {
    this.targetRightInsetPx = Math.max(0, px);
    if (instant) {
      this.currentRightInsetPx = this.targetRightInsetPx;
      this.applyCameraViewOffset();
    }
  }

  public setPremove(from: string | null, to: string | null): void {
    if (!from || !to) {
      this.premoveFromTile.visible = false;
      this.premoveToTile.visible = false;
      return;
    }
    const pFrom = squareToWorld(from);
    const pTo = squareToWorld(to);
    this.premoveFromTile.position.set(pFrom.x, 0.0045, pFrom.z);
    this.premoveToTile.position.set(pTo.x, 0.0045, pTo.z);
    this.premoveFromTile.visible = true;
    this.premoveToTile.visible = true;
  }

  public toggleSquareMark(sq: string, color = 0x52c47d): void {
    const existing = this.markedSquares.get(sq);
    if (existing) {
      this.userMarkGroup.remove(existing.mesh);
      existing.mesh.geometry.dispose();
      (existing.mesh.material as THREE.Material).dispose();
      this.markedSquares.delete(sq);
      if (existing.color === color) return;
    }

    const pos = squareToWorld(sq);
    const outer = 0.48;
    const inner = 0.36;
    const shape = new THREE.Shape();
    shape.moveTo(-outer, -outer);
    shape.lineTo(outer, -outer);
    shape.lineTo(outer, outer);
    shape.lineTo(-outer, outer);
    shape.closePath();

    const hole = new THREE.Path();
    hole.moveTo(-inner, -inner);
    hole.lineTo(-inner, inner);
    hole.lineTo(inner, inner);
    hole.lineTo(inner, -inner);
    hole.closePath();
    shape.holes.push(hole);

    const geo = new THREE.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(pos.x, 0.0085, pos.z);
    this.userMarkGroup.add(mesh);
    this.markedSquares.set(sq, { color, mesh });
  }

  public toggleUserArrow(from: string, to: string, color = 0x52c47d): void {
    const idx = this.userArrows.findIndex((a) => a.from === from && a.to === to);
    if (idx !== -1) {
      const existing = this.userArrows[idx];
      this.userMarkGroup.remove(existing.group);
      existing.group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (obj.material as THREE.Material).dispose();
        }
      });
      this.userArrows.splice(idx, 1);
      if (existing.color === color) return;
    }

    const pFrom = squareToWorld(from);
    const pTo = squareToWorld(to);
    const mid = pFrom.clone().lerp(pTo, 0.5);
    const dist = pFrom.distanceTo(pTo);
    mid.y = Math.min(0.95, 0.28 + dist * 0.08);

    const start = pFrom.clone().setY(0.16);
    const end = pTo.clone().setY(0.2);

    const group = new THREE.Group();
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const mat = new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.82,
      depthWrite: false,
    });

    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 24, 0.055, 10, false), mat);
    group.add(tube);

    const tangent = curve.getTangent(0.95).normalize();
    const cone = new THREE.Mesh(new THREE.ConeGeometry(0.15, 0.3, 14), mat.clone());
    cone.position.copy(end);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    group.add(cone);

    this.userMarkGroup.add(group);
    this.userArrows.push({ from, to, color, group });
  }

  public clearUserAnnotations(): void {
    if (this.markedSquares.size === 0 && this.userArrows.length === 0) return;
    for (const m of this.markedSquares.values()) {
      this.userMarkGroup.remove(m.mesh);
      m.mesh.geometry.dispose();
      (m.mesh.material as THREE.Material).dispose();
    }
    this.markedSquares.clear();
    for (const a of this.userArrows) {
      this.userMarkGroup.remove(a.group);
      a.group.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          (obj.material as THREE.Material).dispose();
        }
      });
    }
    this.userArrows = [];
  }

  public setCheckSquare(square: string | null): void {
    this.checkSquare = square;
    if (!square) {
      this.checkGlowMesh.visible = false;
      return;
    }
    const pos = squareToWorld(square);
    this.checkGlowMesh.position.set(pos.x, 0.005, pos.z);
    this.checkGlowMesh.visible = true;
  }

  public setHintMove(from: string | null, to: string | null): void {
    this.hintArrowGroup.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
        else obj.material.dispose();
      }
    });
    this.hintArrowGroup.clear();
    this.hintVisible = Boolean(from && to);
    if (!from || !to) return;

    const pFrom = squareToWorld(from);
    const pTo = squareToWorld(to);
    const mid = pFrom.clone().lerp(pTo, 0.5);
    const dist = pFrom.distanceTo(pTo);
    mid.y = Math.min(1.5, 0.65 + dist * 0.14);

    const start = pFrom.clone().setY(0.28);
    const end = pTo.clone().setY(0.32);

    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    const tubeGeo = new THREE.TubeGeometry(curve, 28, 0.068, 12, false);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xf6c95e,
      emissive: 0xd99b26,
      emissiveIntensity: 0.65,
      roughness: 0.25,
      metalness: 0.6,
      transparent: true,
      opacity: 0.88,
    });
    const tube = new THREE.Mesh(tubeGeo, mat);
    this.hintArrowGroup.add(tube);

    // Arrowhead cone aligned to curve tangent near destination
    const tangent = curve.getTangent(0.95).normalize();
    const coneGeo = new THREE.ConeGeometry(0.175, 0.36, 16);
    const cone = new THREE.Mesh(coneGeo, mat);
    cone.position.copy(end);
    cone.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tangent);
    this.hintArrowGroup.add(cone);

    // Base ring at origin square
    const baseRingGeo = new THREE.RingGeometry(0.32, 0.42, 32);
    baseRingGeo.rotateX(-Math.PI / 2);
    const baseRing = new THREE.Mesh(
      baseRingGeo,
      new THREE.MeshBasicMaterial({
        color: 0xf6c95e,
        transparent: true,
        opacity: 0.82,
        depthWrite: false,
      })
    );
    baseRing.position.set(pFrom.x, 0.012, pFrom.z);
    this.hintArrowGroup.add(baseRing);
  }

  private getBoardSquareUnderPointer(clientX: number, clientY: number): string | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    const tileHits = this.raycaster.intersectObjects(this.squarePickMeshes, false);
    if (tileHits.length > 0) {
      const sq = tileHits[0].object.userData?.square;
      if (typeof sq === 'string') return sq;
    }
    return null;
  }

  private getPieceOrSquareUnderPointer(clientX: number, clientY: number): string | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    this.pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    this.raycaster.setFromCamera(this.pointerNdc, this.camera);

    // Fallback/board tile hit (also used when a piece is already selected and clicking a legal target tile behind its crown)
    const tileHits = this.raycaster.intersectObjects(this.squarePickMeshes, false);
    const tileSq =
      tileHits.length > 0 && typeof tileHits[0].object.userData?.square === 'string'
        ? (tileHits[0].object.userData.square as string)
        : null;

    if (this.selectedSquare && tileSq && this.legalTargetSquares.has(tileSq)) {
      return tileSq;
    }

    // Check piece meshes FIRST so grabbing a tall piece's body/crown hits that piece, not the tile behind it
    const pieceHits = this.raycaster.intersectObjects(this.piecesGroup.children, true);
    if (pieceHits.length > 0) {
      let obj: THREE.Object3D | null = pieceHits[0].object;
      while (obj && obj.parent !== this.piecesGroup) {
        obj = obj.parent;
      }
      if (obj) {
        for (const [sq, entry] of this.pieceMap.entries()) {
          if (entry.group === obj) return sq;
        }
      }
    }

    return tileSq;
  }

  private updateHoverVisual(sq: string | null): void {
    const changed = sq !== this.hoveredSquare;
    this.hoveredSquare = sq;
    if (changed) {
      this.callbacks.onSquareHover?.(sq);
    }
    if (!sq) {
      this.hoverFrame.visible = false;
      this.renderer.domElement.style.cursor = 'grab';
      return;
    }
    const pos = squareToWorld(sq);
    this.hoverFrame.position.set(pos.x, 0.006, pos.z);
    this.hoverFrame.visible = true;

    if (this.dragging) {
      this.renderer.domElement.style.cursor = 'grabbing';
    } else if (this.callbacks.canInteractWithSquare(sq) || this.selectedSquare) {
      this.renderer.domElement.style.cursor = 'pointer';
    } else {
      this.renderer.domElement.style.cursor = 'grab';
    }
  }

  private handleContextMenu = (e: MouseEvent): void => {
    e.preventDefault();
  };

  private handleWindowBlur = (): void => {
    this.pointerDownInfo = null;
    this.annotationDrag = null;
    if (this.dragging) {
      const drag = this.dragging;
      this.dragging = null;
      const originPos = squareToWorld(drag.square);
      const startPos = drag.entry.group.position.clone();
      this.animations.push({
        group: drag.entry.group,
        shadow: drag.entry.shadow,
        startPos,
        endPos: originPos,
        startScale: 1,
        endScale: 1,
        arcHeight: 0.25,
        duration: 0.22,
        elapsed: 0,
        tiltDir: new THREE.Vector2(0, 0),
      });
    }
    this.controls.enabled = true;
    this.renderer.domElement.style.cursor = 'grab';
  };

  private handlePointerDown = (e: PointerEvent): void => {
    if (
      document.activeElement instanceof HTMLElement &&
      document.activeElement !== this.renderer.domElement &&
      document.activeElement !== document.body
    ) {
      document.activeElement.blur();
    }

    // Shift + Right-click / Shift + Right-drag draws 3D planning arrows & square marks
    if (e.button === 2 && e.shiftKey) {
      const sq = this.getBoardSquareUnderPointer(e.clientX, e.clientY);
      if (sq) {
        e.stopImmediatePropagation();
        this.controls.enabled = false;
        const color = e.ctrlKey || e.metaKey ? 0xe85a5a : e.altKey ? 0x56a8f5 : 0x52c47d;
        this.annotationDrag = { from: sq, color };
      }
      return;
    }

    // Plain right-click cancels any queued premove while still letting OrbitControls orbit
    if (e.button === 2 && !e.shiftKey) {
      this.callbacks.onRightClick?.();
      return;
    }

    if (e.button !== 0) return; // Middle drag zooms
    this.clearUserAnnotations();
    const sq = this.getPieceOrSquareUnderPointer(e.clientX, e.clientY);
    if (!sq) return; // Allow left-drag on outer frame/table to orbit

    // Immediately block OrbitControls so board/camera never moves during piece/square gestures
    e.stopImmediatePropagation();
    this.controls.enabled = false;

    const canDrag = this.callbacks.canInteractWithSquare(sq) && this.pieceMap.has(sq);
    this.pointerDownInfo = {
      square: sq,
      startX: e.clientX,
      startY: e.clientY,
      pointerId: e.pointerId,
      canDrag,
    };
  };

  private handlePointerMove = (e: PointerEvent): void => {
    const sq = this.dragging
      ? this.getBoardSquareUnderPointer(e.clientX, e.clientY)
      : this.getPieceOrSquareUnderPointer(e.clientX, e.clientY);
    this.updateHoverVisual(sq);

    if (!this.pointerDownInfo) return;

    const dx = e.clientX - this.pointerDownInfo.startX;
    const dy = e.clientY - this.pointerDownInfo.startY;
    const distSq = dx * dx + dy * dy;

    if (!this.dragging && this.pointerDownInfo.canDrag && distSq > 20) {
      const entry = this.pieceMap.get(this.pointerDownInfo.square);
      if (entry && this.callbacks.onPickup(this.pointerDownInfo.square)) {
        this.finishAllAnimations();
        this.controls.enabled = false;
        this.camAnim = null;
        const pos = entry.group.position.clone();
        this.dragging = {
          square: this.pointerDownInfo.square,
          entry,
          targetPos: new THREE.Vector3(pos.x, 0.62, pos.z),
          currentPos: pos.clone(),
          prevX: pos.x,
          prevZ: pos.z,
          velX: 0,
          velZ: 0,
        };
        this.renderer.domElement.style.cursor = 'grabbing';
      } else {
        this.pointerDownInfo.canDrag = false;
      }
    }

    if (this.dragging) {
      const rect = this.renderer.domElement.getBoundingClientRect();
      this.pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      this.pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      this.raycaster.setFromCamera(this.pointerNdc, this.camera);
      const hitPt = new THREE.Vector3();
      if (this.raycaster.ray.intersectPlane(this.dragPlane, hitPt)) {
        const clampedX = Math.max(-4.35, Math.min(4.35, hitPt.x));
        const clampedZ = Math.max(-4.35, Math.min(4.35, hitPt.z));
        this.dragging.targetPos.set(clampedX, 0.62, clampedZ);
      }
    }
  };

  private handlePointerUp = (e: PointerEvent): void => {
    if (this.annotationDrag) {
      const ann = this.annotationDrag;
      this.annotationDrag = null;
      this.controls.enabled = true;
      const endSq = this.getBoardSquareUnderPointer(e.clientX, e.clientY);
      if (endSq === ann.from) {
        this.toggleSquareMark(ann.from, ann.color);
      } else if (endSq) {
        this.toggleUserArrow(ann.from, endSq, ann.color);
      }
      return;
    }

    if (!this.pointerDownInfo) return;
    const downInfo = this.pointerDownInfo;
    this.pointerDownInfo = null;
    this.controls.enabled = true;

    if (this.dragging) {
      const drag = this.dragging;
      this.dragging = null;
      this.renderer.domElement.style.cursor = 'grab';

      const dropSq = this.getBoardSquareUnderPointer(e.clientX, e.clientY);
      if (dropSq && dropSq !== drag.square) {
        const accepted = this.callbacks.onDragMove(drag.square, dropSq);
        if (accepted) return;
      }

      // Smoothly return piece to its origin square
      const originPos = squareToWorld(drag.square);
      const startPos = drag.entry.group.position.clone();
      this.animations.push({
        group: drag.entry.group,
        shadow: drag.entry.shadow,
        startPos,
        endPos: originPos,
        startScale: 1,
        endScale: 1,
        arcHeight: 0.25,
        duration: 0.22,
        elapsed: 0,
        tiltDir: new THREE.Vector2(0, 0),
      });
      return;
    }

    // Short click (< 6px drag)
    const dx = e.clientX - downInfo.startX;
    const dy = e.clientY - downInfo.startY;
    if (dx * dx + dy * dy <= 36) {
      const clickSq = this.getPieceOrSquareUnderPointer(e.clientX, e.clientY) ?? downInfo.square;
      this.callbacks.onSquareClick(clickSq);
    } else if (!downInfo.canDrag && this.pieceMap.has(downInfo.square)) {
      this.callbacks.onBlockedGrab?.(downInfo.square);
    }
  };

  private handleResize(): void {
    if (this.disposed) return;
    const w = this.container.clientWidth || window.innerWidth;
    const h = Math.max(1, this.container.clientHeight || window.innerHeight);
    this.camera.aspect = w / h;
    this.applyCameraViewOffset();
    this.renderer.setSize(w, h);
  }

  private animate = (now: number): void => {
    if (this.disposed) return;
    this.rafId = requestAnimationFrame(this.animate);

    const dt = Math.min(0.05, Math.max(0.001, (now - this.lastTime) / 1000));
    this.lastTime = now;
    this.clockTime += dt;

    // 0. Smoothly interpolate right-drawer framing inset
    const insetDiff = this.targetRightInsetPx - this.currentRightInsetPx;
    if (Math.abs(insetDiff) > 0.25) {
      this.currentRightInsetPx += insetDiff * (1 - Math.exp(-10 * dt));
      this.applyCameraViewOffset();
    } else if (this.currentRightInsetPx !== this.targetRightInsetPx) {
      this.currentRightInsetPx = this.targetRightInsetPx;
      this.applyCameraViewOffset();
    }

    // 1. Update camera preset / flip interpolation
    if (this.camAnim) {
      this.camAnim.elapsed += dt;
      const t = Math.min(1, this.camAnim.elapsed / this.camAnim.duration);
      const eased = easeInOutCubic(t);
      this.camera.position.lerpVectors(this.camAnim.startPos, this.camAnim.endPos, eased);
      this.controls.target.lerpVectors(this.camAnim.startTarget, this.camAnim.endTarget, eased);
      if (t >= 1) this.camAnim = null;
    }

    this.controls.update();

    // 2. Smooth drag-follow physics with subtle tilt
    if (this.dragging) {
      const d = this.dragging;
      const follow = 1 - Math.exp(-22 * dt);
      d.prevX = d.currentPos.x;
      d.prevZ = d.currentPos.z;
      d.currentPos.lerp(d.targetPos, follow);
      d.entry.group.position.copy(d.currentPos);

      d.velX = (d.currentPos.x - d.prevX) / dt;
      d.velZ = (d.currentPos.z - d.prevZ) / dt;
      const targetRotZ = Math.max(-0.22, Math.min(0.22, -d.velX * 0.028));
      const targetRotX = Math.max(-0.22, Math.min(0.22, d.velZ * 0.028));
      d.entry.group.rotation.z += (targetRotZ - d.entry.group.rotation.z) * 0.25;
      d.entry.group.rotation.x += (targetRotX - d.entry.group.rotation.x) * 0.25;

      // Soften and expand contact shadow beneath lifted piece
      d.entry.shadow.position.set(d.currentPos.x, 0.003, d.currentPos.z);
      const lift = Math.max(0, d.currentPos.y);
      d.entry.shadow.scale.setScalar(1 + lift * 0.35);
      (d.entry.shadow.material as THREE.MeshBasicMaterial).opacity = Math.max(0.22, 0.72 - lift * 0.45);
    }

    // 3. Piece arc animations
    if (this.animations.length > 0) {
      for (let i = this.animations.length - 1; i >= 0; i--) {
        const a = this.animations[i];
        a.elapsed += dt;
        const rawT = Math.min(1, a.elapsed / a.duration);
        const eased = rawT < 0.85 ? easeInOutCubic(rawT) : easeOutQuint(rawT);

        a.group.position.lerpVectors(a.startPos, a.endPos, eased);
        // Parabolic lift arc + subtle weighted landing micro-settle
        let arc = Math.sin(rawT * Math.PI) * a.arcHeight;
        if (rawT > 0.86 && a.shadow) {
          arc += Math.sin(((rawT - 0.86) / 0.14) * Math.PI) * 0.022;
        }
        a.group.position.y += arc;

        // Smooth scale (for captured pieces shrinking into tray)
        const s = a.startScale + (a.endScale - a.startScale) * eased;
        a.group.scale.setScalar(s);

        // Subtle forward lean during travel, returning smoothly to upright
        const tiltAmt = Math.sin(rawT * Math.PI) * 0.14;
        a.group.rotation.x = a.tiltDir.y * tiltAmt;
        a.group.rotation.z = -a.tiltDir.x * tiltAmt;

        if (a.shadow) {
          a.shadow.position.set(a.group.position.x, 0.003, a.group.position.z);
          const lift = Math.max(0, a.group.position.y);
          a.shadow.scale.setScalar(1 + lift * 0.32);
          (a.shadow.material as THREE.MeshBasicMaterial).opacity = Math.max(0.18, 0.72 - lift * 0.38);
        }

        if (rawT >= 1) {
          a.group.position.copy(a.endPos);
          a.group.scale.setScalar(a.endScale);
          a.group.rotation.x = 0;
          a.group.rotation.z = 0;
          if (a.shadow) {
            a.shadow.position.set(a.endPos.x, 0.003, a.endPos.z);
            a.shadow.scale.setScalar(1);
            (a.shadow.material as THREE.MeshBasicMaterial).opacity = 0.72;
          }
          if (a.onDone) a.onDone();
          this.animations.splice(i, 1);
        }
      }
    }

    // 4. Subtle ambient pulsing on check glow and hint arrow
    if (this.checkSquare && this.checkGlowMesh.visible) {
      const pulse = 0.65 + Math.sin(this.clockTime * 4.5) * 0.28;
      (this.checkGlowMesh.material as THREE.MeshBasicMaterial).opacity = pulse;
    }

    if (this.hintVisible) {
      this.hintArrowGroup.position.y = Math.sin(this.clockTime * 3.2) * 0.06;
    }

    // Candlelight organic flicker
    if (this.atmosphereMood === 'candlelight') {
      const f =
        1 +
        Math.sin(this.clockTime * 7.3) * 0.09 +
        Math.sin(this.clockTime * 13.7) * 0.05 +
        Math.cos(this.clockTime * 3.1) * 0.04;
      this.candleLight.intensity = 24 * f;
      this.candleLight.position.x = -5.2 + Math.sin(this.clockTime * 2.4) * 0.08;
    } else if (this.candleLight.intensity > 0.01) {
      this.candleLight.intensity *= Math.exp(-8 * dt);
    }

    // Drifting dust motes
    if (this.dustPoints && this.dustPositions) {
      const posAttr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.dustPhases.length; i++) {
        const idx = i * 3;
        const ph = this.dustPhases[i];
        this.dustPositions[idx + 1] += dt * (0.04 + (i % 5) * 0.012);
        this.dustPositions[idx] += Math.sin(this.clockTime * 0.45 + ph) * dt * 0.05;
        this.dustPositions[idx + 2] += Math.cos(this.clockTime * 0.38 + ph) * dt * 0.04;
        if (this.dustPositions[idx + 1] > 6.2) {
          this.dustPositions[idx + 1] = 0.25;
        }
      }
      posAttr.needsUpdate = true;
    }

    // Trainer square flashes
    for (let i = this.activeFlashes.length - 1; i >= 0; i--) {
      const fl = this.activeFlashes[i];
      fl.elapsed += dt;
      const t = Math.min(1, fl.elapsed / fl.duration);
      (fl.mesh.material as THREE.MeshBasicMaterial).opacity = fl.baseOpacity * (1 - t);
      if (t >= 1) {
        this.flashGroup.remove(fl.mesh);
        fl.mesh.geometry.dispose();
        (fl.mesh.material as THREE.Material).dispose();
        this.activeFlashes.splice(i, 1);
      }
    }

    // Cinematic expanding shockwave pulse rings
    for (let i = this.activePulses.length - 1; i >= 0; i--) {
      const p = this.activePulses[i];
      p.elapsed += dt;
      const t = Math.min(1, p.elapsed / p.duration);
      const scale = 1 + t * 4.8;
      p.mesh.scale.setScalar(scale);
      (p.mesh.material as THREE.MeshBasicMaterial).opacity = 0.92 * Math.pow(1 - t, 1.8);
      if (t >= 1) {
        this.pulseGroup.remove(p.mesh);
        p.mesh.geometry.dispose();
        (p.mesh.material as THREE.Material).dispose();
        this.activePulses.splice(i, 1);
      }
    }

    // Smoothly depress/raise 3D wooden chess clock plungers
    if (this.leftPlunger && this.rightPlunger) {
      const k = 1 - Math.exp(-16 * dt);
      this.leftPlunger.position.y += (this.leftPlungerTargetY - this.leftPlunger.position.y) * k;
      this.rightPlunger.position.y += (this.rightPlungerTargetY - this.rightPlunger.position.y) * k;
    }

    this.renderer.render(this.scene, this.camera);
  };

  public dispose(): void {
    this.disposed = true;
    cancelAnimationFrame(this.rafId);
    this.resizeObserver.disconnect();
    const dom = this.renderer.domElement;
    dom.removeEventListener('pointerdown', this.handlePointerDown, { capture: true });
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);
    window.removeEventListener('blur', this.handleWindowBlur);
    dom.removeEventListener('contextmenu', this.handleContextMenu);
    this.controls.dispose();
    this.envRT.dispose();
    this.pmrem.dispose();
    this.renderer.dispose();
    if (dom.parentElement === this.container) {
      this.container.removeChild(dom);
    }
  }
}
