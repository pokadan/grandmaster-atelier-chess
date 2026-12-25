import * as THREE from 'three';

// Deterministic seeded PRNG for reproducible luxury textures
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Smooth 2D value noise with fBm
class Noise2D {
  private perm: Uint8Array;

  constructor(seed: number) {
    const rand = mulberry32(seed);
    this.perm = new Uint8Array(512);
    const p = new Uint8Array(256);
    for (let i = 0; i < 256; i++) p[i] = i;
    for (let i = 255; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      const tmp = p[i];
      p[i] = p[j];
      p[j] = tmp;
    }
    for (let i = 0; i < 512; i++) this.perm[i] = p[i & 255];
  }

  private fade(t: number): number {
    return t * t * t * (t * (t * 6 - 15) + 10);
  }

  private lerp(a: number, b: number, t: number): number {
    return a + t * (b - a);
  }

  private hash(x: number, y: number): number {
    return this.perm[(this.perm[x & 255] + (y & 255)) & 255] / 255;
  }

  value(x: number, y: number): number {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = this.fade(xf);
    const v = this.fade(yf);

    const aa = this.hash(xi, yi);
    const ba = this.hash(xi + 1, yi);
    const ab = this.hash(xi, yi + 1);
    const bb = this.hash(xi + 1, yi + 1);

    return this.lerp(this.lerp(aa, ba, u), this.lerp(ab, bb, u), v);
  }

  fbm(x: number, y: number, octaves = 4): number {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      val += this.value(x * freq, y * freq) * amp;
      norm += amp;
      amp *= 0.5;
      freq *= 2.03;
    }
    return val / norm;
  }
}

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX = 1,
  repeatY = 1
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = 8;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates realistic organic hardwood grain PBR maps (color, bump, roughness).
 */
export function createWoodTextures(options: {
  baseColor: [number, number, number];
  grainColor: [number, number, number];
  highlightColor: [number, number, number];
  ringScale?: number;
  poreStrength?: number;
  baseRoughness?: number;
  seed?: number;
  size?: number;
}): PBRTextureSet {
  const size = options.size ?? 512;
  const ringScale = options.ringScale ?? 14;
  const poreStrength = options.poreStrength ?? 0.14;
  const baseRoughness = options.baseRoughness ?? 0.34;
  const noise = new Noise2D(options.seed ?? 42);
  const poreNoise = new Noise2D((options.seed ?? 42) + 101);

  const colorCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext('2d')!;
  const bCtx = bumpCanvas.getContext('2d')!;
  const rCtx = roughCanvas.getContext('2d')!;

  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  const [br, bg, bb] = options.baseColor;
  const [gr, gg, gb] = options.grainColor;
  const [hr, hg, hb] = options.highlightColor;

  for (let y = 0; y < size; y++) {
    const ny = y / size;
    for (let x = 0; x < size; x++) {
      const nx = x / size;

      // Elongated wood cathedral grain along Y with organic turbulence
      const warp = noise.fbm(nx * 3.5, ny * 1.4, 4) * 2.2;
      const fine = noise.fbm(nx * 24, ny * 3.5, 3);
      const rings = Math.sin((nx * ringScale + warp) * Math.PI * 2) * 0.5 + 0.5;
      const sharpRings = Math.pow(rings, 1.65);

      // Micro wood pores stretched along the grain
      const pores = poreNoise.value(nx * 95, ny * 16);
      const poreDip = pores < 0.12 ? (0.12 - pores) / 0.12 : 0;

      // Subtle broad tonal figure (chatoyance / bird's-eye variation)
      const figure = noise.fbm(nx * 5.2 + 12, ny * 5.2 + 7, 3);

      const mixGrain = Math.min(1, Math.max(0, sharpRings * 0.72 + fine * 0.28));
      const hiMix = Math.max(0, (figure - 0.52) * 1.4);

      let r = br + (gr - br) * mixGrain + (hr - br) * hiMix;
      let g = bg + (gg - bg) * mixGrain + (hg - bg) * hiMix;
      let b = bb + (gb - bb) * mixGrain + (hb - bb) * hiMix;

      // Darken inside wood pores
      const poreFactor = 1 - poreDip * poreStrength * 1.3;
      r *= poreFactor;
      g *= poreFactor;
      b *= poreFactor;

      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.min(255, Math.max(0, r));
      cImg.data[idx + 1] = Math.min(255, Math.max(0, g));
      cImg.data[idx + 2] = Math.min(255, Math.max(0, b));
      cImg.data[idx + 3] = 255;

      // Bump height: pores recessed, latewood rings slightly raised
      const height = Math.min(255, Math.max(0, (0.55 + sharpRings * 0.18 + fine * 0.1 - poreDip * 0.45) * 255));
      bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = height;
      bImg.data[idx + 3] = 255;

      // Roughness: pores rougher, polished earlywood satin-smooth
      const rough = Math.min(
        1,
        Math.max(0.08, baseRoughness + (1 - sharpRings) * 0.08 + poreDip * 0.28 - hiMix * 0.06)
      );
      const rv = Math.round(rough * 255);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, true),
    bumpMap: configureTexture(bumpCanvas, false),
    roughnessMap: configureTexture(roughCanvas, false),
  };
}

