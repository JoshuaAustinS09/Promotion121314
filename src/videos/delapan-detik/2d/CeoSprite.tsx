import React from "react";
import {Easing, interpolate} from "remotion";
import {world} from "../theme";

// ---------------------------------------------------------------------------------------------
// CEO 2D yang dibuat seolah 3D (konsep: "CEO (2D, tanpa nama, dibuat seolah 3D)").
// Cara faux-3D: gradasi pencahayaan, duplikat bergeser sebagai "sisi tebal", dan bagian wajah yang
// bergeser lebih jauh dari kepala saat menoleh (parallax kecil) sehingga kepala terasa berputar.
//
// Penempatan: scene menghitung posisi layar pinggul, skala px/unit, garis tepi meja, dan titik tangan dari
// kamera 3D yang sama, jadi CEO "duduk" di kursi 3D dan tubuh bawahnya tertutup meja.
// Dua layer berpotongan komplementer di `clipY`: layer BADAN (di atas garis) dan layer LENGAN (di bawah garis).
// Semua warna dari palet konsep (kulit = woodWarm, jas = concrete, kemeja = paper, dasi = busRed, rambut = chair).
//
// Animasi (semua dari frame): napas, kedip, mengetuk meja (tangan kanan), melirik jam (kepala + mata ke kanan).
// ---------------------------------------------------------------------------------------------

type P = {x: number; y: number};

type CeoSpriteProps = {
  frame: number; // frame LOKAL scene
  hip: P; // pinggul di layar (px)
  pxPerUnit: number; // px per unit dunia pada jarak CEO
  clipY: number; // y layar tepi jauh meja; di bawah garis ini, badan tertutup meja
  handL: P; // titik tangan kiri/kanan di layar (px), di atas meja
  handR: P;
  size?: number; // pengali gaya kartun (default 1.35)
  glance?: [number, number, number, number]; // frame: mulai menoleh, tertahan, mulai kembali, selesai
  down?: number; // 0..1 menunduk (kepala turun, mata ke bawah, mulut datar). Dipakai S5. Default 0 = perilaku S2
  tap?: boolean; // false = tidak mengetuk meja (S5). Default true
};

const SKIN = world.woodWarm;
const JACKET = world.concrete;
const SHIRT = world.paper;
const TIE = world.busRed;
const HAIR = world.chair;
const NAVY_A = (a: number) => `rgba(16,31,56,${a})`;
const WHITE_A = (a: number) => `rgba(255,255,255,${a})`;

const U = 28; // panjang lengan atas (unit desain: 100 = 1 unit dunia)
const F = 26; // panjang lengan bawah

// IK dua tulang: cari siku dari bahu S dan tangan H.
const solveArm = (S: [number, number], H: [number, number], side: 1 | -1) => {
  let dx = H[0] - S[0];
  let dy = H[1] - S[1];
  let d = Math.hypot(dx, dy) || 0.001;
  const maxD = U + F - 0.5;
  const minD = Math.abs(U - F) + 0.5;
  if (d > maxD || d < minD) {
    const s = (d > maxD ? maxD : minD) / d;
    dx *= s;
    dy *= s;
    d = d > maxD ? maxD : minD;
  }
  const hx = S[0] + dx;
  const hy = S[1] + dy;
  const a = (U * U - F * F + d * d) / (2 * d);
  const h = Math.sqrt(Math.max(0, U * U - a * a));
  const ux = dx / d;
  const uy = dy / d;
  const px = S[0] + ux * a;
  const py = S[1] + uy * a;
  const e1: [number, number] = [px - uy * h, py + ux * h];
  const e2: [number, number] = [px + uy * h, py - ux * h];
  const elbow = e1[0] * side > e2[0] * side ? e1 : e2; // siku menekuk ke luar
  return {elbow, hand: [hx, hy] as [number, number]};
};

