import React from "react";
import {useCurrentFrame} from "remotion";
import {PopIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";

// Chip "faux-3D" (konsep bagian 11: 2D yang dibuat seolah 3D): pill + sisi tebal palsu (duplikat bergeser)
// + bayangan berlapis + miring tipis + melayang pelan dengan sin(frame).
// Dipakai di S2 ("Proposal terlengkap"); nanti dipakai ulang di P3 ("7 hari", "Revisi 1x").
type ChipProps = {
  label: string;
  delay?: number; // frame LOKAL scene saat chip pop
  fontSize?: number; // default theme.type.caption
  rotate?: number; // derajat
  tone?: "navy" | "blue";
  depth?: number; // tebal sisi palsu (px)
  floatAmp?: number; // amplitudo melayang (px)
  heading?: boolean; // true = Manrope 800 (dipakai P3, sesuai konsep); default Inter 600 (S2)
};

export const Chip: React.FC<ChipProps> = ({
  label,
  delay = 0,
  fontSize,
  rotate = -3,
  tone = "navy",
  depth = 8,
  floatAmp = 6,
  heading = false,
}) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const size = fontSize ?? theme.type.caption;
  const bg = tone === "navy" ? theme.colors.secondary : theme.colors.primary;
  const float = Math.sin(frame / 14) * floatAmp;
  const pill: React.CSSProperties = {
    padding: `${size * 0.22}px ${size * 0.6}px`,
    borderRadius: 999,
    fontFamily: heading ? theme.fonts.heading : theme.fonts.body,
    fontWeight: heading ? 800 : 600,
    fontSize: size,
    lineHeight: 1.1,
    whiteSpace: "nowrap",
  };
  return (
    <PopIn delay={delay} from={0.5}>
      <div style={{transform: `translateY(${float}px) rotate(${rotate}deg)`, position: "relative"}}>
        {/* sisi tebal palsu */}
        <div style={{...pill, position: "absolute", left: 0, top: depth, color: "transparent", background: `${theme.colors.text}`, opacity: 0.55}}>
          {label}
        </div>
        <div
          style={{
            ...pill,
            position: "relative",
            background: bg,
            color: theme.colors.textInverse,
            boxShadow: `0 2px 0 ${theme.colors.secondary}33, 0 10px 18px ${theme.colors.secondary}33, 0 26px 44px ${theme.colors.secondary}26`,
          }}
        >
          {label}
        </div>
      </div>
    </PopIn>
  );
};
