import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {extraType} from "../theme";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby} from "../3d/Lobby";
import {SitoInView} from "../3d/SitoInView";
import {CtaPanel} from "../2d/CtaPanel";
import {SkyBackdrop} from "../components/SkyBackdrop";

// CTA, frame 780-900 (26.0-30.0 dtk). Panel putih "DM Siteworthy" + tombol "Kirim DM Sekarang". SFX #13 di f780 (panel scale-in),
// #14 di f840 (tombol ditekan = frame lokal 60), keduanya sudah di audio.ts. Kota tetap bergerak dan di-blur ringan (CSS backdrop-filter,
// hanya di sisi kiri-tengah lewat mask supaya Sito di kanan tetap tajam). Sito menunjuk tombol: menghadap ke sana, menyodok f46-60, lompat senang saat klik.
// Teks persis konsep. Layar CTA penuh dari ~f20 sampai f119 (lebih dari 3 detik).

const D = scenes.cta.duration; // 120
const FOV = 40;
const PRESS = 60;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const G0 = scenes.s3.duration + scenes.s4.duration + scenes.s5.duration + scenes.p1.duration + scenes.p2.duration + scenes.p3.duration; // 615

const camPose = (f: number): CameraPose => {
  const g = f + G0;
  return {
    position: [0.9 + Math.sin(g / 17) * 0.04, 2.1 + Math.sin(g / 11) * 0.02, -20.7 - 1.8 * clamp01(f / (D - 1))],
    target: [0.9, 3.0, -55],
    roll: Math.sin(g / 26) * 0.004,
    fov: FOV,
  };
};

const SITO = {dist: 9, scale: 1.3, r: 4.15, u: -1.4, fromR: 3.9, fromU: -0.8};
const MOVE = 16;

const sitoAt = (f: number) => {
  const g = f + scenes.p3.duration + scenes.p2.duration + scenes.p1.duration;
  const t = clamp01(f / MOVE);
  const e = Easing.out(Easing.cubic)(t);
  let r = SITO.fromR + (SITO.r - SITO.fromR) * e;
  let u = SITO.fromU + (SITO.u - SITO.fromU) * e + Math.sin(g / 13) * 0.05 + 0.4 * 4 * t * (1 - t);

  // menyodok ke arah tombol (f46-60), lalu lompat senang saat klik (f60-76)
  const lunge = Easing.inOut(Easing.cubic)(clamp01((f - 46) / 14)) * (1 - clamp01((f - PRESS - 2) / 8));
  r -= 0.3 * lunge;
  u += 0.12 * lunge;
  const th = clamp01((f - PRESS) / 16);
  u += 0.45 * 4 * th * (1 - th);

  const land = f - MOVE;
  const bump = (land >= 0 ? Math.exp(-land / 5) * Math.cos(land * 0.85) : 0) + (f >= PRESS + 16 ? Math.exp(-(f - PRESS - 16) / 5) * Math.cos((f - PRESS - 16) * 0.85) : 0);
  const squashY = 1 - 0.18 * bump;
  const squashX = 1 + 0.12 * bump;
  u -= (1 - squashY) * 1.05 * SITO.scale;

  const face = Easing.inOut(Easing.cubic)(clamp01((f - 6) / 14));
  const rotY = -0.18 * (1 - face) - 0.5 * face - 0.1 * lunge;
  const rotZ = 0.05 * (1 - face) + (0.1 + 0.06 * lunge) * face;
  const blink = f >= 90 && f <= 93 ? 0.1 : 1;
  return {r, u, sito: {squashX, squashY, rotY, rotZ, blink, lookX: -0.03 - 0.1 * face, lookY: 0.04 * face}};
};

export const CTA: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..119
  const {width, height} = useVideoConfig();

  const pose = camPose(frame);
  const worldFrame = scenes.cta.from + frame;
  const sito = sitoAt(frame);
  const blurIn = interpolate(frame, [0, 18], [0, 1], clamp);
  const mask = "linear-gradient(90deg, #000 0%, #000 60%, transparent 78%)";

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows flat camera={{fov: FOV, near: 0.1, far: 400, position: [0.9, 2.1, -20.7]}}>
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          <SitoInView pose={pose} dist={SITO.dist} r={sito.r} u={sito.u} scale={SITO.scale} sito={sito.sito} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* blur ringan di belakang panel (kiri-tengah saja; Sito di kanan tetap tajam) */}
      <AbsoluteFill style={{backdropFilter: "blur(5px)", WebkitBackdropFilter: "blur(5px)", opacity: blurIn, maskImage: mask, WebkitMaskImage: mask}} />

      <div style={{position: "absolute", left: 96, top: 150}}>
        <CtaPanel title="DM Siteworthy" button="Kirim DM Sekarang" delay={0} pressAt={PRESS} titleSize={extraType.cta - 10} />
      </div>
    </AbsoluteFill>
  );
};
