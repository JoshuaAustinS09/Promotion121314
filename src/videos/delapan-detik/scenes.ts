// Timing dari tabel "Scene breakdown" (bagian 4) konsep Delapan Detik. 30 fps: 1 detik = 30 frame.
export const FPS = 30;
export const WIDTH = 1920; // landscape 16:9
export const HEIGHT = 1080;
export const sec = (s: number) => Math.round(s * FPS);

export const TOTAL_FRAMES = 900; // 30 detik x 30 fps (Ringkasan)

// from = frame mulai (GLOBAL), duration = lama scene (frame). Urutan = urutan tayang.
export const scenes = {
  s1: {from: 0, duration: 75}, //    0.0-2.5 dtk  Hook
  s2: {from: 75, duration: 90}, //   2.5-5.5 dtk  CEO yakin
  s3: {from: 165, duration: 75}, //  5.5-8.0 dtk  Mencari
  s4: {from: 240, duration: 120}, // 8.0-12.0 dtk Hasil kosong (hitung mundur 8 -> 4)
  s5: {from: 360, duration: 120}, // 12.0-16.0 dtk Twist (hitung mundur 4 -> 0)
  p1: {from: 480, duration: 105}, // 16.0-19.5 dtk Reveal Siteworthy + Sito
  p2: {from: 585, duration: 105}, // 19.5-23.0 dtk Harga
  p3: {from: 690, duration: 90}, //  23.0-26.0 dtk Jaminan
  cta: {from: 780, duration: 120}, // 26.0-30.0 dtk CTA
} satisfies Record<string, {from: number; duration: number}>;

export type SceneKey = keyof typeof scenes;

// Watermark tampil mulai frame ini. 0 = dari awal (aturan standar Siteworthy).
// Ubah ke 480 kalau mau watermark baru muncul bersamaan dengan Siteworthy di P1 (detik 16.0).
export const WATERMARK_FROM = 0;

// Pengecek kecil: peringatan di console kalau ada celah/tumpang tindih atau total tidak pas.
let cursor = 0;
for (const [key, s] of Object.entries(scenes)) {
  if (s.from !== cursor) {
    console.warn(`[scenes] ${key} mulai di frame ${s.from}, seharusnya ${cursor}`);
  }
  cursor = s.from + s.duration;
}
if (cursor !== TOTAL_FRAMES) {
  console.warn(`[scenes] scene berakhir di frame ${cursor}, tapi TOTAL_FRAMES = ${TOTAL_FRAMES}`);
}
