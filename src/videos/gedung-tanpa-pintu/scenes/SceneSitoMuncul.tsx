import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {CaptionBox} from "../components/CaptionBox";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {sceneBg} from "../theme";

// S4 · 9-12,5 dtk · frame 270-375 (105 frame)
// TODO 3D: Sito jatuh dari langit, gelombang biru menyebar, Calon Klien menoleh.
// VO: "Ini Siteworthy. Kita buka jalannya."  SFX: 05-drop (f270 = lokal f0)
export const SceneSitoMuncul: React.FC = () => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  // Gelombang #0755E8 menyapu layar (titik balik), lalu memudar sebelum scene 5 yang terang.
  const wave = interpolate(frame, [8, 50], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const waveOpacity = interpolate(frame, [75, 104], [1, 0], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.sitoMuncul, overflow: "hidden"}}>
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: "50%",
          width: 3000,
          height: 3000,
          marginLeft: -1500,
          marginTop: -1500,
          borderRadius: "50%",
          background: theme.colors.primary,
          transform: `scale(${wave})`,
          opacity: waveOpacity,
        }}
      />
      <CaptionBox text="Siteworthy" delay={12} />
      <PlaceholderTag label="S4 · 3D: Sito jatuh + gelombang biru" />
    </AbsoluteFill>
  );
};
