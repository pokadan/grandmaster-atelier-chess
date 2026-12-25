import * as THREE from 'three';
import { ThemeId } from './types';
import {
  createBrushedStoneTextures,
  createFeltTexture,
  createWoodTextures,
} from './textures';

export interface ThemeMaterialBundle {
  id: ThemeId;
  name: string;
  subtitle: string;
  audioMaterial: 'wood' | 'marble' | 'metal';
  backgroundHex: number;
  fogHex: number;
  keyLightColor: number;
  keyLightIntensity: number;
  fillLightColor: number;
  rimLightColor: number;
  rimLightIntensity: number;
  coordColor: string;
  lightSquareMat: THREE.MeshPhysicalMaterial;
  darkSquareMat: THREE.MeshPhysicalMaterial;
  frameMat: THREE.MeshPhysicalMaterial;
  inlayMat: THREE.MeshStandardMaterial;
  tableMat: THREE.MeshStandardMaterial;
  trayFeltMat: THREE.MeshStandardMaterial;
  pieceFeltMat: THREE.MeshStandardMaterial;
  whitePieceMat: THREE.MeshPhysicalMaterial;
  blackPieceMat: THREE.MeshPhysicalMaterial;
  whiteAccentMat: THREE.MeshStandardMaterial;
  blackAccentMat: THREE.MeshStandardMaterial;
  bishopCapMat: THREE.MeshPhysicalMaterial;
  highlightAccent: number;
  lastMoveAccent: number;
}

const themeCache = new Map<ThemeId, ThemeMaterialBundle>();

let sharedBishopCapMat: THREE.MeshPhysicalMaterial | null = null;
function getBishopCapMaterial(): THREE.MeshPhysicalMaterial {
  if (!sharedBishopCapMat) {
    sharedBishopCapMat = new THREE.MeshPhysicalMaterial({
      color: 0x731620,
      roughness: 0.48,
      metalness: 0.06,
      clearcoat: 0.08,
      clearcoatRoughness: 0.35,
      vertexColors: true,
    });
  }
  return sharedBishopCapMat;
}