const Arm: React.FC<{S: [number, number]; H: [number, number]; side: 1 | -1; gid: string}> = ({S, H, side, gid}) => {
  const {elbow, hand} = solveArm(S, H, side);
  const pts = `${S[0]},${S[1]} ${elbow[0]},${elbow[1]} ${hand[0]},${hand[1]}`;
  // manset kemeja: 20% terakhir lengan bawah
  const cx = elbow[0] + (hand[0] - elbow[0]) * 0.78;
  const cy = elbow[1] + (hand[1] - elbow[1]) * 0.78;
  return (
    <g strokeLinecap="round" strokeLinejoin="round" fill="none">
      <polyline points={pts} stroke={NAVY_A(0.22)} strokeWidth={15} transform="translate(1.8,2.4)" />
      <polyline points={pts} stroke={JACKET} strokeWidth={15} />
      <polyline points={pts} stroke={`url(#${gid})`} strokeWidth={15} />
      <polyline points={pts} stroke={WHITE_A(0.22)} strokeWidth={4} transform="translate(-2.2,-1.2)" />
      <line x1={cx} y1={cy} x2={hand[0]} y2={hand[1]} stroke={SHIRT} strokeWidth={15.5} />
      <circle cx={hand[0]} cy={hand[1]} r={7.6} fill={SKIN} stroke="none" />
      <circle cx={hand[0] - 2} cy={hand[1] - 2.4} r={3.2} fill={WHITE_A(0.22)} stroke="none" />
    </g>
  );
};

const Defs: React.FC<{p: string}> = ({p}) => (
  <defs>
    {/* bayangan jas: navy transparan makin gelap ke kanan (cahaya dari kiri) */}
    <linearGradient id={`${p}-jshade`} x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#101F38" stopOpacity={0} />
      <stop offset="0.5" stopColor="#101F38" stopOpacity={0.04} />
      <stop offset="1" stopColor="#101F38" stopOpacity={0.3} />
    </linearGradient>
    <radialGradient id={`${p}-skinhi`} cx="0.34" cy="0.28" r="0.75">
      <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.3} />
      <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
    </radialGradient>
    <radialGradient id={`${p}-skinsh`} cx="0.7" cy="0.75" r="0.8">
      <stop offset="0.4" stopColor="#101F38" stopOpacity={0} />
      <stop offset="1" stopColor="#101F38" stopOpacity={0.3} />
    </radialGradient>
  </defs>
);

