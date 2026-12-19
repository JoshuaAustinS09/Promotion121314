import React from "react";
import {Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {world} from "../theme";

// Kartu centang faux-3D (konsep S5: "tiga kartu ✓ (Layanan, Portofolio, Kontak) menyala satu per satu").
// Kartu ABSTRAK: hanya label + lingkaran centang, bukan tampilan website (tes "bukan iklan" 0-16 dtk).
// Faux-3D: perspective + rotateY/rotateX ringan, sisi tebal palsu (duplikat bergeser), bayangan berlapis, melayang sin(frame).
// Alur: kartu meluncur masuk di `appearAt` (redup, centang kosong) -> "menyala" di `litAt` (centang biru tergambar + cincin glow).
type CheckCardProps = {
  label: string;
  appearAt: number; // frame LOKAL scene: kartu mulai meluncur masuk
  litAt: number; // frame LOKAL scene: centang menyala
  index?: number; // untuk fase melayang
  width?: number;
  height?: number;
};

export const CheckCard: React.FC<CheckCardProps> = ({label, appearAt, litAt, index = 0, width = 560, height = 150}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const brandBlue = theme.colors.primary;

  const enter = interpolate(frame, [appearAt, appearAt + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const lit = frame >= litAt;
  const t = Math.max(0, frame - litAt);
  const pop = lit ? 1 + 0.07 * Math.max(0, Math.sin((Math.min(t, 10) / 10) * Math.PI)) : 1;
  const draw = interpolate(t, [0, 9], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic)});
  const fill = lit ? spring({frame: t, fps, config: {damping: 14, stiffness: 190, mass: 0.6}}) : 0;
  const ring = interpolate(t, [0, 16], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad)});
  const float = Math.sin(frame / 14 + index * 1.3) * 6;

  const R = 36;
  const circle = 92;
  const depth = 10;
  const base: React.CSSProperties = {
    position: "absolute",
    left: 0,
    top: 0,
    width,
    height,
    borderRadius: R,
    boxSizing: "border-box",
  };

  return (
    <div style={{perspective: 1300, width, height, opacity: enter, transform: `translateX(${(1 - enter) * 260}px)`}}>
      <div
        style={{
          position: "relative",
          width,
          height,
          transformStyle: "preserve-3d",
          transform: `translateY(${float}px) rotateY(-13deg) rotateX(4deg) rotateZ(-1.5deg) scale(${pop})`,
        }}
      >
        {/* sisi tebal palsu */}
        <div style={{...base, top: depth, background: theme.colors.secondary, opacity: 0.55}} />
        {/* muka kartu: redup sebelum menyala */}
        <div
          style={{
            ...base,
            background: lit ? "#FFFFFF" : `${theme.colors.surface}E6`,
            boxShadow: `0 2px 0 ${theme.colors.secondary}33, 0 12px 22px ${theme.colors.secondary}33, 0 28px 52px ${theme.colors.secondary}26${
              lit ? `, 0 0 ${28 * ring}px ${brandBlue}55` : ""
            }`,
            border: `5px solid ${lit ? brandBlue : world.concrete}`,
            display: "flex",
            alignItems: "center",
            gap: 30,
            padding: "0 32px",
          }}
        >
          {/* cincin glow yang mengembang lalu memudar saat menyala */}
          {lit ? (
            <div
              style={{
                position: "absolute",
                left: 32 - 5,
                top: height / 2 - circle / 2 - 5,
                width: circle,
                height: circle,
                borderRadius: "50%",
                border: `6px solid ${brandBlue}`,
                opacity: 0.6 * (1 - ring),
                transform: `scale(${1 + ring * 0.9})`,
              }}
            />
          ) : null}
          <div
            style={{
              width: circle,
              height: circle,
              flex: "none",
              borderRadius: "50%",
              boxSizing: "border-box",
              border: `6px solid ${lit ? brandBlue : world.concrete}`,
              background: brandBlue,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              // isi biru menutup lingkaran lewat scale
              backgroundSize: "cover",
              backgroundClip: "padding-box",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div style={{position: "absolute", inset: 0, background: "#FFFFFF", opacity: 1 - Math.min(1, fill)}} />
            <svg width={circle} height={circle} viewBox="0 0 92 92" style={{position: "relative"}}>
              <path
                d="M 24 48 L 40 63 L 68 31"
                fill="none"
                stroke={lit ? "#FFFFFF" : world.concrete}
                strokeWidth={9}
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeDasharray={70}
                strokeDashoffset={lit ? 70 * (1 - draw) : 0}
              />
            </svg>
          </div>
          <div
            style={{
              fontFamily: theme.fonts.body,
              fontWeight: 600,
              fontSize: theme.type.caption,
              color: lit ? theme.colors.text : `${theme.colors.text}99`,
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </div>
        </div>
      </div>
    </div>
  );
};
