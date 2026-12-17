import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {palette} from "../theme";

type Props = {
  label: string; // nama scene
  text: string; // teks layar dari konsep
  note: string; // isi visual yang akan dibangun
  mode: "3d" | "2d";
};

// Sementara. Diganti visual asli saat scene-nya dikerjakan.
export const ScenePlaceholder: React.FC<Props> = ({label, text, note, mode}) => {
  const frame = useCurrentFrame(); // frame LOKAL scene
  const theme = useTheme();
  const is3d = mode === "3d";
  // Teks sudah penuh di frame 0, hanya "pop" kecil
  const scale = interpolate(frame, [0, 5, 10], [1, 1.06, 1], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill
      style={{
        backgroundColor: is3d ? palette.slate : palette.mint,
        color: is3d ? palette.peach : palette.slate,
        justifyContent: "center",
        alignItems: "center",
        textAlign: "center",
        padding: 120,
        gap: 32,
      }}
    >
      <div style={{fontFamily: theme.fonts.body, fontSize: 36, fontWeight: 600, opacity: 0.8}}>
        {label} · {mode.toUpperCase()} · frame lokal {frame}
      </div>
      <div style={{fontFamily: theme.fonts.heading, fontSize: theme.type.headline, fontWeight: 800, transform: `scale(${scale})`}}>
        {text}
      </div>
      <div style={{fontFamily: theme.fonts.body, fontSize: 36, fontWeight: 600, maxWidth: 1300}}>{note}</div>
    </AbsoluteFill>
  );
};