export function getThemeBundle(id: ThemeId): ThemeMaterialBundle {
  const cached = themeCache.get(id);
  if (cached) return cached;

  let bundle: ThemeMaterialBundle;

  if (id === 'walnut') {
    const mapleTex = createWoodTextures({
      baseColor: [214, 204, 188],
      grainColor: [190, 178, 160],
      highlightColor: [228, 220, 206],
      ringScale: 10,
      poreStrength: 0.07,
      baseRoughness: 0.48,
      seed: 11,
    });
    const walnutTex = createWoodTextures({
      baseColor: [96, 60, 36],
      grainColor: [64, 38, 22],
      highlightColor: [118, 76, 46],
      ringScale: 13,
      poreStrength: 0.14,
      baseRoughness: 0.46,
      seed: 29,
    });
    const frameTex = createWoodTextures({
      baseColor: [64, 37, 22],
      grainColor: [38, 20, 12],
      highlightColor: [88, 52, 31],
      ringScale: 16,
      poreStrength: 0.18,
      baseRoughness: 0.25,
      seed: 43,
    });
    const tableTex = createWoodTextures({
      baseColor: [42, 28, 21],
      grainColor: [24, 15, 11],
      highlightColor: [56, 38, 28],
      ringScale: 20,
      poreStrength: 0.18,
      baseRoughness: 0.56,
      seed: 67,
    });
    tableTex.map.repeat.set(3, 3);
    tableTex.bumpMap.repeat.set(3, 3);
    tableTex.roughnessMap.repeat.set(3, 3);

    // Rich Antiqued Golden-Amber Boxwood for White & Satin Ebonized Charcoal for Black
    const boxwoodTex = createWoodTextures({
      baseColor: [226, 178, 82],
      grainColor: [188, 138, 48],
      highlightColor: [242, 200, 108],
      ringScale: 10,
      poreStrength: 0.1,
      baseRoughness: 0.46,
      seed: 103,
    });
    const rosewoodTex = createWoodTextures({
      baseColor: [52, 57, 68],
      grainColor: [30, 34, 42],
      highlightColor: [82, 90, 106],
      ringScale: 14,
      poreStrength: 0.11,
      baseRoughness: 0.46,
      seed: 137,
    });

    const greenFelt = createFeltTexture('#1c4a35', 202);
    const pieceFelt = createFeltTexture('#1a4a33', 209);

    bundle = {
      id: 'walnut',
      name: 'Walnut & Boxwood',
      subtitle: 'Walnut & Boxwood Staunton',
      audioMaterial: 'wood',
      backgroundHex: 0x120f0d,
      fogHex: 0x120f0d,
      keyLightColor: 0xffcc88,
      keyLightIntensity: 2.55,
      fillLightColor: 0xffcfa0,
      rimLightColor: 0xffb35c,
      rimLightIntensity: 1.45,
      coordColor: '#f0cc7a',
      lightSquareMat: new THREE.MeshPhysicalMaterial({
        map: mapleTex.map,
        bumpMap: mapleTex.bumpMap,
        bumpScale: 0.004,
        roughnessMap: mapleTex.roughnessMap,
        roughness: 0.5,
        metalness: 0.0,
        clearcoat: 0.18,
        clearcoatRoughness: 0.38,
      }),
      darkSquareMat: new THREE.MeshPhysicalMaterial({
        map: walnutTex.map,
        bumpMap: walnutTex.bumpMap,
        bumpScale: 0.005,
        roughnessMap: walnutTex.roughnessMap,
        roughness: 0.5,
        metalness: 0.0,
        clearcoat: 0.18,
        clearcoatRoughness: 0.38,
      }),
      frameMat: new THREE.MeshPhysicalMaterial({
        map: frameTex.map,
        bumpMap: frameTex.bumpMap,
        bumpScale: 0.006,
        roughnessMap: frameTex.roughnessMap,
        roughness: 0.28,
        metalness: 0.02,
        clearcoat: 0.65,
        clearcoatRoughness: 0.18,
      }),
      inlayMat: new THREE.MeshStandardMaterial({
        color: 0xd6b062,
        roughness: 0.28,
        metalness: 0.88,
      }),
      tableMat: new THREE.MeshStandardMaterial({
        map: tableTex.map,
        bumpMap: tableTex.bumpMap,
        bumpScale: 0.008,
        roughnessMap: tableTex.roughnessMap,
        roughness: 0.68,
        metalness: 0.02,
      }),
      trayFeltMat: new THREE.MeshStandardMaterial({
        map: greenFelt,
        roughness: 0.94,
        metalness: 0.0,
      }),
      pieceFeltMat: new THREE.MeshStandardMaterial({
        map: pieceFelt,
        roughness: 0.96,
        metalness: 0.0,
      }),
      whitePieceMat: new THREE.MeshPhysicalMaterial({
        map: boxwoodTex.map,
        bumpMap: boxwoodTex.bumpMap,
        bumpScale: 0.014,
        roughnessMap: boxwoodTex.roughnessMap,
        roughness: 0.46,
        metalness: 0.03,
        sheen: 0.2,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color(0xf5cb76),
        clearcoat: 0.0,
        vertexColors: true,
      }),
      blackPieceMat: new THREE.MeshPhysicalMaterial({
        map: rosewoodTex.map,
        bumpMap: rosewoodTex.bumpMap,
        bumpScale: 0.014,
        roughnessMap: rosewoodTex.roughnessMap,
        roughness: 0.45,
        metalness: 0.14,
        sheen: 0.24,
        sheenRoughness: 0.55,
        sheenColor: new THREE.Color(0x8c99b0),
        clearcoat: 0.0,
        vertexColors: true,
      }),
      whiteAccentMat: new THREE.MeshStandardMaterial({
        color: 0x241810,
        roughness: 0.36,
        metalness: 0.4,
      }),
      blackAccentMat: new THREE.MeshStandardMaterial({
        color: 0xe6c373,
        roughness: 0.32,
        metalness: 0.78,
      }),
      bishopCapMat: getBishopCapMaterial(),
      highlightAccent: 0xe5ba64,
      lastMoveAccent: 0xd9a441,
    };
  } else if (id === 'emerald') {
    // Heritage tournament green-contrast board: muted celadon sage & emerald-sage green squares
    const birchTex = createWoodTextures({
      baseColor: [166, 184, 160],
      grainColor: [144, 164, 138],
      highlightColor: [184, 200, 178],
      ringScale: 10,
      poreStrength: 0.07,
      baseRoughness: 0.56,
      seed: 311,
    });
    const emeraldSquareTex = createWoodTextures({
      baseColor: [68, 114, 82],
      grainColor: [50, 88, 62],
      highlightColor: [86, 134, 98],
      ringScale: 12,
      poreStrength: 0.1,
      baseRoughness: 0.56,
      seed: 419,
    });
    const forestFrameTex = createWoodTextures({
      baseColor: [34, 50, 40],
      grainColor: [20, 32, 25],
      highlightColor: [48, 68, 54],
      ringScale: 16,
      poreStrength: 0.16,
      baseRoughness: 0.36,
      seed: 521,
    });
    const tableTex = createWoodTextures({
      baseColor: [22, 32, 26],
      grainColor: [14, 21, 17],
      highlightColor: [32, 44, 36],
      ringScale: 18,
      poreStrength: 0.14,
      baseRoughness: 0.66,
      seed: 613,
    });
    tableTex.map.repeat.set(3, 3);
    tableTex.bumpMap.repeat.set(3, 3);
    tableTex.roughnessMap.repeat.set(3, 3);

    // Rich Antiqued Golden-Amber Boxwood & sculpted slate-charcoal pieces for vivid contrast on all boards
    const ivoryTex = createWoodTextures({
      baseColor: [226, 178, 82],
      grainColor: [188, 138, 48],
      highlightColor: [242, 200, 108],
      ringScale: 10,
      poreStrength: 0.1,
      baseRoughness: 0.46,
      seed: 709,
    });
    const charcoalTex = createWoodTextures({
      baseColor: [46, 52, 62],
      grainColor: [26, 30, 38],
      highlightColor: [76, 84, 98],
      ringScale: 14,
      poreStrength: 0.1,
      baseRoughness: 0.44,
      seed: 809,
    });

    const bottleGreenFelt = createFeltTexture('#183827', 240);
    const pieceFelt = createFeltTexture('#143022', 244);

    bundle = {
      id: 'emerald',
      name: 'Emerald & Sage',
      subtitle: 'Emerald & Sage Tournament',
      audioMaterial: 'wood',
      backgroundHex: 0x0b120e,
      fogHex: 0x0b120e,
      keyLightColor: 0xffd69e,
      keyLightIntensity: 2.55,
      fillLightColor: 0xffe4c4,
      rimLightColor: 0xffc378,
      rimLightIntensity: 1.5,
      coordColor: '#f2d68a',
      lightSquareMat: new THREE.MeshPhysicalMaterial({
        map: birchTex.map,
        bumpMap: birchTex.bumpMap,
        bumpScale: 0.004,
        roughnessMap: birchTex.roughnessMap,
        roughness: 0.56,
        metalness: 0.0,
        clearcoat: 0.12,
        clearcoatRoughness: 0.42,
      }),
      darkSquareMat: new THREE.MeshPhysicalMaterial({
        map: emeraldSquareTex.map,
        bumpMap: emeraldSquareTex.bumpMap,
        bumpScale: 0.005,
        roughnessMap: emeraldSquareTex.roughnessMap,
        roughness: 0.58,
        metalness: 0.0,
        clearcoat: 0.14,
        clearcoatRoughness: 0.4,
      }),
      frameMat: new THREE.MeshPhysicalMaterial({
        map: forestFrameTex.map,
        bumpMap: forestFrameTex.bumpMap,
        bumpScale: 0.006,
        roughnessMap: forestFrameTex.roughnessMap,
        roughness: 0.38,
        metalness: 0.02,
        clearcoat: 0.32,
        clearcoatRoughness: 0.28,
      }),
      inlayMat: new THREE.MeshStandardMaterial({
        color: 0xdcb86c,
        roughness: 0.26,
        metalness: 0.9,
      }),
      tableMat: new THREE.MeshStandardMaterial({
        map: tableTex.map,
        bumpMap: tableTex.bumpMap,
        bumpScale: 0.006,
        roughnessMap: tableTex.roughnessMap,
        roughness: 0.68,
        metalness: 0.02,
      }),
      trayFeltMat: new THREE.MeshStandardMaterial({
        map: bottleGreenFelt,
        roughness: 0.94,
        metalness: 0.0,
      }),
      pieceFeltMat: new THREE.MeshStandardMaterial({
        map: pieceFelt,
        roughness: 0.96,
        metalness: 0.0,
      }),
      whitePieceMat: new THREE.MeshPhysicalMaterial({
        map: ivoryTex.map,
        bumpMap: ivoryTex.bumpMap,
        bumpScale: 0.014,
        roughnessMap: ivoryTex.roughnessMap,
        roughness: 0.46,
        metalness: 0.03,
        sheen: 0.2,
        sheenRoughness: 0.6,
        sheenColor: new THREE.Color(0xf5cb76),
        clearcoat: 0.0,
        vertexColors: true,
      }),
      blackPieceMat: new THREE.MeshPhysicalMaterial({
        map: charcoalTex.map,
        bumpMap: charcoalTex.bumpMap,
        bumpScale: 0.012,
        roughnessMap: charcoalTex.roughnessMap,
        roughness: 0.44,
        metalness: 0.14,
        sheen: 0.24,
        sheenRoughness: 0.55,
        sheenColor: new THREE.Color(0x8896ad),
        clearcoat: 0.0,
        vertexColors: true,
      }),
      whiteAccentMat: new THREE.MeshStandardMaterial({
        color: 0x1e2822,
        roughness: 0.4,
        metalness: 0.36,
      }),
      blackAccentMat: new THREE.MeshStandardMaterial({
        color: 0xe4c274,
        roughness: 0.36,
        metalness: 0.76,
      }),
      bishopCapMat: getBishopCapMaterial(),
      highlightAccent: 0xf0cc74,
      lastMoveAccent: 0xd9b84c,
    };
  } else {
    // Obsidian & Brushed Brass
    const lightSlateTex = createBrushedStoneTextures({
      baseColor: [98, 102, 112],
      accentColor: [126, 130, 142],
      baseRoughness: 0.34,
      seed: 901,
    });
    const darkObsidianTex = createBrushedStoneTextures({
      baseColor: [24, 26, 32],
      accentColor: [40, 44, 52],
      baseRoughness: 0.26,
      seed: 947,
    });
    const tableTex = createBrushedStoneTextures({
      baseColor: [16, 18, 22],
      accentColor: [26, 28, 35],
      baseRoughness: 0.64,
      seed: 991,
    });
    tableTex.map.repeat.set(3, 3);

    const charcoalFelt = createFeltTexture('#1a1e26', 290);
    const honeyBronzeWoodTex = createWoodTextures({
      baseColor: [226, 178, 82],
      grainColor: [188, 138, 48],
      highlightColor: [242, 200, 108],
      ringScale: 10,
      poreStrength: 0.1,
      baseRoughness: 0.44,
      seed: 953,
    });

    bundle = {
      id: 'obsidian',
      name: 'Obsidian & Brass',
      subtitle: 'Midnight Slate & Satin Brass',
      audioMaterial: 'metal',
      backgroundHex: 0x090b0f,
      fogHex: 0x090b0f,
      keyLightColor: 0xffcf8c,
      keyLightIntensity: 2.75,
      fillLightColor: 0xf5cfa0,
      rimLightColor: 0xffb259,
      rimLightIntensity: 1.75,
      coordColor: '#f7d88b',
      lightSquareMat: new THREE.MeshPhysicalMaterial({
        map: lightSlateTex.map,
        bumpMap: lightSlateTex.bumpMap,
        bumpScale: 0.004,
        roughnessMap: lightSlateTex.roughnessMap,
        roughness: 0.45,
        metalness: 0.18,
        clearcoat: 0.16,
        clearcoatRoughness: 0.38,
      }),
      darkSquareMat: new THREE.MeshPhysicalMaterial({
        map: darkObsidianTex.map,
        bumpMap: darkObsidianTex.bumpMap,
        bumpScale: 0.004,
        roughnessMap: darkObsidianTex.roughnessMap,
        roughness: 0.45,
        metalness: 0.2,
        clearcoat: 0.16,
        clearcoatRoughness: 0.38,
      }),
      frameMat: new THREE.MeshPhysicalMaterial({
        color: 0x181a20,
        roughness: 0.28,
        metalness: 0.58,
        clearcoat: 0.5,
        clearcoatRoughness: 0.22,
      }),
      inlayMat: new THREE.MeshStandardMaterial({
        color: 0xe6be68,
        roughness: 0.22,
        metalness: 0.94,
      }),
      tableMat: new THREE.MeshStandardMaterial({
        map: tableTex.map,
        bumpMap: tableTex.bumpMap,
        bumpScale: 0.004,
        roughnessMap: tableTex.roughnessMap,
        roughness: 0.68,
        metalness: 0.14,
      }),
      trayFeltMat: new THREE.MeshStandardMaterial({
        map: charcoalFelt,
        roughness: 0.94,
        metalness: 0.0,
      }),
      pieceFeltMat: new THREE.MeshStandardMaterial({
        map: charcoalFelt,
        roughness: 0.96,
        metalness: 0.0,
      }),
      // Rich Antiqued Golden-Amber Boxwood for White, Sculpted Gunmetal Slate for Black
      whitePieceMat: new THREE.MeshPhysicalMaterial({
        map: honeyBronzeWoodTex.map,
        bumpMap: honeyBronzeWoodTex.bumpMap,
        bumpScale: 0.013,
        roughnessMap: honeyBronzeWoodTex.roughnessMap,
        roughness: 0.44,
        metalness: 0.06,
        sheen: 0.2,
        sheenRoughness: 0.58,
        sheenColor: new THREE.Color(0xf5cb76),
        clearcoat: 0.0,
        vertexColors: true,
      }),
      blackPieceMat: new THREE.MeshPhysicalMaterial({
        color: 0x3a4252,
        roughness: 0.42,
        metalness: 0.38,
        sheen: 0.25,
        sheenRoughness: 0.5,
        sheenColor: new THREE.Color(0x95a4bd),
        clearcoat: 0.0,
        vertexColors: true,
      }),
      whiteAccentMat: new THREE.MeshStandardMaterial({
        color: 0x1e222b,
        roughness: 0.38,
        metalness: 0.46,
      }),
      blackAccentMat: new THREE.MeshStandardMaterial({
        color: 0xe8c46e,
        roughness: 0.34,
        metalness: 0.8,
      }),
      bishopCapMat: getBishopCapMaterial(),
      highlightAccent: 0xf2c86b,
      lastMoveAccent: 0xd9a84e,
    };
  }

  themeCache.set(id, bundle);
  return bundle;
}
