import * as THREE from 'three';
import type { PieceColor, PieceType } from './types';

interface PieceGeometryTemplate {
  parts: Array<{
    geometry: THREE.BufferGeometry;
    role?: 'body' | 'bishopCap';
    position?: [number, number, number];
    rotation?: [number, number, number];
    scale?: [number, number, number];
  }>;
  accentParts: Array<{
    geometry: THREE.BufferGeometry;
    position?: [number, number, number];
  }>;
  feltRadius: number;
  height: number;
}

const ringGeoCache = new Map<string, THREE.TorusGeometry>();

function getAccentRingGeo(radius: number, tube: number): THREE.TorusGeometry {
  const key = `${Math.round(radius * 1000)}_${Math.round(tube * 1000)}`;
  let geo = ringGeoCache.get(key);
  if (!geo) {
    geo = new THREE.TorusGeometry(radius, tube, 16, 56);
    geo.rotateX(Math.PI / 2);
    geo.computeVertexNormals();
    ringGeoCache.set(key, geo);
  }
  return geo;
}

function makeAccentRings(
  baseR: number,
  collarY: number,
  collarR: number,
  upperRing?: { y: number; r: number; tube?: number }
): PieceGeometryTemplate['accentParts'] {
  const rings: PieceGeometryTemplate['accentParts'] = [
    { geometry: getAccentRingGeo(baseR * 1.005, 0.016), position: [0, 0.045, 0] },
    { geometry: getAccentRingGeo(collarR, 0.015), position: [0, collarY, 0] },
  ];
  if (upperRing) {
    rings.push({
      geometry: getAccentRingGeo(upperRing.r, upperRing.tube ?? 0.012),
      position: [0, upperRing.y, 0],
    });
  }
  return rings;
}

const templateCache = new Map<PieceType, PieceGeometryTemplate>();

/**
 * Writes high-definition multi-scale per-vertex crevice ambient occlusion colors
 * so turned collars, scotias, flutes, overhangs, and carved details read sharply.
 */
function applyVertexCreviceAO(
  geo: THREE.BufferGeometry,
  options?: {
    lathePts?: THREE.Vector2[];
    baseYOffset?: number;
    extraDarken?: Float32Array;
  }
): void {
  const pos = geo.attributes.position;
  const norm = geo.attributes.normal;
  const colors = new Float32Array(pos.count * 3);
  const lathePts = options?.lathePts;
  const ptsLen = lathePts ? lathePts.length : 0;
  const baseYOffset = options?.baseYOffset ?? 0;
  const extraDarken = options?.extraDarken;

  for (let i = 0; i < pos.count; i++) {
    const worldY = pos.getY(i) + baseYOffset;
    const ny = norm ? norm.getY(i) : 0;

    // 1. Crisp downward-facing overhang & under-collar shading
    let darken = Math.max(0, -ny) * 0.5;

    // 2. Multi-span lathe radial concavity darkening (collars, scotias, neck rings)
    if (lathePts && ptsLen > 4) {
      const k = i % ptsLen;
      const rCurr = lathePts[k].x;
      const rPrev1 = lathePts[Math.max(0, k - 1)].x;
      const rNext1 = lathePts[Math.min(ptsLen - 1, k + 1)].x;
      const rPrev3 = lathePts[Math.max(0, k - 3)].x;
      const rNext3 = lathePts[Math.min(ptsLen - 1, k + 3)].x;
      const fineConcavity = Math.max(0, (rPrev1 + rNext1) * 0.5 - rCurr);
      const broadConcavity = Math.max(0, (rPrev3 + rNext3) * 0.5 - rCurr);
      darken += Math.min(0.56, fineConcavity * 5.0 + broadConcavity * 2.8);
    }

    // 3. Base contact rim grounding near the felt pad
    if (worldY < 0.14) {
      darken += (1 - Math.max(0, worldY) / 0.14) * 0.2;
    }

    // 4. Localized carved groove darkening (flutes, Bishop miter cleft, mane & facial creases)
    if (extraDarken && i < extraDarken.length) {
      darken += extraDarken[i];
    }

    const ao = Math.max(0.28, Math.min(1.0, 1.0 - darken));
    const cIdx = i * 3;
    colors[cIdx] = ao;
    colors[cIdx + 1] = ao;
    colors[cIdx + 2] = ao;
  }

  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
}

