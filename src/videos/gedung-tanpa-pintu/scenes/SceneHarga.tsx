import React from "react";
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {SIZES} from "../layout";
import {sceneBg} from "../theme";

// S7 · 21-27 dtk · frame 630-810 (180 frame)
// TODO 3D: dua kartu harga 3D naik dari lantai (Business besar di tengah, Landing Page lebih kecil).
// VO: "Mulai satu juta seratus lima puluh ribu. Empat belas hari."  SFX: 09-price (f630 = lokal f0)
// Jangan tampilkan dashboard admin di scene ini (lihat "Catatan jujur soal demo" di konsep).

const TARGET = 1150000;
const rupiah = (n: number) => "Rp" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");

const ease = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

export const SceneHarga: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();

  const rise = ease(frame, 0, 24); // kartu utama naik dari lantai
  const slide = ease(frame, 14, 40); // kartu kedua slide dari kanan
  // Angka naik lalu berhenti dengan spring (tanpa overshoot).
  const s = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 200}, durationInFrames: 40});
  const shown = s > 0.995 ? TARGET : Math.round((TARGET * s) / 1000) * 1000;

  const cardBase: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    background: theme.colors.textInverse,
    textAlign: "center",
    boxShadow: `0 30px 80px ${theme.colors.primary}33`,
  };
  const line = (size: number): React.CSSProperties => ({
    fontFamily: theme.fonts.body,
    fontWeight: 600,
    fontSize: size,
    color: theme.colors.text,
  });

  return (
    <AbsoluteFill
      style={{backgroundColor: sceneBg.harga, justifyContent: "center", alignItems: "center", gap: 40}}
    >
      {/* Business Website (utama) */}
      <div
        style={{
          ...cardBase,
          gap: 8,
          borderRadius: 40,
          padding: "36px 80px",
          transform: `translateY(${(1 - rise) * 320}px)`,
          opacity: rise,
        }}
      >
        <div style={line(SIZES.cardLine)}>Business Website mulai</div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: theme.type.number,
            lineHeight: 1,
            color: theme.colors.primary,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {rupiah(shown)}
        </div>
        <div style={line(SIZES.cardLine)}>14 hari · 1x revisi</div>
      </div>

      {/* Landing Page (kedua, lebih kecil) */}
      <div
        style={{
          ...cardBase,
          gap: 4,
          borderRadius: 32,
          padding: "24px 64px",
          transform: `translateX(${(1 - slide) * 1000}px)`,
          opacity: slide,
        }}
      >
        <div style={line(SIZES.cardLineSmall)}>Landing Page mulai</div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: SIZES.numberSecondary,
            lineHeight: 1,
            color: theme.colors.text,
          }}
        >
          Rp500.000
        </div>
        <div style={line(SIZES.cardLineSmall)}>7 hari · 1x revisi</div>
      </div>
      <PlaceholderTag label="S7 · 3D: dua kartu harga naik dari lantai" />
    </AbsoluteFill>
  );
};