/**
 * Generates veined luxury marble PBR maps (Carrara white or Nero Marquina black).
 */
export function createMarbleTextures(options: {
  baseColor: [number, number, number];
  cloudColor: [number, number, number];
  veinColor: [number, number, number];
  secondaryVeinColor?: [number, number, number];
  baseRoughness?: number;
  seed?: number;
  size?: number;
}): PBRTextureSet {
  const size = options.size ?? 512;
  const baseRoughness = options.baseRoughness ?? 0.14;
  const n1 = new Noise2D(options.seed ?? 77);
  const n2 = new Noise2D((options.seed ?? 77) + 313);

  const colorCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext('2d')!;
  const bCtx = bumpCanvas.getContext('2d')!;
  const rCtx = roughCanvas.getContext('2d')!;

  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  const [br, bg, bb] = options.baseColor;
  const [cr, cg, cb] = options.cloudColor;
  const [vr, vg, vb] = options.veinColor;
  const [sr, sg, sb] = options.secondaryVeinColor ?? options.veinColor;

  for (let y = 0; y < size; y++) {
    const ny = y / size;
    for (let x = 0; x < size; x++) {
      const nx = x / size;

      const cloud = n1.fbm(nx * 4.0, ny * 4.0, 5);
      const turb = n1.fbm(nx * 5.5 + 3.1, ny * 5.5 + 1.7, 5);
      const turb2 = n2.fbm(nx * 8.0 + 9.2, ny * 8.0 + 4.4, 4);

      // Sharp sinuous primary fracture veins
      const veinField = Math.abs(Math.sin((nx * 3.1 + ny * 2.2 + turb * 2.8) * Math.PI));
      const primaryVein = Math.pow(Math.max(0, 1 - veinField * 4.5), 2.4);

      // Delicate spiderweb secondary veins
      const veinField2 = Math.abs(Math.sin((nx * 5.4 - ny * 4.1 + turb2 * 2.3) * Math.PI));
      const secondaryVein = Math.pow(Math.max(0, 1 - veinField2 * 6.5), 2.8) * 0.65;

      let r = br + (cr - br) * cloud * 0.65;
      let g = bg + (cg - bg) * cloud * 0.65;
      let b = bb + (cb - bb) * cloud * 0.65;

      r = r * (1 - primaryVein) + vr * primaryVein;
      g = g * (1 - primaryVein) + vg * primaryVein;
      b = b * (1 - primaryVein) + vb * primaryVein;

      r = r * (1 - secondaryVein) + sr * secondaryVein;
      g = g * (1 - secondaryVein) + sg * secondaryVein;
      b = b * (1 - secondaryVein) + sb * secondaryVein;

      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.min(255, Math.max(0, r));
      cImg.data[idx + 1] = Math.min(255, Math.max(0, g));
      cImg.data[idx + 2] = Math.min(255, Math.max(0, b));
      cImg.data[idx + 3] = 255;

      // Subtle crystal micro-relief along mineral veins
      const height = Math.round(Math.min(255, Math.max(0, (0.6 - primaryVein * 0.25 + cloud * 0.08) * 255)));
      bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = height;
      bImg.data[idx + 3] = 255;

      const rough = Math.min(1, Math.max(0.05, baseRoughness + primaryVein * 0.16 + secondaryVein * 0.08));
      const rv = Math.round(rough * 255);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, true),
    bumpMap: configureTexture(bumpCanvas, false),
    roughnessMap: configureTexture(roughCanvas, false),
  };
}

/**
 * Generates brushed dark basalt / anodized metal PBR maps for the Obsidian & Brass theme.
 */
