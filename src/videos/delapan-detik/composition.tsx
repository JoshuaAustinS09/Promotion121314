import React from "react";
import {AbsoluteFill, Sequence} from "remotion";
import {ThemeProvider} from "../../siteworthy-kit/theme";
import {AudioLayer} from "../../siteworthy-kit/AudioLayer";
import {theme as baseTheme} from "./theme";
import {fonts} from "./fonts";
import {scenes, WATERMARK_FROM} from "./scenes";
import type {SceneKey} from "./scenes";
import {audioEnabled, music, sfxCues, voCues} from "./audio";
import {Watermark} from "./components/Watermark";
import {S1Hook} from "./scenes/S1Hook";
import {S2CeoYakin} from "./scenes/S2CeoYakin";
import {S3Mencari} from "./scenes/S3Mencari";
import {S4HasilKosong} from "./scenes/S4HasilKosong";
import {S5Twist} from "./scenes/S5Twist";
import {P1Reveal} from "./scenes/P1Reveal";
import {P2Harga} from "./scenes/P2Harga";
import {P3Jaminan} from "./scenes/P3Jaminan";
import {CTA} from "./scenes/CTA";

const theme = {...baseTheme, fonts};

// Urutan = urutan tayang. Frame mulai dan durasi diambil dari scenes.ts (absolut, sesuai tabel konsep).
const sceneList: {key: SceneKey; name: string; Component: React.FC}[] = [
  {key: "s1", name: "S1 Hook", Component: S1Hook},
  {key: "s2", name: "S2 CEO yakin", Component: S2CeoYakin},
  {key: "s3", name: "S3 Mencari", Component: S3Mencari},
  {key: "s4", name: "S4 Hasil kosong", Component: S4HasilKosong},
  {key: "s5", name: "S5 Twist", Component: S5Twist},
  {key: "p1", name: "P1 Reveal", Component: P1Reveal},
  {key: "p2", name: "P2 Harga", Component: P2Harga},
  {key: "p3", name: "P3 Jaminan", Component: P3Jaminan},
  {key: "cta", name: "CTA", Component: CTA},
];

export const DelapanDetik: React.FC = () => (
  <ThemeProvider theme={theme}>
    <AbsoluteFill style={{backgroundColor: theme.colors.bg}}>
      {sceneList.map(({key, name, Component}) => (
        <Sequence key={key} name={name} from={scenes[key].from} durationInFrames={scenes[key].duration}>
          <Component />
        </Sequence>
      ))}

      {/* Di luar Sequence = frame global */}
      <Watermark logoFile="brand/Siteworthy_Blue_Ribbon_Logo_No_BG.png" visibleFrom={WATERMARK_FROM} />
      <AudioLayer vo={voCues} sfx={sfxCues} music={music} enabled={audioEnabled} />
    </AbsoluteFill>
  </ThemeProvider>
);
