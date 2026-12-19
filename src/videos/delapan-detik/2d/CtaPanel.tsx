import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {PopIn, WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {brand} from "../theme";

// Panel CTA faux-3D (konsep bagian 10/11): panel putih berisi teks besar + tombol biru di bawahnya.
// perspective + rotateY/rotateX ringan, 8 lapis sisi tebal palsu, bayangan berlapis. Setelah masuk, panel nyaris diam
// (melayang hanya 4 px) supaya teks terbaca. Tombol "ditekan" (scale 0.96 + turun 6 px + sisi tebal menipis) di `pressAt`,
// dengan cincin ripple. Frame = frame LOKAL scene. Hanya satu aksi di layar: tidak ada elemen lain di dalam panel.
type CtaPanelProps = {
  title: string; // "DM Siteworthy"
  button: string; // "Kirim DM Sekarang"
  delay?: number; // frame panel scale-in (SFX #13)
  pressAt?: number; // frame tombol ditekan (SFX #14)
  titleSize?: number; // default 180 (konsep 170-190)
  buttonSize?: number; // default theme.type.button (72)
  depth?: number;
};

export const CtaPanel: React.FC<CtaPanelProps> = ({title, button, delay = 0, pressAt = 60, titleSize = 180, buttonSize, depth = 8}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
  const bSize = buttonSize ?? theme.type.button;

  const s = spring({frame: Math.max(0, frame - delay), fps, config: {damping: 15, stiffness: 120, mass: 0.9}});
  const scale = 0.7 + 0.3 * s;
  const turn = (1 - s) * 18;
  const floatY = Math.sin(frame / 18) * 4;

  // tombol: muncul f+18, denyut glow sebelum ditekan, tekan 8 frame
  const press = interpolate(frame, [pressAt, pressAt + 3, pressAt + 9], [0, 1, 0], clamp);
  const pre = frame >= delay + 24 && frame < pressAt ? 0.5 + 0.5 * Math.sin((frame - delay) / 5) : 0;
  const ripple = interpolate(frame, [pressAt, pressAt + 22], [0, 1], clamp);

  const face: React.CSSProperties = {borderRadius: 64, background: "#FFFFFF", padding: "56px 72px 64px"};
  const pill: React.CSSProperties = {borderRadius: 48, padding: `${bSize * 0.34}px ${bSize * 1.1}px`};

  return (
    <div style={{perspective: 2400}}>
      <div
        style={{
          position: "relative",
          display: "inline-block",
          transformStyle: "preserve-3d",
          transform: `translateY(${floatY}px) scale(${scale}) rotateY(${-7 + turn}deg) rotateX(3deg) rotateZ(-1deg)`,
        }}
      >
        {Array.from({length: 8}).map((_, i) => (
          <div key={i} style={{...face, position: "absolute", inset: 0, background: brand.navy, opacity: 0.6, transform: `translateZ(${-(i + 1) * (depth / 8) * 1.6}px)`}} />
        ))}
        <div
          style={{
            ...face,
            position: "relative",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            boxShadow: `0 2px 0 ${theme.colors.secondary}26, 0 20px 38px ${theme.colors.secondary}33, 0 50px 100px ${theme.colors.secondary}2E`,
          }}
        >
          <WordsIn text={title} delay={delay + 6} stagger={6} fontSize={titleSize} maxWidth={1700} />
          <div style={{height: 44}} />
          <PopIn delay={delay + 18} from={0.6}>
            <div style={{position: "relative"}}>
              {/* ripple saat ditekan */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 48,
                  border: `6px solid ${theme.colors.primary}`,
                  opacity: (1 - ripple) * (ripple > 0 ? 0.7 : 0),
                  transform: `scale(${1 + ripple * 0.35})`,
                }}
              />
              {/* sisi tebal tombol (menipis saat ditekan) */}
              <div
                style={{
                  ...pill,
                  position: "absolute",
                  left: 0,
                  top: 14 - 8 * press,
                  fontFamily: theme.fonts.button,
                  fontWeight: 600,
                  fontSize: bSize,
                  color: "transparent",
                  background: brand.navy,
                  whiteSpace: "nowrap",
                }}
              >
                {button}
              </div>
              <div
                style={{
                  ...pill,
                  position: "relative",
                  fontFamily: theme.fonts.button,
                  fontWeight: 600,
                  fontSize: bSize,
                  whiteSpace: "nowrap",
                  color: theme.colors.textInverse,
                  background: theme.colors.primary,
                  transform: `translateY(${6 * press}px) scale(${1 - 0.04 * press})`,
                  boxShadow: `0 10px 24px ${theme.colors.primary}55, 0 0 ${28 + 30 * pre}px ${theme.colors.primary}${pre > 0.5 ? "66" : "40"}`,
                }}
              >
                {button}
              </div>
            </div>
          </PopIn>
        </div>
      </div>
    </div>
  );
};
