import React from "react";
import {AbsoluteFill} from "remotion";
import {CaptionBox} from "../components/CaptionBox";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {sceneBg} from "../theme";

// S2 · 3-6 dtk · frame 90-180
// TODO 3D: Calon Klien berjalan ke gedung, menabrak tembok, mundur.
// VO: "Calon klien datang. Tidak bisa masuk."  SFX: 03-bonk (global f135 = lokal f45)
export const SceneTidakBisaMasuk: React.FC = () => (
  <AbsoluteFill style={{backgroundColor: sceneBg.tidakBisaMasuk}}>
    <CaptionBox text="Tidak bisa masuk." delay={6} />
    <PlaceholderTag label="S2 · 3D: Calon Klien menabrak tembok" />
  </AbsoluteFill>
);
