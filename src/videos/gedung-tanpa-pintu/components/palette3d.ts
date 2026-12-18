import * as THREE from "three";
import {theme} from "../theme";

// Warna 3D diambil dari palet konsep. Turunan = campuran dua warna konsep (setara opasitas), bukan warna baru.
// Jangan pakai useTheme() di dalam <ThreeCanvas>: context kit tidak ikut terbawa. Impor langsung dari theme.ts.
export const mixHex = (a: string, b: string, t: number) =>
  "#" + new THREE.Color(a).lerp(new THREE.Color(b), t).getHexString();

const SKY = theme.colors.surface; // #F1F5F9
const NAVY = theme.colors.secondary; // #101F38
const BLUE = theme.colors.primary; // #0755E8
const WHITE = theme.colors.textInverse; // #FFFFFF

export const COLORS = {
  sky: SKY,
  navy: NAVY,
  blue: BLUE,
  white: WHITE,
  facade: NAVY, // gedung #101F38 (Palet scene 1-3)
  trim: mixHex(NAVY, WHITE, 0.22),
  doorSlab: mixHex(NAVY, WHITE, 0.4),
  windowDark: mixHex(NAVY, WHITE, 0.12),
  ground: mixHex(SKY, NAVY, 0.05),
  sidewalk: mixHex(SKY, NAVY, 0.14),
  road: mixHex(SKY, NAVY, 0.55),
  dust: mixHex(SKY, NAVY, 0.25),
  foliageA: mixHex(BLUE, NAVY, 0.45), // pohon: biru gelap (konsep tidak punya hijau)
  foliageB: mixHex(BLUE, NAVY, 0.25),
} as const;
