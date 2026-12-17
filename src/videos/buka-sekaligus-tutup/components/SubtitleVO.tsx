import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C } from "./palette";
import { inter } from "./fonts";

export const SubtitleVO: React.FC<{ text: string; framesPerWord?: number; color?: string; shadow?: string }> = ({
  text,
  framesPerWord = 13,
  color = C.peach,
  shadow = "0 4px 14px rgba(0,0,0,0.6)",
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute", bottom: 80, width: "100%", display: "flex",
        justifyContent: "center", gap: 18, fontFamily: inter, fontWeight: 600,
        fontSize: 60, color, textShadow: shadow,
      }}
    >
      {text.split(" ").map((word, i) => {
        const p = interpolate(frame - i * framesPerWord, [0, 8], [0, 1], {
          extrapolateLeft: "clamp", extrapolateRight: "clamp",
        });
        return (
          <span key={i} style={{ opacity: p, transform: `translateY(${(1 - p) * 20}px)` }}>
            {word}
          </span>
        );
      })}
    </div>
  );
};