/**
 * Helper to create a smooth LatheGeometry from [radius, y] profile points.
 * Uses spline interpolation between control knots for fluid organic curves.
 */
function createTurnedLathe(
  profile: Array<[number, number]>,
  segments = 56,
  subdivide = false
): { geo: THREE.BufferGeometry; pts: THREE.Vector2[] } {
  let pts = profile.map(([r, y]) => new THREE.Vector2(Math.max(0.0005, r), y));
  if (subdivide && pts.length > 3) {
    const curve = new THREE.SplineCurve(pts);
    pts = curve.getPoints(pts.length * 3);
    pts.forEach((p) => {
      if (p.x < 0.0005) p.x = 0.0005;
    });
  }
  const geo = new THREE.LatheGeometry(pts, segments);
  geo.computeVertexNormals();
  applyVertexCreviceAO(geo, { lathePts: pts });
  return { geo, pts };
}

/**
 * Standard luxury Staunton weighted pedestal base profile (original slender proportions).
 */
function stauntonBaseProfile(baseR: number): Array<[number, number]> {
  return [
    [0.001, 0.024],
    [baseR * 0.96, 0.024],
    [baseR, 0.042],
    [baseR, 0.095],
    [baseR * 0.96, 0.125],
    [baseR * 0.86, 0.155],
    [baseR * 0.89, 0.178], // subtle lower torus molding
    [baseR * 0.85, 0.205],
    [baseR * 0.72, 0.255], // concave scotia
    [baseR * 0.65, 0.305],
  ];
}

function buildPawnTemplate(): PieceGeometryTemplate {
  const r = 0.285;
  const profile: Array<[number, number]> = [
    ...stauntonBaseProfile(r),
    [r * 0.56, 0.37],
    [r * 0.44, 0.5],
    [r * 0.37, 0.61],
    [r * 0.52, 0.65], // crisp Staunton collar
    [r * 0.55, 0.675],
    [r * 0.46, 0.705],
    [r * 0.34, 0.73],
    // Smooth spherical finial head integrated into lathe
    [r * 0.48, 0.77],
    [r * 0.57, 0.835],
    [r * 0.56, 0.9],
    [r * 0.46, 0.96],
    [r * 0.28, 1.005],
    [0.001, 1.022],
  ];

  return {
    parts: [{ geometry: createTurnedLathe(profile, 56).geo }],
    accentParts: makeAccentRings(r, 0.675, r * 0.555),
    feltRadius: r * 0.93,
    height: 1.022,
  };
}

