import React from "react";
import {Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {CANVAS, SAFE} from "./safeZone";
import {useTheme} from "./theme";

type WatermarkProps = {
  logoFile: string; // path di folder public, mis. "brand/Siteworthy_Blue_Ribbon_Logo_No_BG.png"
  ringText?: string; // idealnya 28-36 karakter supaya melingkar rapi
  size?: number; // diameter stempel (px)
  barTop?: number;
  stampTop?: number;
  opacity?: number;
};

const R = 78;
const CIRC = 2 * Math.PI * R;

// Watermark standar Siteworthy: stempel melingkar berputar (teks cincin + logo di tengah)
// + progress bar tipis. Taruh di LUAR <Sequence> supaya memakai frame global.
export const Watermark: React.FC<WatermarkProps> = ({
  logoFile,
  ringText = "SITEWORTHY • SITEWORTHY • SITEWORTHY • ",
  size = 150,
  barTop = SAFE.top - 32,
  stampTop = SAFE.top + 8,
  opacity = 0.92,
}) => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();
  const theme = useTheme();
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <>
      <div
        style={{
          position: "absolute",
          top: barTop,
          left: SAFE.left,
          width: CANVAS.width - SAFE.left * 2,
          height: 6,
          borderRadius: 3,
          background: theme.colors.text,
          opacity: 0.14,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: barTop,
          left: SAFE.left,
          width: (CANVAS.width - SAFE.left * 2) * progress,
          height: 6,
          borderRadius: 3,
          background: theme.colors.primary,
          opacity,
        }}
      />
      <div style={{position: "absolute", top: stampTop, left: SAFE.left, width: size, height: size, opacity}}>
        <svg
          viewBox="0 0 200 200"
          width={size}
          height={size}
          style={{position: "absolute", inset: 0, transform: `rotate(${frame * 0.8}deg)`}}
        >
          <defs>
            <path id="sw-ring" d={`M 100,100 m -${R},0 a ${R},${R} 0 1,1 ${R * 2},0 a ${R},${R} 0 1,1 -${R * 2},0`} />
          </defs>
          <text
            fill={theme.colors.text}
            style={{fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 17}}
          >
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
