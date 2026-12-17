import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {useTheme} from "./theme";

type WordsInProps = {
  text: string;
  delay?: number; // frame LOKAL scene (relatif ke <Sequence> induknya)
  stagger?: number; // jeda antar kata (frame)
  role?: "heading" | "body";
  fontSize?: number;
  weight?: number;
  color?: string;
  align?: "left" | "center" | "right";
  maxWidth?: number;
  lineHeight?: number;
  emphasis?: string[]; // kata yang diberi warna penekanan
  emphasisColor?: string;
};

// Teks muncul per kata: slide-up + fade dengan spring ringan (gaya clean).
export const WordsIn: React.FC<WordsInProps> = ({
  text,
  delay = 0,
  stagger = 4,
  role = "heading",
  fontSize,
  weight,
  color,
  align = "center",
  maxWidth,
  lineHeight = 1.1,
  emphasis = [],
  emphasisColor,
}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const size = fontSize ?? (role === "heading" ? theme.type.headline : theme.type.caption);
  const emphasisSet = new Set(emphasis.map((w) => w.toLowerCase()));

  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start",
        columnGap: size * 0.28,
        rowGap: size * 0.08,
        maxWidth,
        textAlign: align,
        fontFamily: role === "heading" ? theme.fonts.heading : theme.fonts.body,
        fontSize: size,
        fontWeight: weight ?? (role === "heading" ? 800 : 600),
        lineHeight,
        color: color ?? theme.colors.text,
      }}
    >
      {text.split(" ").map((word, i) => {
        const s = spring({
          frame: Math.max(0, frame - delay - i * stagger),
          fps,
          config: {damping: 16, stiffness: 170, mass: 0.7},
        });
        const key = word.replace(/[^\p{L}\p{N}]/gu, "").toLowerCase();
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              opacity: interpolate(s, [0, 1], [0, 1], {extrapolateRight: "clamp"}),
              transform: `translateY(${interpolate(s, [0, 1], [48, 0])}px)`,
              color: emphasisSet.has(key) ? emphasisColor ?? theme.colors.primary : undefined,
            }}
          >
            {word}
          </span>
        );
      })}
    </div>
  );
};

// Pop kecil dengan sedikit overshoot (untuk penekanan, stiker, angka).
export const PopIn: React.FC<{
  delay?: number;
  from?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({delay = 0, from = 0.6, children, style}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: {damping: 9, stiffness: 180, mass: 0.6},
  });
  return (
    <div
      style={{
        transform: `scale(${interpolate(s, [0, 1], [from, 1])})`,
        opacity: Math.min(1, s * 3),
        ...style,
      }}
    >
      {children}
    </div>
  );
};
