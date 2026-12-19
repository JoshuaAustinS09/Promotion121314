import React from "react";
import {interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {PopIn, WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {brand} from "../theme";

// Kartu harga faux-3D (konsep bagian 11: 2D yang dibuat seolah 3D): perspective + rotateY/rotateX ringan,
// sisi tebal palsu (8 lapis translateZ negatif), bayangan berlapis, melayang pelan dengan sin(frame).
// Ukuran kartu mengikuti isi (inline-block), jadi harga tidak mungkin meluap.
// Frame = frame LOKAL scene. Urutan (stagger): kartu meluncur masuk (delay) -> judul -> garis aksen -> "Mulai" -> harga.
type PriceCardProps = {
  title: string; // "Landing Page"
  lead: string; // "Mulai"
  price: string; // "Rp500.000"
  delay?: number;
  priceSize?: number; // default 220 (konsep: 220-260)
  titleSize?: number; // default theme.type.headline
  depth?: number; // tebal sisi palsu (px)
};

export const PriceCard: React.FC<PriceCardProps> = ({title, lead, price, delay = 0, priceSize = 220, titleSize, depth = 8}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

  // masuk: slide dari kiri + scale, spring damping tinggi (halus, sedikit overshoot)
  const s = spring({frame: Math.max(0, frame - delay), fps, config: {damping: 17, stiffness: 105, mass: 0.9}});
  const slideX = (1 - s) * -1100;
  const scale = 0.84 + 0.16 * s;
  const turn = (1 - s) * -26; // berputar sambil masuk

  // harga: slide dari kanan + scale spring (konsep: slide + scale spring)
  const ps = spring({frame: Math.max(0, frame - (delay + 24)), fps, config: {damping: 14, stiffness: 120, mass: 0.8}});
  const priceX = (1 - ps) * 160;
  const priceScale = 0.78 + 0.22 * ps;
  const priceOpacity = interpolate(frame, [delay + 24, delay + 30], [0, 1], clamp);

  const bar = interpolate(frame, [delay + 16, delay + 30], [0, 1], {...clamp, easing: (t) => 1 - Math.pow(1 - t, 3)});

  const floatY = Math.sin(frame / 16) * 10;
  const wobble = Math.sin(frame / 23) * 1.4;

  const face: React.CSSProperties = {
    borderRadius: 56,
    background: "#FFFFFF",
    padding: "52px 72px 60px",
  };

  return (
    <div style={{perspective: 2200}}>
      <div
        style={{
          position: "relative",
          display: "inline-block",
          transformStyle: "preserve-3d",
          transform: `translateX(${slideX}px) translateY(${floatY}px) scale(${scale}) rotateY(${-9 + turn + wobble}deg) rotateX(${3 + Math.sin(frame / 19) * 0.8}deg) rotateZ(-1.5deg)`,
        }}
      >
        {/* sisi tebal palsu: lapisan navy di belakang muka kartu */}
        {Array.from({length: 8}).map((_, i) => (
          <div
            key={i}
            style={{
              ...face,
              position: "absolute",
              inset: 0,
              background: brand.navy,
              opacity: 0.6,
              transform: `translateZ(${-(i + 1) * (depth / 8) * 1.6}px)`,
            }}
          />
        ))}
        {/* muka kartu */}
        <div
          style={{
            ...face,
            position: "relative",
            boxShadow: `0 2px 0 ${theme.colors.secondary}26, 0 18px 34px ${theme.colors.secondary}33, 0 44px 90px ${theme.colors.secondary}2E`,
          }}
        >
          <WordsIn text={title} delay={delay + 8} stagger={4} fontSize={titleSize ?? theme.type.headline} maxWidth={1400} />
          <div
            style={{
              height: 12,
              width: 150,
              borderRadius: 6,
              background: theme.colors.primary,
              margin: "14px 0 6px",
              transformOrigin: "left center",
              transform: `scaleX(${bar})`,
            }}
          />
          <PopIn delay={delay + 20} from={0.6}>
            <div style={{fontFamily: theme.fonts.body, fontWeight: 600, fontSize: theme.type.caption, color: theme.colors.text, opacity: 0.8, marginTop: 8}}>
              {lead}
            </div>
          </PopIn>
          <div
            style={{
              fontFamily: theme.fonts.heading,
              fontWeight: 800,
              fontSize: priceSize,
              lineHeight: 1.05,
              whiteSpace: "nowrap",
              color: theme.colors.primary,
              textShadow: `0 0 44px ${theme.colors.primary}40`,
              opacity: priceOpacity,
              transformOrigin: "left center",
              transform: `translateX(${priceX}px) scale(${priceScale})`,
            }}
          >
            {price}
          </div>
        </div>
      </div>
    </div>
  );
};
