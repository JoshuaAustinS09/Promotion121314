// Semua path di sini relatif ke folder public/ (dipakai lewat staticFile).
export const BRAND = {
  logo: "brand/Logo_No_BG.png",
  desktopPoster: "brand/desktop.png", // cadangan / poster layar laptop (belum dipakai di placeholder)
  mobilePoster: "brand/mobile.jpeg", // cadangan / poster layar ponsel (belum dipakai di placeholder)
  demoDesktop: "brand/demo-desktop.mp4", // asli 32 dtk, konsep butuh +-10 dtk
  demoMobile: "brand/demo-mobile.mp4", // asli 15 dtk, konsep butuh +-8 dtk
} as const;

// Di detik berapa (dalam frame, 30 fps) potongan klip demo mulai diputar.
// Klip lebih panjang dari yang dibutuhkan, jadi geser angka ini untuk memilih bagian terbaik.
// Contoh: 5 detik pertama dibuang -> desktop: sec(5) = 150.
export const CLIP_START = {
  desktop: 0,
  mobile: 0,
} as const;