export function createBrushedStoneTextures(options: {
  baseColor: [number, number, number];
  accentColor: [number, number, number];
  baseRoughness?: number;
  seed?: number;
  size?: number;
}): PBRTextureSet {
  const size = options.size ?? 512;
  const baseRoughness = options.baseRoughness ?? 0.28;
  const noise = new Noise2D(options.seed ?? 99);
  const rand = mulberry32((options.seed ?? 99) + 7);

  const colorCanvas = document.createElement('canvas');
  const bumpCanvas = document.createElement('canvas');
  const roughCanvas = document.createElement('canvas');
  colorCanvas.width = bumpCanvas.width = roughCanvas.width = size;
  colorCanvas.height = bumpCanvas.height = roughCanvas.height = size;

  const cCtx = colorCanvas.getContext('2d')!;
  const bCtx = bumpCanvas.getContext('2d')!;
  const rCtx = roughCanvas.getContext('2d')!;

  const cImg = cCtx.createImageData(size, size);
  const bImg = bCtx.createImageData(size, size);
  const rImg = rCtx.createImageData(size, size);

  const [br, bg, bb] = options.baseColor;
  const [ar, ag, ab] = options.accentColor;

  for (let y = 0; y < size; y++) {
    const ny = y / size;
    const streak = (rand() - 0.5) * 0.08;
    for (let x = 0; x < size; x++) {
      const nx = x / size;
      const slate = noise.fbm(nx * 6, ny * 6, 4);
      const brushed = noise.value(nx * 4, ny * 110) * 0.14 + streak;
      const mix = Math.min(1, Math.max(0, slate * 0.75 + brushed));

      const r = br + (ar - br) * mix;
      const g = bg + (ag - bg) * mix;
      const b = bb + (ab - bb) * mix;

      const idx = (y * size + x) * 4;
      cImg.data[idx] = Math.min(255, Math.max(0, r));
      cImg.data[idx + 1] = Math.min(255, Math.max(0, g));
      cImg.data[idx + 2] = Math.min(255, Math.max(0, b));
      cImg.data[idx + 3] = 255;

      const h = Math.round(Math.min(255, Math.max(0, (0.5 + slate * 0.25 + brushed * 0.4) * 255)));
      bImg.data[idx] = bImg.data[idx + 1] = bImg.data[idx + 2] = h;
      bImg.data[idx + 3] = 255;

      const rv = Math.round(Math.min(1, Math.max(0.12, baseRoughness + (1 - slate) * 0.18)) * 255);
      rImg.data[idx] = rImg.data[idx + 1] = rImg.data[idx + 2] = rv;
      rImg.data[idx + 3] = 255;
    }
  }

  cCtx.putImageData(cImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);

  return {
    map: configureTexture(colorCanvas, true),
    bumpMap: configureTexture(bumpCanvas, false),
    roughnessMap: configureTexture(roughCanvas, false),
  };
}

/**
 * Generates baize felt texture for piece bases and captured-piece trays.
 */
export function createFeltTexture(hexColor: string, seed = 202): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const rand = mulberry32(seed);

  ctx.fillStyle = hexColor;
  ctx.fillRect(0, 0, size, size);

  // Subtle woven wool fibers
  for (let i = 0; i < 4500; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const len = 2 + rand() * 5;
    const ang = rand() * Math.PI * 2;
    const bright = rand() > 0.5;
    ctx.strokeStyle = bright ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.08)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(ang) * len, y + Math.sin(ang) * len);
    ctx.stroke();
  }

  return configureTexture(canvas, true, 3, 3);
}

/**
 * Soft radial contact shadow (ambient occlusion) texture placed gently under each piece.
 */
export function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0, 'rgba(0, 0, 0, 0.58)');
  grad.addColorStop(0.55, 'rgba(0, 0, 0, 0.28)');
  grad.addColorStop(0.82, 'rgba(0, 0, 0, 0.07)');
  grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates an engraved coordinate character texture for board border plaques.
 */
export function createCoordinateTexture(label: string, colorHex: string): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  ctx.clearRect(0, 0, size, size);

  ctx.font = '700 74px "Cormorant Garamond", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.lineWidth = 6;
  ctx.strokeStyle = 'rgba(8, 6, 4, 0.72)';
  ctx.strokeText(label, size / 2, size / 2 + 2);
  ctx.fillStyle = colorHex;
  ctx.fillText(label, size / 2, size / 2 + 2);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Soft glowing check aura texture for king-in-check feedback.
 */
export function createRadialGlowTexture(innerRgba: string, outerRgba: string): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 6, size / 2, size / 2, size / 2);
  grad.addColorStop(0, innerRgba);
  grad.addColorStop(0.55, outerRgba);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