function buildRookTemplate(): PieceGeometryTemplate {
  const r = 0.325;
  // Original slender tower body with hollow recessed parapet at top
  const towerProfile: Array<[number, number]> = [
    ...stauntonBaseProfile(r),
    [r * 0.62, 0.36],
    [r * 0.56, 0.46],
    [r * 0.51, 0.64],
    [r * 0.48, 0.82],
    [r * 0.53, 0.87], // neck ring
    [r * 0.5, 0.905],
    [r * 0.68, 0.955], // flared corbel turret
    [r * 0.74, 0.99],
    [r * 0.74, 1.075], // outer parapet rim
    [r * 0.54, 1.075], // inner lip
    [r * 0.52, 0.99], // recessed turret roof
    [0.001, 0.99],
  ];

  const { geo: towerGeo, pts: towerPts } = createTurnedLathe(towerProfile, 60);
  // Crisp vertical masonry fluting with groove AO for sharper column definition
  const tPos = towerGeo.attributes.position;
  const fluteDarken = new Float32Array(tPos.count);
  for (let i = 0; i < tPos.count; i++) {
    const x = tPos.getX(i);
    const y = tPos.getY(i);
    const z = tPos.getZ(i);
    if (y > 0.4 && y < 0.84) {
      const fade = Math.min(1, (y - 0.4) / 0.05) * Math.min(1, (0.84 - y) / 0.05);
      const theta = Math.atan2(z, x);
      const groove = Math.pow(Math.sin(theta * 6), 2) * fade;
      const flute = 1 - 0.044 * groove;
      tPos.setX(i, x * flute);
      tPos.setZ(i, z * flute);
      fluteDarken[i] = groove * 0.28;
    }
  }
  towerGeo.computeVertexNormals();
  applyVertexCreviceAO(towerGeo, { lathePts: towerPts, extraDarken: fluteDarken });

  const parts: PieceGeometryTemplate['parts'] = [{ geometry: towerGeo }];

  // 6 sculpted crenellated battlements (merlons) around the turret parapet
  const merlonCount = 6;
  const outerR = r * 0.74;
  const innerR = r * 0.535;
  const arcHalf = (Math.PI / merlonCount) * 0.5;

  const merlonShape = new THREE.Shape();
  merlonShape.absarc(0, 0, outerR, -arcHalf, arcHalf, false);
  merlonShape.absarc(0, 0, innerR, arcHalf, -arcHalf, true);
  merlonShape.closePath();

  const merlonGeo = new THREE.ExtrudeGeometry(merlonShape, {
    depth: 0.145,
    bevelEnabled: true,
    bevelThickness: 0.012,
    bevelSize: 0.008,
    bevelSegments: 3,
    curveSegments: 12,
  });
  merlonGeo.rotateX(-Math.PI / 2);
  merlonGeo.computeVertexNormals();
  applyVertexCreviceAO(merlonGeo, { baseYOffset: 1.065 });

  for (let i = 0; i < merlonCount; i++) {
    const angle = (i / merlonCount) * Math.PI * 2;
    parts.push({
      geometry: merlonGeo,
      position: [0, 1.065, 0],
      rotation: [0, angle, 0],
    });
  }

  return {
    parts,
    accentParts: makeAccentRings(r, 0.87, r * 0.54, { y: 0.99, r: r * 0.742, tube: 0.011 }),
    feltRadius: r * 0.93,
    height: 1.22,
  };
}

