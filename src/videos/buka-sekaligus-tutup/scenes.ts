export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const TOTAL_FRAMES = 900; // 30 detik

// from = frame GLOBAL, duration = lama scene
export const scenes = {
  s1Hook: {from: 0, duration: 90},
  s2Dualis: {from: 90, duration: 90},
  s3DuaPapan: {from: 180, duration: 120},
  s4Pelanggan: {from: 300, duration: 120},
  s5Tahan: {from: 420, duration: 90},
  s6InfoBeda: {from: 510, duration: 120},
  s7SatuInfo: {from: 630, duration: 120},
  s8Cta: {from: 750, duration: 150},
} as const;

// Flash Peach untuk transisi 3D -> 2D (frame GLOBAL)
export const FLASH = {start: 495, peak: 510, end: 525} as const;
