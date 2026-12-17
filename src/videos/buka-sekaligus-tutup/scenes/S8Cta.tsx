import React from "react";
import {AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {Perangkat} from "../components/Perangkat";
import {SubtitleVO} from "../components/SubtitleVO";
import {C} from "../components/palette";
import {inter, manrope} from "../components/fonts";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
// Ganti di sini kalau mau pakai kalimat versi "Landing page"
const HARGA = "Website mulai Rp500 ribu";

// Frame LOKAL 0-150 (global 750-900)
// 0-30 website | 24-30 perangkat naik | 30+ CTA diam | 45 klik | 50-80 denyut 2x
export const S8Cta: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const masuk = spring({frame, fps, config: {damping: 16}, from: 0.9, to: 1});
  const naik = interpolate(frame, [20, 34], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const scroll = interpolate(frame, [6, 30], [0, 260], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const scale = interpolate(naik, [0, 1], [1, 0.58]) * masuk;
  const top = interpolate(naik, [0, 1], [90, 30]);

  const tombol = spring({frame: frame - 26, fps, config: {damping: 12}});
  const klik = interpolate(frame, [45, 48, 52], [1, 0.95, 1], clamp);
  const denyut = frame >= 52 && frame < 82 ? 1 + 0.06 * Math.abs(Math.sin(((frame - 52) / 15) * Math.PI)) : 1;
  const harga = interpolate(frame, [34, 48], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

  return (
    <AbsoluteFill style={{backgroundColor: C.peach}}>
      <div style={{position: "absolute", left: 130, top, transform: `scale(${scale})`, transformOrigin: "top center"}}>
        <Perangkat scroll={scroll} />
      </div>
      <div style={{position: "absolute", left: 40, top: 30, fontFamily: inter, fontWeight: 600, fontSize: 30, color: C.slate, background: C.mint, padding: "8px 18px", borderRadius: 12}}>
        contoh desain
      </div>

      {frame >= 26 && (
        <div style={{position: "absolute", top: 560, width: "100%", display: "flex", justifyContent: "center"}}>
          <div style={{
            transform: `scale(${tombol * klik * denyut})`, background: C.teal, color: C.peach,
            borderRadius: 100, padding: "14px 80px", fontFamily: manrope, fontWeight: 800, fontSize: 130,
            whiteSpace: "nowrap", boxShadow: "0 20px 50px rgba(47,111,107,0.45)",
          }}>
            DM SITEWORTHY →
          </div>
        </div>
      )}

      <div style={{position: "absolute", top: 805, width: "100%", textAlign: "center", fontFamily: inter, fontWeight: 600, fontSize: 64, color: C.slate, opacity: harga, transform: `translateY(${(1 - harga) * 40}px)`}}>
        {HARGA}
      </div>

      <Sequence durationInFrames={90}>
        <SubtitleVO text="Website dari Siteworthy, mulai lima ratus ribu." framesPerWord={11} color={C.slate} shadow="none" />
      </Sequence>
      <Sequence from={90}>
        <SubtitleVO text="DM sekarang!" framesPerWord={10} color={C.teal} shadow="none" />
      </Sequence>
    </AbsoluteFill>
  );
};
