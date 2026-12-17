import React, {createContext, useContext} from "react";

// Satu Theme = satu video. Isi dari bagian "Typography" dan "Palet dan Gaya" di konsep.
export type Theme = {
  name: string;
  colors: {
    bg: string; // latar utama
    surface: string; // card / latar sekunder
    text: string; // teks utama
    textInverse: string; // teks di atas warna gelap / primary
    primary: string; // aksen utama, tombol
    secondary: string;
    accent: string; // momen komedi / penekanan khusus
  };
  fonts: {heading: string; body: string; button: string}; // nilai fontFamily dari loadFont()
  type: {
    headline: number; // px (kanvas 1080x1920)
    emphasis: number;
    caption: number;
    number: number;
    button: number;
  };
};

const ThemeContext = createContext<Theme | null>(null);

export const ThemeProvider: React.FC<{theme: Theme; children: React.ReactNode}> = ({
  theme,
  children,
}) => <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;

export const useTheme = (): Theme => {
  const t = useContext(ThemeContext);
  if (!t) throw new Error("useTheme harus dipakai di dalam <ThemeProvider>");
  return t;
};
