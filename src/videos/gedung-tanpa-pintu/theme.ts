import type {Theme} from "../../siteworthy-kit/theme";

// Dari "Tipografi" + "Palet per scene" di konsep. Tidak ada warna di luar konsep.
export const theme: Theme = {
  name: "gedung-tanpa-pintu",
  colors: {
    bg: "#FFFFFF", // scene 5-6 (hidup, terang)
    surface: "#F1F5F9", // langit scene 1-4
    text: "#101F38", // Deep Navy: teks, gedung
    textInverse: "#FFFFFF",
    primary: "#0755E8", // Electric Blue: gelombang, harga utama, tombol
    secondary: "#101F38", // latar scene 7-8, kotak caption
    accent: "#0755E8", // konsep tidak punya warna aksen ekstra, jadi disamakan dengan primary
  },
  fonts: {heading: "", body: "", button: ""}, // diisi dari fonts.ts di composition.tsx
  type: {
    headline: 130, // Hook: Manrope 800, 130 px
    emphasis: 130, // kata "diperiksa?" (biru) ukurannya sama dengan hook
    caption: 64, // Inter 600, 64 px, putih di kotak navy
    number: 170, // harga utama: Manrope 800, 170 px
    button: 96, // CTA: Inter 600, 96 px
  },
};

// Warna latar tiap scene (diambil dari tabel "Palet per scene").
export const sceneBg = {
  hook: theme.colors.surface,
  tidakBisaMasuk: theme.colors.surface,
  kosong: theme.colors.surface,
  sitoMuncul: theme.colors.surface,
  websiteDemo: theme.colors.bg,
  mobile: theme.colors.bg,
  harga: theme.colors.secondary,
  cta: theme.colors.secondary,
} as const;
