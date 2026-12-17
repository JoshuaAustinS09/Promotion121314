import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {palette} from "../theme";

// Teks hook: sudah penuh di frame 0, pop kecil + shake halus.
export const HookText: React.FC<{lines: string[]}> = ({lines}) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const scale = interpolate(frame, [0, 4, 12], [1.08, 1.12, 1], {extrapolateRight: "clamp"});
  const amp = interpolate(frame, [0, 18], [10, 2], {extrapolateRight: "clamp"});
  const x = Math.sin(frame * 2.3) * amp;
  const y = Math.cos(frame * 3.1) * amp * 0.6;

  return (
    <div
      style={{
        position: "absolute",
        top: 56,
        width: "100%",
        textAlign: "center",
        fontFamily: theme.fonts.heading,
        fontWeight: 800,
        fontSize: theme.type.headline,
        lineHeight: 1.02,
        color: palette.peach,
        WebkitTextStroke: `16px ${palette.slate}`,
        paintOrder: "stroke fill",
        textShadow: "0 10px 28px rgba(0,0,0,0.35)",
        transform: `translate(${x}px, ${y}px) scale(${scale})`,
      }}
    >
      {lines.map((line) => (
        <div key={line}>{line}</div>
      ))}
    </div>
  );
};
