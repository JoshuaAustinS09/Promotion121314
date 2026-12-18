// Video ini LANDSCAPE 1920x1080, sedangkan siteworthy-kit/safeZone.ts dibuat untuk 9:16.
// Jadi video ini punya safe zone sendiri (kit tidak diubah, video 9:16 lama tetap aman).
export const SAFE = {
  top: 90,
  bottom: 110,
  left: 120,
  right: 120,
} as const;

// Ukuran teks dari tabel Tipografi konsep yang tidak punya slot di Theme kit.
export const SIZES = {
  numberSecondary: 90, // harga kedua (Landing Page)
  label: 32, // label "Contoh demo..."
  // Asumsi (konsep tidak menyebut ukuran): baris kecil di dalam kartu harga
  cardLine: 52,
  cardLineSmall: 40,
  // Hanya untuk tag placeholder sementara
  tag: 24,
} as const;
