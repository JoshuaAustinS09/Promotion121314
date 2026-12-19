import type {Theme} from "../../siteworthy-kit/theme";

// Semua hex dari bagian 6 "Palet dan gaya visual" konsep. Jangan menambah warna di luar daftar ini.

// Warna dunia (kota pagi, ruang rapat, benda-benda). Mengikuti warna benda aslinya.
export const world = {
  skyTop: "#8EC5F0", // langit atas
  skyHorizon: "#EAF4FB", // langit di horizon
  sun: "#FFD9A0", // cahaya matahari
  glass: "#5F8FA8", // gedung kaca
  concrete: "#B9BEC4", // beton, trotoar
  asphalt: "#3A3D42", // aspal
  roadMark: "#F4F4F0", // marka jalan
  foliage: "#4E9A4E", // pepohonan
  taxi: "#F2B705", // taksi
  busRed: "#C94A3F", // bus / mobil merah
  woodWarm: "#A9744A", // lantai + meja ruang rapat
  wallBone: "#F4F1EA", // dinding ruang rapat
  chair: "#2F3A45", // kursi
  paper: "#F7F5F0", // kertas kontrak
  seal: "#B83232", // segel kontrak
  signalRed: "#E5322D", // angka hitung mundur 3 detik terakhir
} as const;

// Warna brand: hanya untuk Sito, tombol CTA, dan kata penekanan.
export const brand = {
  blue: "#0755E8",
  navy: "#101F38",
} as const;

// Ukuran teks di luar slot bawaan Theme (px, kanvas 1920x1080). Nilai tengah dari rentang di konsep.
export const extraType = {
  hook: 140, // 130-150
  price: 240, // 220-260
  chip: 96,
  cta: 180, // 170-190
  countdown: 400, // 380-420 (sama dengan type.number)
} as const;

export const theme: Theme = {
  name: "Delapan Detik",
  colors: {
    bg: world.skyHorizon,
    surface: "#FFFFFF", // panel kaca putih (dipakai 85% opasitas)
    text: brand.navy,
    textInverse: "#FFFFFF",
    primary: brand.blue,
    secondary: brand.navy,
    accent: world.signalRed,
  },
  fonts: {heading: "", body: "", button: ""}, // diisi dari fonts.ts di composition.tsx
  type: {headline: 120, emphasis: 150, caption: 66, number: 400, button: 72},
};
