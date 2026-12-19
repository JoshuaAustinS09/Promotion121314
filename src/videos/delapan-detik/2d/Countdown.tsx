import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {brand, extraType, world} from "../theme";

// Hitung mundur faux-3D (konsep: Manrope ExtraBold 380-420 px, putih + bayangan berlapis,
// 3 detik terakhir merah sinyal #E5322D, flip kecil tiap detik, getar halus di 3-2-1).
// Pakai ulang di S5: <Countdown from={4} /> (frame lokal scene; 1 angka = `perSecond` frame, default 30).
//
// Angka saat frame lokal f: n = from - floor(f / perSecond), minimal 0.
// S4: from=8 -> tampil 8,7,6,5. S5: from=4 -> tampil 4,3,2,1 (angka 0 baru di frame 480 = awal P1).
type CountdownProps = {
  from: number;
  perSecond?: number; // frame per angka
  fontSize?: number; // default extraType.countdown (400)
  depth?: number; // jumlah lapisan sisi tebal palsu
};

export const Countdown: React.FC<CountdownProps> = ({from, perSecond = 30, fontSize = extraType.countdown, depth = 12}) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const tick = Math.floor(frame / perSecond);
  const n = Math.max(0, from - tick);
  const local = frame - tick * perSecond; // 0..29 di dalam satu detik
  const red = n <= 3;
  const face = red ? world.signalRed : theme.colors.textInverse;
  const side = brand.navy; // sisi tebal palsu selalu navy (warna dari palet)

  // flip kecil di awal tiap detik
  const flip = interpolate(local, [0, 9], [0, 1], {extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic)});
  const rotX = (1 - flip) * -70;
  const pop = 1 + (1 - flip) * 0.14;
  const alpha = Math.min(1, flip * 1.6);

  // getar halus di 3-2-1
  const shake = red ? Math.sin(frame * 2.7) * 3 + Math.sin(frame * 4.1) * 1.5 : 0;
  const float = Math.sin(frame / 14) * 8; // melayang pelan

  const style: React.CSSProperties = {
    fontFamily: theme.fonts.heading,
    fontWeight: 800,
    fontSize,
    lineHeight: 1,
    whiteSpace: "nowrap",
    position: "absolute",
    left: 0,
    top: 0,
  };
  const layers = Array.from({length: depth}, (_, i) => depth - i); // dari paling dalam ke paling dekat

  return (
    <div style={{perspective: 1400, width: fontSize * 0.75, height: fontSize}}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height: "100%",
          opacity: alpha,
          transformStyle: "preserve-3d",
          transform: `translate(${shake}px, ${float}px) rotateX(${rotX}deg) rotateY(-14deg) rotateZ(-3deg) scale(${pop})`,
        }}
      >
        {/* bayangan jatuh berlapis */}
        <div style={{...style, color: "transparent", textShadow: `0 30px 60px ${theme.colors.secondary}40, 0 12px 24px ${theme.colors.secondary}40`, transform: `translate(${depth}px, ${depth}px)`}}>
          {n}
        </div>
        {/* sisi tebal palsu */}
        {layers.map((d) => (
          <div key={d} style={{...style, color: side, opacity: 0.9, transform: `translate(${d * 0.9}px, ${d}px)`}}>
            {n}
          </div>
        ))}
        {/* muka angka */}
        <div style={{...style, color: face, textShadow: `0 4px 0 ${side}55`}}>{n}</div>
      </div>
    </div>
  );
};
