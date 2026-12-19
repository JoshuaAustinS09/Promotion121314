import React from "react";
import {Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {brand} from "../theme";

// Logo Siteworthy + kata "Siteworthy" (muncul PERTAMA KALI di P1, f480). Panel kaca putih 85% yang melayang pelan (faux-3D:
// perspective + rotateY/X ringan + bayangan berlapis). Logo = tanda "S" dari file Josh; PNG-nya 191x190 dengan tanda "S" hanya
// mengisi kotak (24,44)-(168,153), jadi dipotong lewat CSS supaya ukuran `markWidth` = lebar tanda "S" yang terlihat.
// Glow biru hanya di logo (elemen penting).
export const LOGO_FILE = "brand/Logo_No_BG.png";

const SRC = {w: 191, h: 190, x0: 24, y0: 44, mw: 144, mh: 109}; // piksel di file sumber

type LogoRevealProps = {
  delay?: number; // frame LOKAL scene: logo mulai pop
  markWidth?: number; // lebar tanda "S" di layar (px). File sumber hanya 191 px: jangan terlalu besar, nanti pecah
  wordSize?: number; // ukuran teks "Siteworthy" (konsep: headline 110-130)
  file?: string;
};

export const LogoReveal: React.FC<LogoRevealProps> = ({delay = 0, markWidth = 210, wordSize = 130, file = LOGO_FILE}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();

  const s = spring({frame: Math.max(0, frame - delay), fps, config: {damping: 11, stiffness: 170, mass: 0.7}});
  const rot = interpolate(s, [0, 1], [-24, 0]);
  const scaleImg = markWidth / SRC.mw; // piksel layar per piksel sumber
  const markH = SRC.mh * scaleImg;
  const float = Math.sin(frame / 15) * 6;
  const panelIn = spring({frame: Math.max(0, frame - delay + 2), fps, config: {damping: 16, stiffness: 150, mass: 0.8}});

  return (
    <div style={{perspective: 1500}}>
      <div
        style={{
          padding: "36px 64px 40px",
          borderRadius: 44,
          background: `${theme.colors.surface}D9`,
          boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 14px 26px ${theme.colors.secondary}1F, 0 34px 70px ${theme.colors.secondary}29`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          opacity: Math.min(1, panelIn * 1.5),
          transform: `translateY(${float + (1 - panelIn) * 40}px) rotateY(8deg) rotateX(-2deg) rotateZ(-1deg) scale(${0.92 + 0.08 * panelIn})`,
        }}
      >
        {/* tanda "S": dipotong ke kotak tanda yang terlihat */}
        <div
          style={{
            width: markWidth,
            height: markH,
            position: "relative",
            overflow: "hidden",
            transform: `scale(${0.3 + 0.7 * s}) rotate(${rot}deg)`,
            filter: `drop-shadow(0 8px 14px ${brand.blue}59) drop-shadow(0 0 ${22 * s}px ${brand.blue}66)`,
          }}
        >
          <Img
            src={staticFile(file)}
            style={{
              position: "absolute",
              width: SRC.w * scaleImg,
              height: SRC.h * scaleImg,
              left: -SRC.x0 * scaleImg,
              top: -SRC.y0 * scaleImg,
            }}
          />
        </div>
        <WordsIn text="Siteworthy" delay={delay + 8} fontSize={wordSize} />
      </div>
    </div>
  );
};
