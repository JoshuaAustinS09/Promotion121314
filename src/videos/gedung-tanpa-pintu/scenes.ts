// Timing dari tabel "Scene breakdown" di konsep. 30 fps: 1 detik = 30 frame.
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const sec = (s: number) => Math.round(s * FPS);

export const TOTAL_FRAMES = 900; // 30 detik x 30 fps

// Selama masih placeholder, tiap scene menampilkan kotak kecil bertulis "S1 · ...".
// Set false kalau semua scene sudah jadi (atau untuk render preview bersih).
export const SHOW_PLACEHOLDER_TAGS = true;

// from = frame mulai (GLOBAL), duration = lama scene (frame)
export const scenes = {
  hook: {from: 0, duration: 90}, //            S1 · 0-3 dtk
  tidakBisaMasuk: {from: 90, duration: 90}, //  S2 · 3-6 dtk
  kosong: {from: 180, duration: 90}, //         S3 · 6-9 dtk
  sitoMuncul: {from: 270, duration: 105}, //    S4 · 9-12,5 dtk
  websiteDemo: {from: 375, duration: 165}, //   S5 · 12,5-18 dtk
  mobile: {from: 540, duration: 90}, //         S6 · 18-21 dtk
  harga: {from: 630, duration: 180}, //         S7 · 21-27 dtk
  cta: {from: 810, duration: 90}, //            S8 · 27-30 dtk
} satisfies Record<string, {from: number; duration: number}>;

// Pengecek kecil: peringatan di console kalau total frame tidak pas dengan durasi.
const lastEnd = Math.max(...Object.values(scenes).map((s) => s.from + s.duration));
if (lastEnd !== TOTAL_FRAMES) {
  console.warn(`[scenes] scene berakhir di frame ${lastEnd}, tapi TOTAL_FRAMES = ${TOTAL_FRAMES}`);
}
