import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {C} from "./palette";
import {Limb, SkinCircle} from "./Skin";

export type MasMood = "netral" | "senyum" | "kaget" | "melongo";
export type MasPose = "diam" | "lap" | "tuang" | "jempol" | "hp";

type Props = {
  x: number; // posisi pinggang (koordinat dunia)
  y: number;
  apronColor: string; // kiri sage, kanan terracotta
  flip?: boolean; // cermin (dipakai kembaran kanan)
  mood?: MasMood;
  pose?: MasPose;
  look?: number; // arah wajah: 0 = ke kamera, -1/1 = menyamping (ikut tercermin kalau flip)
  poseT?: number; // 0..1 progres pose "tuang" (dikendalikan scene). Kosong = loop otomatis
  scale?: number;
  frameOffset?: number; // geser waktu animasi (napas, lap)
  blinkOffset?: number; // geser jadwal kedip. Mirror gag S4: samakan untuk dua kembaran
};

// Warna & outline disesuaikan ke palet "Buka Sekaligus Tutup"
const story = {ink: C.slate, cream: C.mint, creamCool: C.peach, deepSage: C.teal};
const extra = {outline: 4, shadowOpacity: 0.15};
const INK = story.ink;
const SW = extra.outline;
const SH_L = {x: -62, y: -100}; // bahu kiri (sisi kiri layar)
const SH_R = {x: 62, y: -100};

