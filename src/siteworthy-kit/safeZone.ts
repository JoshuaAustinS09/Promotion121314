// Ukuran kanvas TikTok 9:16 + safe zone (perkiraan area yang aman dari UI TikTok).
export const CANVAS = {width: 1080, height: 1920} as const;

export const SAFE = {
  top: 200, // status bar + tab "Following/For You"
  bottom: 380, // caption + tombol aplikasi
  left: 64,
  right: 140, // ikon like / komentar di sisi kanan
} as const;

export const SAFE_BOX = {
  x: SAFE.left,
  y: SAFE.top,
  width: CANVAS.width - SAFE.left - SAFE.right,
  height: CANVAS.height - SAFE.top - SAFE.bottom,
} as const;