function buildKnightTemplate(): PieceGeometryTemplate {
  const r = 0.33;
  // Original slender Staunton pedestal & waist collar
  const baseProfile: Array<[number, number]> = [
    ...stauntonBaseProfile(r),
    [r * 0.5, 0.345],
    [r * 0.44, 0.38],
    [0.001, 0.385],
  ];

  // Original elongated, slender-waisted Staunton horse head & arched neck profile
  const head = new THREE.Shape();
  head.moveTo(0.078, 0.0);
  head.bezierCurveTo(0.108, 0.14, 0.108, 0.26, 0.086, 0.36);
  head.bezierCurveTo(0.08, 0.43, 0.12, 0.47, 0.175, 0.445);
  head.bezierCurveTo(0.23, 0.42, 0.275, 0.39, 0.305, 0.405);
  head.bezierCurveTo(0.34, 0.425, 0.355, 0.47, 0.335, 0.525);
  head.bezierCurveTo(0.30, 0.59, 0.22, 0.675, 0.155, 0.745);
  head.bezierCurveTo(0.115, 0.795, 0.065, 0.845, 0.015, 0.855);
  head.bezierCurveTo(-0.075, 0.85, -0.175, 0.76, -0.215, 0.62);
  head.bezierCurveTo(-0.24, 0.47, -0.195, 0.27, -0.128, 0.12);
  head.bezierCurveTo(-0.102, 0.055, -0.09, 0.02, -0.082, 0.0);
  head.closePath();

  const extrudeDepth = 0.115;
  const headGeo = new THREE.ExtrudeGeometry(head, {
    depth: extrudeDepth,
    bevelEnabled: true,
    bevelThickness: 0.078,
    bevelSize: 0.048,
    bevelSegments: 8,
    curveSegments: 30,
  });
  headGeo.translate(0, 0, -extrudeDepth / 2);
  headGeo.rotateY(Math.PI / 2);

  // Original slender taper + crisp jaw/neck/bridle contour AO for sharper facial definition
  const pos = headGeo.attributes.position;
  const headDarken = new Float32Array(pos.count);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const forwardFactor = Math.max(0, -z / 0.38);
    const heightFactor = Math.max(0, y / 0.86);
    const widthScale = 1.0 - forwardFactor * 0.34 - heightFactor * 0.16;
    const basePinch = 1.0 - Math.pow(Math.max(0, 1.0 - Math.max(0, y) / 0.36), 1.45) * 0.38;
    pos.setX(i, x * Math.max(0.38, widthScale * basePinch));

    // Carved jaw-to-neck crease & muzzle groove shading
    const jawGroove = Math.exp(-Math.pow((y - 0.45) / 0.075, 2) - Math.pow((z + 0.11) / 0.085, 2));
    const mouthNotch = Math.exp(-Math.pow((y - 0.43) / 0.04, 2) - Math.pow((z + 0.31) / 0.04, 2));
    headDarken[i] = jawGroove * 0.26 + mouthNotch * 0.28;
  }
  headGeo.scale(0.93, 1.16, 1.1);
  headGeo.computeVertexNormals();
  applyVertexCreviceAO(headGeo, { baseYOffset: 0.335, extraDarken: headDarken });

  // Original slender dorsal mane crest with crisp carved lock ridges
  const mane = new THREE.Shape();
  mane.moveTo(-0.088, 0.07);
  mane.bezierCurveTo(-0.165, 0.24, -0.226, 0.48, -0.198, 0.64);
  mane.bezierCurveTo(-0.16, 0.77, -0.07, 0.84, 0.0, 0.84);
  mane.bezierCurveTo(-0.06, 0.79, -0.12, 0.70, -0.15, 0.58);
  mane.bezierCurveTo(-0.162, 0.43, -0.12, 0.24, -0.062, 0.07);
  mane.closePath();

  const maneGeo = new THREE.ExtrudeGeometry(mane, {
    depth: 0.032,
    bevelEnabled: true,
    bevelThickness: 0.018,
    bevelSize: 0.014,
    bevelSegments: 5,
    curveSegments: 24,
  });
  maneGeo.translate(0, 0, -0.016);
  maneGeo.rotateY(Math.PI / 2);
  const mPos = maneGeo.attributes.position;
  const maneDarken = new Float32Array(mPos.count);
  for (let i = 0; i < mPos.count; i++) {
    const my = mPos.getY(i);
    const wave = Math.pow(Math.sin(my * 28), 2);
    mPos.setX(i, mPos.getX(i) * (1 - wave * 0.14));
    maneDarken[i] = wave * 0.32;
  }
  maneGeo.scale(0.93, 1.16, 1.1);
  maneGeo.computeVertexNormals();
  applyVertexCreviceAO(maneGeo, { baseYOffset: 0.335, extraDarken: maneDarken });

  // Original small perched twin ears
  const earGeo = new THREE.ConeGeometry(0.052, 0.175, 18);
  earGeo.scale(0.75, 1.0, 1.12);
  earGeo.computeVertexNormals();
  applyVertexCreviceAO(earGeo, { baseYOffset: 1.425 });

  // Original cheek/brow boss + sharper eye socket & nostril shading + contrasting eye pupil
  const cheekGeo = new THREE.SphereGeometry(0.058, 16, 14);
  cheekGeo.scale(0.55, 0.85, 1.15);
  cheekGeo.computeVertexNormals();
  applyVertexCreviceAO(cheekGeo, { baseYOffset: 1.037 });

  const eyeGeo = new THREE.SphereGeometry(0.02, 12, 10);
  eyeGeo.computeVertexNormals();
  const eyeDarken = new Float32Array(eyeGeo.attributes.position.count).fill(0.36);
  applyVertexCreviceAO(eyeGeo, { baseYOffset: 1.095, extraDarken: eyeDarken });

  const eyePupilGeo = new THREE.SphereGeometry(0.014, 10, 8);
  eyePupilGeo.computeVertexNormals();

  const nostrilGeo = new THREE.SphereGeometry(0.018, 10, 8);
  nostrilGeo.scale(0.7, 0.9, 1.25);
  nostrilGeo.computeVertexNormals();
  const nostrilDarken = new Float32Array(nostrilGeo.attributes.position.count).fill(0.34);
  applyVertexCreviceAO(nostrilGeo, { baseYOffset: 0.845, extraDarken: nostrilDarken });

  const accentParts = makeAccentRings(r, 0.345, r * 0.51);
  accentParts.push(
    { geometry: eyePupilGeo, position: [-0.06, 1.096, -0.143] },
    { geometry: eyePupilGeo, position: [0.06, 1.096, -0.143] }
  );

  return {
    parts: [
      { geometry: createTurnedLathe(baseProfile, 56).geo },
      { geometry: headGeo, position: [0, 0.335, 0.025] },
      { geometry: maneGeo, position: [0, 0.335, 0.047] },
      {
        geometry: earGeo,
        position: [-0.063, 1.425, -0.008],
        rotation: [-0.26, 0.18, 0.2],
      },
      {
        geometry: earGeo,
        position: [0.063, 1.425, -0.008],
        rotation: [-0.26, -0.18, -0.2],
      },
      {
        geometry: cheekGeo,
        position: [-0.048, 1.037, -0.118],
        rotation: [0.25, 0.15, 0],
      },
      {
        geometry: cheekGeo,
        position: [0.048, 1.037, -0.118],
        rotation: [0.25, -0.15, 0],
      },
      { geometry: eyeGeo, position: [-0.056, 1.095, -0.14] },
      { geometry: eyeGeo, position: [0.056, 1.095, -0.14] },
      { geometry: nostrilGeo, position: [-0.034, 0.845, -0.325] },
      { geometry: nostrilGeo, position: [0.034, 0.845, -0.325] },
    ],
    accentParts,
    feltRadius: r * 0.93,
    height: 1.52,
  };
}