// Mas Warung 2D. Titik (0,0) = pinggang/tinggi meja; kepala di atas (y negatif).
export const MasWarung: React.FC<Props> = ({
  x,
  y,
  apronColor,
  flip = false,
  mood = "netral",
  pose = "diam",
  poseT,
  look = 0,
  scale = 1,
  frameOffset = 0,
  blinkOffset = 0,
}) => {
  const f = useCurrentFrame() + frameOffset;

  // 🫁 napas + 👀 kedip (tutup 4 frame tiap 90 frame)
  const breath = 1 + 0.015 * Math.sin(f / 15);
  const b = (((f + blinkOffset) % 90) + 90) % 90;
  const wide = mood === "kaget" || mood === "melongo";
  const eyeR = wide ? 11 : 9;
  const eyeRy = b < 4 ? interpolate(b, [0, 2, 4], [eyeR, 1.2, eyeR]) : eyeR;

  // progres tuang: dari scene, atau loop 60 frame
  const t = poseT ?? ((((f % 60) + 60) % 60) / 60);
  const tilt = interpolate(t, [0, 0.3, 0.75, 1], [0, -35, -35, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const pouring = tilt < -20;

  // lap gelas: tangan kanan memutar kecil
  const a = f * 0.25;
  const rag = {x: -20 + Math.cos(a) * 18, y: -72 + Math.sin(a) * 12};

  const arms = () => {
    switch (pose) {
      case "lap":
        return (
          <>
            <Limb d={`M ${SH_L.x} ${SH_L.y} Q -95 -55 -35 -45`} />
            <SkinCircle cx={-35} cy={-45} r={16} />
            {/* gelas bening */}
            <rect x={-55} y={-102} width={40} height={56} rx={6} fill={story.creamCool} fillOpacity={0.7} stroke={INK} strokeWidth={SW} />
            {/* lap */}
            <rect x={rag.x - 22} y={rag.y - 16} width={44} height={32} rx={8} fill={story.cream} stroke={INK} strokeWidth={SW} transform={`rotate(${Math.sin(a) * 12} ${rag.x} ${rag.y})`} />
            <Limb d={`M ${SH_R.x} ${SH_R.y} Q 70 -40 ${rag.x + 10} ${rag.y + 4}`} />
            <SkinCircle cx={rag.x + 10} cy={rag.y + 4} r={16} />
          </>
        );
      case "tuang":
        return (
          <>
            {/* cangkir di tangan kiri */}
            <Limb d={`M ${SH_L.x} ${SH_L.y} Q -90 -30 -30 -22`} />
            <rect x={-40} y={-58} width={46} height={40} rx={8} fill={story.creamCool} stroke={INK} strokeWidth={SW} />
            <SkinCircle cx={-30} cy={-22} r={16} />
            {/* aliran kopi */}
            {pouring ? <line x1={-17} y1={-82} x2={-17} y2={-56} stroke={INK} strokeWidth={8} strokeLinecap="round" /> : null}
            {/* teko */}
            <g transform={`translate(40 -120) rotate(${tilt})`}>
              <path d="M -30 -4 L -70 0" stroke={story.deepSage} strokeWidth={12} strokeLinecap="round" />
              <path d="M -30 -4 L -70 0" stroke={INK} strokeWidth={SW} fill="none" />
              <ellipse cx={0} cy={0} rx={38} ry={30} fill={story.deepSage} stroke={INK} strokeWidth={SW} />
              <path d="M 30 -16 Q 56 0 30 18" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
            </g>
            <Limb d={`M ${SH_R.x} ${SH_R.y} Q 108 -70 78 -120`} />
            <SkinCircle cx={78} cy={-120} r={16} />
          </>
        );
      case "hp":
        return (
          <>
            <Limb d={`M ${SH_L.x} ${SH_L.y} Q -95 -30 -26 -52`} />
            <Limb d={`M ${SH_R.x} ${SH_R.y} Q 95 -30 26 -52`} />
            <rect x={-28} y={-108} width={56} height={90} rx={10} fill={INK} />
            <rect x={-22} y={-100} width={44} height={72} rx={4} fill={C.mint} />
            <SkinCircle cx={-28} cy={-52} r={16} />
            <SkinCircle cx={28} cy={-52} r={16} />
          </>
        );
      case "jempol":
        return (
          <>
            <Limb d={`M ${SH_L.x} ${SH_L.y} Q -90 -50 -70 -10`} />
            <SkinCircle cx={-70} cy={-10} r={16} />
            <Limb d={`M ${SH_R.x} ${SH_R.y} Q 120 -140 95 -225`} />
            <SkinCircle cx={95} cy={-225} r={20} />
            <rect x={88} y={-268} width={14} height={34} rx={7} fill={story.cream} stroke={INK} strokeWidth={SW} />
          </>
        );
      default:
        return (
          <>
            <Limb d={`M ${SH_L.x} ${SH_L.y} Q -90 -50 -70 -10`} />
            <SkinCircle cx={-70} cy={-10} r={16} />
            <Limb d={`M ${SH_R.x} ${SH_R.y} Q 90 -50 70 -10`} />
            <SkinCircle cx={70} cy={-10} r={16} />
          </>
        );
    }
  };

  const mouth = () => {
    if (mood === "senyum") return <path d="M -20 -170 Q 0 -150 20 -170" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
    if (mood === "kaget") return <ellipse cx={0} cy={-163} rx={9} ry={12} fill={INK} />;
    if (mood === "melongo") return <ellipse cx={0} cy={-160} rx={14} ry={18} fill={INK} />;
    return <path d="M -14 -165 L 14 -165" stroke={INK} strokeWidth={5} strokeLinecap="round" />;
  };

  const browY = wide ? -232 : -222;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* bayangan lembut */}
      <ellipse cx={0} cy={135} rx={80} ry={14} fill={INK} opacity={extra.shadowOpacity} />
      <g transform={`translate(0 120) scale(1 ${breath}) translate(0 -120)`}>
        {/* badan + celemek */}
        <rect x={-70} y={-140} width={140} height={260} rx={45} fill={story.creamCool} stroke={INK} strokeWidth={SW} />
        <path d="M -40 -80 L -25 -140 M 40 -80 L 25 -140" stroke={apronColor} strokeWidth={8} />
        <path d="M -50 -80 L 50 -80 L 58 120 L -58 120 Z" fill={apronColor} stroke={INK} strokeWidth={SW} strokeLinejoin="round" />
        <rect x={-24} y={-20} width={48} height={30} rx={6} fill="none" stroke={INK} strokeWidth={SW} opacity={0.5} />
        {/* kepala */}
        <SkinCircle cx={0} cy={-200} r={62} />
        <path d="M -64 -200 Q -64 -270 0 -270 Q 64 -270 64 -200 Q 40 -236 0 -232 Q -40 -236 -64 -200 Z" fill={INK} />
        <g transform={`translate(${look * 18} 0)`}>
        <path d={`M -34 ${browY} L -12 ${browY - 3} M 12 ${browY - 3} L 34 ${browY}`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        <ellipse cx={-22} cy={-198} rx={eyeR * 0.8} ry={eyeRy} fill={INK} />
        <ellipse cx={22} cy={-198} rx={eyeR * 0.8} ry={eyeRy} fill={INK} />
        {mouth()}
        </g>
        {arms()}
      </g>
    </g>
  );
};
