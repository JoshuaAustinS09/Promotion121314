import React from "react";
import {Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../layout";

type Props = {
  logoFile: string;
  ringText?: string;
  size?: number;
  darkFrom?: number; // mulai frame ini (GLOBAL) latarnya gelap, jadi tinta watermark dibalik jadi putih
  opacity?: number;
};

const R = 78;
const CIRC = 2 * Math.PI * R;

// Watermark standar Siteworthy (stempel melingkar berputar + progress bar tipis) untuk kanvas LANDSCAPE.
// Beda dengan kit: lebar bar dari useVideoConfig, safe zone dari ../layout, dan tinta bisa dibalik di latar gelap.
export const WatermarkWide: React.FC<Props> = ({
  logoFile,
  ringText = "SITEWORTHY • SITEWORTHY • SITEWORTHY • ",
  size = 120,
  darkFrom,
  opacity = 0.92,
}) => {
  const frame = useCurrentFrame();
  const {width, durationInFrames} = useVideoConfig();
  const theme = useTheme();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const ink = darkFrom !== undefined && frame >= darkFrom ? theme.colors.textInverse : theme.colors.text;
  const barTop = SAFE.top - 32;
  const barWidth = width - SAFE.left * 2;

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: barTop,
          left: SAFE.left,
          width: barWidth,
          height: 6,
          borderRadius: 3,
          background: ink,
          opacity: 0.14,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: barTop,
          left: SAFE.left,
          width: barWidth * progress,
          height: 6,
          borderRadius: 3,
          background: theme.colors.primary,
          opacity,
        }}
      />
      <div style={{position: "absolute", top: SAFE.top + 8, left: SAFE.left, width: size, height: size, opacity}}>
        <svg
          viewBox="0 0 200 200"
          width={size}
          height={size}
          style={{position: "absolute", inset: 0, transform: `rotate(${frame * 0.8}deg)`}}
        >
          <defs>
            <path id="sw-ring" d={`M 100,100 m -${R},0 a ${R},${R} 0 1,1 ${R * 2},0 a ${R},${R} 0 1,1 -${R * 2},0`} />
          </defs>
          <text fill={ink} style={{fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 17}}>
            <textPath href="#sw-ring" textLength={CIRC - 2} lengthAdjust="spacing">
              {ringText}
            </textPath>
          </text>
        </svg>
        <Img
          src={staticFile(logoFile)}
          style={{position: "absolute", left: "27%", top: "27%", width: "46%", height: "46%", objectFit: "contain"}}
        />
      </div>
    </>
  );
};