function buildBishopTemplate(): PieceGeometryTemplate {
  const r = 0.335;

  // Sharply defined diagonal Staunton miter cleft
  const carveMiterCleft = (geo: THREE.BufferGeometry, pts: THREE.Vector2[]) => {
    const pos = geo.attributes.position;
    const cleftDarken = new Float32Array(pos.count);
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      const z = pos.getZ(i);

      if (y > 1.03 && y < 1.37 && x > -0.04) {
        const planeDist = Math.abs(y - 1.18 - (x - 0.04) * 0.85);
        if (planeDist < 0.06 && x > 0.008) {
          const depth = Math.cos((planeDist / 0.06) * (Math.PI / 2));
          const radial = Math.sqrt(x * x + z * z);
          if (radial > 0.04) {
            const inset = Math.min(0.75, depth * 0.72 * Math.min(1, x / 0.08));
            pos.setX(i, x * (1 - inset));
            pos.setZ(i, z * (1 - inset * 0.48));
            cleftDarken[i] = inset * 0.78;
          }
        }
      }
    }
    geo.computeVertexNormals();
    applyVertexCreviceAO(geo, { lathePts: pts, extraDarken: cleftDarken });
  };

  // Original slender stem, double collar, and ovoid miter dome
  const bodyProfile: Array<[number, number]> = [
    ...stauntonBaseProfile(r),
    [r * 0.56, 0.38],
    [r * 0.44, 0.56],
    [r * 0.36, 0.74],
    [r * 0.34, 0.83],
    // Pronounced double Staunton collar
    [r * 0.54, 0.87],
    [r * 0.56, 0.895],
    [r * 0.42, 0.925],
    [r * 0.46, 0.955],
    [r * 0.36, 0.985],
    // Classic full ovoid miter dome
    [r * 0.52, 1.04],
    [r * 0.62, 1.115],
    [r * 0.6, 1.19],
    [r * 0.5, 1.265],
    [r * 0.34, 1.335],
    [r * 0.14, 1.385],
    [r * 0.1, 1.405],
    [0.001, 1.405],
  ];

  // Just the finial knop orb tip at the peak (rendered in cardinal dark red)
  const tipProfile: Array<[number, number]> = [
    [0.001, 1.402],
    [r * 0.1, 1.402],
    [r * 0.19, 1.438],
    [r * 0.19, 1.478],
    [r * 0.12, 1.508],
    [0.001, 1.522],
  ];

  const { geo: bodyGeo, pts: bodyPts } = createTurnedLathe(bodyProfile, 64);
  carveMiterCleft(bodyGeo, bodyPts);
  const tipGeo = createTurnedLathe(tipProfile, 52).geo;

  return {
    parts: [
      { geometry: bodyGeo, role: 'body' },
      { geometry: tipGeo, role: 'bishopCap' },
    ],
    accentParts: makeAccentRings(r, 0.895, r * 0.565),
    feltRadius: r * 0.93,
    height: 1.522,
  };
}