export const CeoSprite: React.FC<CeoSpriteProps> = ({
  frame,
  hip,
  pxPerUnit,
  clipY,
  handL,
  handR,
  size = 1.35,
  glance = [46, 56, 72, 82],
  down = 0,
  tap = true,
}) => {
  const k = (pxPerUnit * size) / 100; // px per unit desain
  const W = 1920;
  const H = 1080;

  // ---- animasi ----
  const breath = 1 + Math.sin(frame / 15) * 0.012 - down * 0.05;
  const g = interpolate(frame, glance, [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const blinkPhase = frame % 90;
  const blink = blinkPhase >= 38 && blinkPhase <= 41 ? 0.1 : 1;
  const tapActive = interpolate(frame, [4, 10, 80, 89], [0, 1, 1, 0.6], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const tapLift = (tap ? tapActive : 0) * 14 * Math.pow(Math.max(0, Math.sin(frame * 0.8)), 2); // px layar, tangan kanan terangkat lalu "mengetuk"

  // titik tangan -> koordinat desain (pinggul = 0,0)
  const toLocal = (p: P, lift = 0): [number, number] => [(p.x - hip.x) / k, (p.y - lift - hip.y) / k];
  const SL: [number, number] = [-22, -50];
  const SR: [number, number] = [22, -50];
  const hl = toLocal(handL);
  const hr = toLocal(handR, tapLift);

  const headX = g * 4.5;
  const faceShift = g * 3.2;
  const pupilShift = g * 1.9;

  const body = (
    <>
      {/* sisi tebal palsu (duplikat bergeser) */}
      <path d="M -17,40 L -16,0 L -24,-48 Q -24,-56 -17,-57 L 17,-57 Q 24,-56 24,-48 L 16,0 L 17,40 Z" fill={NAVY_A(0.3)} transform="translate(4,3)" />
      <g transform={`scale(1 ${breath})`}>
        {/* jas */}
        <path d="M -17,40 L -16,0 L -24,-48 Q -24,-56 -17,-57 L 17,-57 Q 24,-56 24,-48 L 16,0 L 17,40 Z" fill={JACKET} />
        <path d="M -17,40 L -16,0 L -24,-48 Q -24,-56 -17,-57 L 17,-57 Q 24,-56 24,-48 L 16,0 L 17,40 Z" fill="url(#ceo-b-jshade)" />
        <path d="M -24,-48 Q -24,-56 -17,-57 L -8,-57 L -12,0 L -16,0 Z" fill={WHITE_A(0.14)} />
        {/* kemeja + dasi */}
        <polygon points="-7.5,-57 7.5,-57 0,-33" fill={SHIRT} />
        <polygon points="-3,-56 3,-56 4.6,-35 0,-27 -4.6,-35" fill={TIE} />
        <polygon points="-3,-56 0,-55 0,-27 -4.6,-35" fill={NAVY_A(0.22)} />
        {/* leher */}
        <rect x={-6} y={-64} width={12} height={9} rx={2} fill={SKIN} />
        <rect x={-6} y={-64} width={12} height={4} fill={NAVY_A(0.25)} />

        {/* kepala */}
        <g transform={`translate(${headX} ${down * 5}) rotate(${g * 5} 0 -62)`}>
          <ellipse cx={-14} cy={-76} rx={3} ry={4.6} fill={SKIN} />
          <ellipse cx={14} cy={-76} rx={3} ry={4.6} fill={SKIN} />
          <ellipse cx={0} cy={-77} rx={14} ry={16.5} fill={SKIN} />
          <ellipse cx={0} cy={-77} rx={14} ry={16.5} fill="url(#ceo-b-skinhi)" />
          <ellipse cx={0} cy={-77} rx={14} ry={16.5} fill="url(#ceo-b-skinsh)" />
          {/* rambut */}
          <path d="M -14.6,-80 Q -15.5,-97.5 0,-97.5 Q 15.5,-97.5 14.6,-80 Q 10,-89 0,-89 Q -10,-89 -14.6,-80 Z" fill={HAIR} />
          <path d="M -9,-95 Q 0,-99 9,-95" stroke={WHITE_A(0.25)} strokeWidth={1.6} fill="none" strokeLinecap="round" />
          {/* wajah: bergeser lebih jauh dari kepala saat menoleh */}
          <g transform={`translate(${faceShift} ${down * 4.5})`}>
            <path d="M -9.5,-84.5 L -2.5,-85.5" stroke={HAIR} strokeWidth={1.7} strokeLinecap="round" />
            <path d="M 2.5,-85.5 L 9.5,-84.5" stroke={HAIR} strokeWidth={1.7} strokeLinecap="round" />
            {[-5.6, 5.6].map((ex) => (
              <g key={ex} transform={`translate(${ex} -78.5) scale(1 ${blink * (1 - 0.4 * down)})`}>
                <ellipse cx={0} cy={0} rx={3.9} ry={3.3} fill="#FFFFFF" />
                <circle cx={pupilShift} cy={0.2 + down * 1.2} r={1.9} fill={HAIR} />
                <circle cx={pupilShift + 0.7} cy={-0.5} r={0.6} fill="#FFFFFF" />
              </g>
            ))}
            <path d="M 0.5,-79 L -1.8,-73 L 1.8,-72.6" stroke={NAVY_A(0.3)} strokeWidth={1.2} fill="none" strokeLinecap="round" strokeLinejoin="round" />
            {/* senyum miring (yakin menang) -> mulut datar menurun saat menunduk */}
            <path
              d={down > 0.5 ? "M -5,-67 Q 0,-69.4 5,-67" : "M -5,-67.5 Q 0.5,-64.6 6,-69"}
              stroke={HAIR}
              strokeWidth={1.7}
              fill="none"
              strokeLinecap="round"
            />
          </g>
        </g>
      </g>
      <Arm S={SL} H={hl} side={-1} gid="ceo-b-jshade" />
      <Arm S={SR} H={hr} side={1} gid="ceo-b-jshade" />
    </>
  );

  const layerStyle: React.CSSProperties = {position: "absolute", left: 0, top: 0, width: W, height: H};

  return (
    <>
      {/* layer BADAN: hanya bagian di atas tepi meja */}
      <div style={{...layerStyle, clipPath: `inset(0 0 ${Math.max(0, H - clipY)}px 0)`}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Defs p="ceo-b" />
          <g transform={`translate(${hip.x} ${hip.y}) scale(${k})`}>{body}</g>
        </svg>
      </div>
      {/* layer LENGAN: lengan + tangan yang berada di atas permukaan meja (di bawah garis) */}
      <div style={{...layerStyle, clipPath: `inset(${Math.max(0, clipY)}px 0 0 0)`}}>
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          <Defs p="ceo-f" />
          <g transform={`translate(${hip.x} ${hip.y}) scale(${k})`}>
            <Arm S={SL} H={hl} side={-1} gid="ceo-f-jshade" />
            <Arm S={SR} H={hr} side={1} gid="ceo-f-jshade" />
          </g>
        </svg>
      </div>
    </>
  );
};
