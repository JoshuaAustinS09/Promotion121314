import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { ThemeProvider } from "../../siteworthy-kit/theme";
import { AudioLayer } from "../../siteworthy-kit/AudioLayer";
import { theme } from "./theme";
import { scenes } from "./scenes";
import { audioEnabled, music, sfxCues, voCues } from "./audio";
import { FlashTransition } from "./components/FlashTransition";
import { LandscapeWatermark } from "./components/LandscapeWatermark";
import { S1Hook } from "./scenes/S1Hook";
import { S2Dualis } from "./scenes/S2Dualis";
import { S3DuaPapan } from "./scenes/S3DuaPapan";
import { S4Pelanggan } from "./scenes/S4Pelanggan";
import { S5Tahan } from "./scenes/S5Tahan";
import { S6InfoBeda } from "./scenes/S6InfoBeda";
import { S7SatuInfo } from "./scenes/S7SatuInfo";
import { S8Cta } from "./scenes/S8Cta";

const timeline = [
  { name: "S1 Hook", time: scenes.s1Hook, Scene: S1Hook },
  { name: "S2 DUALIS", time: scenes.s2Dualis, Scene: S2Dualis },
  { name: "S3 Dua Papan", time: scenes.s3DuaPapan, Scene: S3DuaPapan },
  { name: "S4 Pelanggan", time: scenes.s4Pelanggan, Scene: S4Pelanggan },
  { name: "S5 Tahan", time: scenes.s5Tahan, Scene: S5Tahan },
  { name: "S6 Info Beda", time: scenes.s6InfoBeda, Scene: S6InfoBeda },
  { name: "S7 Satu Info", time: scenes.s7SatuInfo, Scene: S7SatuInfo },
  { name: "S8 CTA", time: scenes.s8Cta, Scene: S8Cta },
];

export const BukaTutupVideo: React.FC = () => (
  <ThemeProvider theme={theme}>
    <AbsoluteFill style={{ backgroundColor: theme.colors.bg }}>
      {timeline.map(({ name, time, Scene }) => (
        <Sequence key={name} name={name} from={time.from} durationInFrames={time.duration}>
          <Scene />
        </Sequence>
      ))}

      {/* Lapisan global: di luar Sequence = frame global */}
      <FlashTransition />
      <LandscapeWatermark logoFile="brand/Siteworthy_Blue_Ribbon_Logo_No_BG.png" />
      <AudioLayer vo={voCues} sfx={sfxCues} music={music} enabled={audioEnabled} />
    </AbsoluteFill>
  </ThemeProvider>
);