function buildQueenTemplate(): PieceGeometryTemplate {
  const r = 0.355;
  const profile: Array<[number, number]> = [
    ...stauntonBaseProfile(r),
    [r * 0.60, 0.39],
    [r * 0.48, 0.58],
    [r * 0.39, 0.80],
    [r * 0.35, 0.97],
    // Ornate Staunton Queen double collar
    [r * 0.55, 1.02],
    [r * 0.58, 1.05],
    [r * 0.43, 1.085],
    [r * 0.48, 1.115],
    [r * 0.38, 1.155],
    // Flaring coronet chalice
    [r * 0.48, 1.24],
    [r * 0.61, 1.35],
    [r * 0.67, 1.435],
    [r * 0.63, 1.465],
    [r * 0.46, 1.465],
    // Domed inner cushion inside coronet
    [r * 0.42, 1.51],
    [r * 0.30, 1.555],
    [r * 0.14, 1.58],
    [r * 0.11, 1.598],
    // Top finial orb
    [r * 0.19, 1.635],
    [r * 0.19, 1.675],
    [r * 0.11, 1.71],
    [0.001, 1.725],
  ];

  const { geo: bodyGeo, pts: bodyPts } = createTurnedLathe(profile, 64);
  // Crisp inward scalloped fluting along the coronet chalice for higher crown definition
  const qPos = bodyGeo.attributes.position;
  const qDarken = new Float32Array(qPos.count);
  for (let i = 0; i < qPos.count; i++) {
    const x = qPos.getX(i);
    const y = qPos.getY(i);
    const z = qPos.getZ(i);
    if (y > 1.19 && y < 1.44) {
      const fade = Math.min(1, (y - 1.19) / 0.06) * Math.min(1, (1.44 - y) / 0.05);
      const theta = Math.atan2(z, x);
      const scallop = Math.pow(Math.sin(theta * 4), 2) * fade;
      const scale = 1 - 0.032 * scallop;
      qPos.setX(i, x * scale);
      qPos.setZ(i, z * scale);
      qDarken[i] = scallop * 0.24;
    }
  }
  bodyGeo.computeVertexNormals();
  applyVertexCreviceAO(bodyGeo, { lathePts: bodyPts, extraDarken: qDarken });

  const queenVelvetGeo = new THREE.SphereGeometry(r * 0.4, 28, 18);
  queenVelvetGeo.scale(1, 0.42, 1);
  queenVelvetGeo.computeVertexNormals();
  applyVertexCreviceAO(queenVelvetGeo, { baseYOffset: 1.485 });

  const parts: PieceGeometryTemplate['parts'] = [
    { geometry: bodyGeo },
    { geometry: queenVelvetGeo, position: [0, 1.485, 0], role: 'bishopCap' },
  ];

  // 8 scalloped coronet points each topped with a bold pearl sphere
  const pointCount = 8;
  const crownR = r * 0.635;
  const prongGeo = new THREE.ConeGeometry(0.05, 0.145, 14);
  prongGeo.computeVertexNormals();
  applyVertexCreviceAO(prongGeo, { baseYOffset: 1.505 });
  const pearlGeo = new THREE.SphereGeometry(0.042, 16, 14);
  pearlGeo.computeVertexNormals();
  applyVertexCreviceAO(pearlGeo, { baseYOffset: 1.58 });

  for (let i = 0; i < pointCount; i++) {
    const angle = (i / pointCount) * Math.PI * 2;
    const px = Math.cos(angle) * crownR;
    const pz = Math.sin(angle) * crownR;

    parts.push({
      geometry: prongGeo,
      position: [px, 1.505, pz],
      rotation: [Math.sin(angle) * 0.2, 0, -Math.cos(angle) * 0.2],
    });
    parts.push({
      geometry: pearlGeo,
      position: [Math.cos(angle) * (crownR + 0.018), 1.58, Math.sin(angle) * (crownR + 0.018)],
    });
  }

  return {
    parts,
    accentParts: makeAccentRings(r, 1.05, r * 0.585, { y: 1.435, r: r * 0.672, tube: 0.011 }),
    feltRadius: r * 0.93,
    height: 1.74,
  };
}

