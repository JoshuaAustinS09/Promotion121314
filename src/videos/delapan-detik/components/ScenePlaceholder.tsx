import React from "react";
import {AbsoluteFill, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {extraType, world} from "../theme";

type Props = {
  code: string; // "S1", "P2", "CTA"
  title: string;
  from: number; // frame global mulai scene (hanya untuk label)
  duration: number;
  onScreen: string[]; // teks di layar, persis dari konsep
  needs: string[]; // komponen yang nanti mengisi scene ini
  countdownFrom?: number; // kalau ada: tampilkan angka hitung mundur (tick tiap 30 frame)
};

// Placeholder scene: latar langit pagi, panel kaca berisi kode scene, teks layar dari konsep,
// penghitung frame, dan daftar komponen yang akan dibuat. Dibuang satu per satu saat scene asli jadi.
export const ScenePlaceholder: React.FC<Props> = ({
  code,
  title,
  from,
  duration,
  onScreen,
  needs,
  countdownFrom,
}) => {
  const frame = useCurrentFrame(); // frame LOKAL scene
  const theme = useTheme();
  const t = Math.min(1, frame / Math.max(1, duration - 1));
  const drift = Math.sin(frame / 14) * 18;
  const countdown = countdownFrom === undefined ? null : Math.max(0, countdownFrom - Math.floor(frame / 30));
  const urgent = countdown !== null && countdown <= 3;

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${world.skyTop} 0%, ${world.skyHorizon} 100%)`}}>
      {/* matahari: penanda bahwa dunia "hidup" sejak frame 0 */}
      <div
        style={{
          position: "absolute",
          right: 260 + drift,
          top: 140 - drift * 0.4,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: world.sun,
          opacity: 0.85,
        }}
      />

      {countdown !== null ? (
        <div
          style={{
            position: "absolute",
            top: 80,
            left: 0,
            right: 0,
            textAlign: "center",
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: extraType.countdown,
            lineHeight: 1,
            color: urgent ? world.signalRed : theme.colors.textInverse,
            textShadow: `0 6px 0 ${theme.colors.secondary}59, 0 18px 40px ${theme.colors.secondary}4D`,
            transform: urgent ? `translateX(${Math.sin(frame * 2.2) * 3}px)` : undefined,
          }}
        >
          {countdown}
        </div>
      ) : null}

      <div
        style={{
          position: "absolute",
          left: SAFE.left,
          right: SAFE.right,
          bottom: SAFE.bottom,
          padding: "36px 56px 44px",
          borderRadius: 40,
          background: `${theme.colors.surface}D9`, // putih 85%
          boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 24px 60px ${theme.colors.secondary}26`,
        }}
      >
        <div style={{display: "flex", alignItems: "center", gap: 24, marginBottom: 20}}>
          <div
            style={{
              padding: "6px 28px",
              borderRadius: 999,
              background: theme.colors.primary,
              color: theme.colors.textInverse,
              fontFamily: theme.fonts.heading,
              fontWeight: 800,
              fontSize: 40,
            }}
          >
            {code}
          </div>
          <div style={{fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 44, color: theme.colors.text}}>
            {title}
          </div>
          <div
            style={{
              marginLeft: "auto",
              fontFamily: theme.fonts.body,
              fontWeight: 600,
              fontSize: 32,
              color: `${theme.colors.secondary}B3`,
            }}
          >
            f{frame}/{duration} · global f{from + frame}
          </div>
        </div>

        {onScreen.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: theme.fonts.heading,
              fontWeight: 800,
              fontSize: 80,
              lineHeight: 1.1,
              color: theme.colors.text,
            }}
          >
            {line}
          </div>
        ))}

        <div
          style={{
            marginTop: 20,
            fontFamily: theme.fonts.body,
            fontWeight: 600,
            fontSize: 30,
            lineHeight: 1.3,
            color: `${theme.colors.secondary}B3`,
          }}
        >
          Placeholder · akan diisi: {needs.join(" · ")}
        </div>

        <div style={{marginTop: 24, height: 10, borderRadius: 5, background: `${theme.colors.secondary}24`}}>
          <div style={{width: `${t * 100}%`, height: "100%", borderRadius: 5, background: theme.colors.primary}} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
