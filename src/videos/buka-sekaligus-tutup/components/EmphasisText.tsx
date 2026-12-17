import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {palette} from "../theme";

// Teks penekanan: pop 1 -> 1.08 -> 1
export const EmphasisText: React.FC<{text: string; delay?: number; top?: number}> = ({text, delay = 0, top = 36}) => {
  const frame = useCurrentFrame() - delay;
  const theme = useTheme();
  const scale = interpolate(frame, [0, 6, 12], [1, 1.08, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});
  const opacity = interpolate(frame, [0, 4], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

  return (
    <div
      style={{
        position: "absolute",
        top,
        width: "100%",
        textAlign: "center",
        fontFamily: theme.fonts.heading,
        fontWeight: 800,
        fontSize: theme.type.emphasis,
        lineHeight: 1,
        color: palette.peach,
        WebkitTextStroke: `16px ${palette.teal}`,
        paintOrder: "stroke fill",
        textShadow: "0 10px 28px rgba(0,0,0,0.4)",
        opacity,
        transform: `scale(${scale})`,
      }}
    >
      {text}
    </div>
  );
};