function buildKingTemplate(): PieceGeometryTemplate {
  const r = 0.375;
  const profile: Array<[number, number]> = [
    ...stauntonBaseProfile(r),
    [r * 0.62, 0.41],
    [r * 0.50, 0.64],
    [r * 0.41, 0.88],
    [r * 0.37, 1.07],
    // Royal double collar
    [r * 0.58, 1.125],
    [r * 0.61, 1.16],
    [r * 0.46, 1.195],
    [r * 0.52, 1.23],
    [r * 0.41, 1.27],
    // Sweeping imperial crown
    [r * 0.51, 1.36],
    [r * 0.64, 1.49],
    [r * 0.69, 1.58],
    [r * 0.65, 1.635],
    [r * 0.48, 1.675],
    [r * 0.25, 1.70],
    [r * 0.14, 1.715],
    // Small cushion collar beneath cross
    [r * 0.18, 1.738],
    [r * 0.13, 1.76],
    [0.001, 1.765],
  ];

  const { geo: bodyGeo, pts: bodyPts } = createTurnedLathe(profile, 64);
  // Crisp inward 8-panel imperial crown fluting for sharper royal crown definition
  const kPos = bodyGeo.attributes.position;
  const kDarken = new Float32Array(kPos.count);
  for (let i = 0; i < kPos.count; i++) {
    const x = kPos.getX(i);
    const y = kPos.getY(i);
    const z = kPos.getZ(i);
    if (y > 1.3 && y < 1.58) {
      const fade = Math.min(1, (y - 1.3) / 0.06) * Math.min(1, (1.58 - y) / 0.05);
      const theta = Math.atan2(z, x);
      const facet = Math.pow(Math.sin(theta * 4), 2) * fade;
      const scale = 1 - 0.028 * facet;
      kPos.setX(i, x * scale);
      kPos.setZ(i, z * scale);
      kDarken[i] = facet * 0.22;
    }
  }
  bodyGeo.computeVertexNormals();
  applyVertexCreviceAO(bodyGeo, { lathePts: bodyPts, extraDarken: kDarken });

  // Original Staunton Cross finial at the apex
  const crossShape = new THREE.Shape();
  const armW = 0.052;
  const armH = 0.175;
  const barW = 0.145;
  const barY = 0.155;
  const barHalfH = 0.046;

  crossShape.moveTo(-armW * 0.85, 0);
  crossShape.lineTo(armW * 0.85, 0);
  crossShape.lineTo(armW * 0.72, barY - barHalfH);
  crossShape.lineTo(barW, barY - barHalfH * 1.15);
  crossShape.lineTo(barW, barY + barHalfH * 1.15);
  crossShape.lineTo(armW * 0.72, barY + barHalfH);
  crossShape.lineTo(armW * 0.95, barY + armH);
  crossShape.lineTo(-armW * 0.95, barY + armH);
  crossShape.lineTo(-armW * 0.72, barY + barHalfH);
  crossShape.lineTo(-barW, barY + barHalfH * 1.15);
  crossShape.lineTo(-barW, barY - barHalfH * 1.15);
  crossShape.lineTo(-armW * 0.72, barY - barHalfH);
  crossShape.closePath();

  const crossDepth = 0.062;
  const crossGeo = new THREE.ExtrudeGeometry(crossShape, {
    depth: crossDepth,
    bevelEnabled: true,
    bevelThickness: 0.014,
    bevelSize: 0.009,
    bevelSegments: 3,
  });
  crossGeo.translate(0, 0, -crossDepth / 2);
  crossGeo.computeVertexNormals();
  applyVertexCreviceAO(crossGeo, { baseYOffset: 1.745 });

  const kingVelvetGeo = new THREE.SphereGeometry(r * 0.46, 28, 18);
  kingVelvetGeo.scale(1, 0.44, 1);
  kingVelvetGeo.computeVertexNormals();
  applyVertexCreviceAO(kingVelvetGeo, { baseYOffset: 1.635 });

  return {
    parts: [
      { geometry: bodyGeo },
      { geometry: kingVelvetGeo, position: [0, 1.635, 0], role: 'bishopCap' },
      { geometry: crossGeo, position: [0, 1.745, 0] },
    ],
    accentParts: makeAccentRings(r, 1.16, r * 0.615, { y: 1.58, r: r * 0.692, tube: 0.012 }),
    feltRadius: r * 0.93,
    height: 2.08,
  };
}

