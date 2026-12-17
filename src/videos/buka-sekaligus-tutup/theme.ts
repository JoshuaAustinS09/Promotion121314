import type {Theme} from "../../siteworthy-kit/theme";
import {fonts} from "./fonts";

// Palet persis dari konsep (bagian 6). Sito & logo tetap pakai warna brand aslinya.
export const palette = {
  peach: "#FBE5D6", // teks hook, flash, latar CTA, visor & garis energi DUALIS
  slate: "#52606D", // langit 3D, sisi kiri DUALIS
  mint: "#CFE3DA", // latar 2D
  teal: "#2F6F6B", // sisi kanan DUALIS, tombol CTA
} as const;

export const C = palette;

export const theme: Theme = {
  name: "buka-sekaligus-tutup",
  colors: {
    bg: palette.mint,
    surface: palette.peach,
    text: palette.slate,
    textInverse: palette.peach,
    primary: palette.teal,
    secondary: palette.slate,
    accent: palette.peach,
  },
  fonts,
  // Ukuran dari konsep (bagian 5), kanvas 1920x1080
  type: {headline: 140, emphasis: 150, caption: 60, number: 64, button: 130},
};