export function getPieceTemplate(type: PieceType): PieceGeometryTemplate {
  let tpl = templateCache.get(type);
  if (tpl) return tpl;

  switch (type) {
    case 'p':
      tpl = buildPawnTemplate();
      break;
    case 'r':
      tpl = buildRookTemplate();
      break;
    case 'n':
      tpl = buildKnightTemplate();
      break;
    case 'b':
      tpl = buildBishopTemplate();
      break;
    case 'q':
      tpl = buildQueenTemplate();
      break;
    case 'k':
      tpl = buildKingTemplate();
      break;
  }

  templateCache.set(type, tpl);
  return tpl;
}

const feltGeoCache = new Map<number, THREE.CylinderGeometry>();

function getFeltGeometry(radius: number): THREE.CylinderGeometry {
  const key = Math.round(radius * 1000);
  let geo = feltGeoCache.get(key);
  if (!geo) {
    geo = new THREE.CylinderGeometry(radius, radius * 0.98, 0.026, 36);
    geo.translate(0, 0.013, 0);
    feltGeoCache.set(key, geo);
  }
  return geo;
}

/**
 * Instantiates a complete 3D Staunton piece mesh group with weighted felt pad.
 */
export function createPieceGroup(
  type: PieceType,
  color: PieceColor,
  bodyMaterial: THREE.Material,
  feltMaterial: THREE.Material,
  accentMaterial?: THREE.Material,
  bishopCapMaterial?: THREE.Material
): THREE.Group {
  const tpl = getPieceTemplate(type);
  const group = new THREE.Group();
  group.userData = { pieceType: type, pieceColor: color };

  // Baize felt base pad
  const feltMesh = new THREE.Mesh(getFeltGeometry(tpl.feltRadius), feltMaterial);
  feltMesh.name = 'felt';
  feltMesh.castShadow = false;
  feltMesh.receiveShadow = false;
  group.add(feltMesh);

  // Sculpted body parts (supports dark red Bishop miter cap)
  for (const part of tpl.parts) {
    const isBishopCap = part.role === 'bishopCap';
    const mat = isBishopCap ? bishopCapMaterial ?? bodyMaterial : bodyMaterial;
    const mesh = new THREE.Mesh(part.geometry, mat);
    mesh.name = isBishopCap ? 'bishopCap' : 'body';
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (part.position) mesh.position.set(...part.position);
    if (part.rotation) mesh.rotation.set(...part.rotation);
    if (part.scale) mesh.scale.set(...part.scale);
    group.add(mesh);
  }

  // Crisp contrasting base rim & neck collar trim rings for unmistakable readability
  const ringMat = accentMaterial ?? bodyMaterial;
  for (const part of tpl.accentParts) {
    const mesh = new THREE.Mesh(part.geometry, ringMat);
    mesh.name = 'accent';
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    if (part.position) mesh.position.set(...part.position);
    group.add(mesh);
  }

  // Orient Knights (and Bishop clefts) to face the opponent
  if (color === 'b') {
    group.rotation.y = Math.PI;
  }

  return group;
}
