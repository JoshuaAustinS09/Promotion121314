import React from "react";
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {extraType} from "../theme";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby} from "../3d/Lobby";
import {SitoInView} from "../3d/SitoInView";
import {PriceCard} from "../2d/PriceCard";
import {SkyBackdrop} from "../components/SkyBackdrop";

// P2 Harga, frame 585-690 (19.5-23.0 dtk). Kamera + Sito melanjutkan pose akhir P1 (fase sin dilanjutkan dengan g = f + 420).
// Sito pindah ke kanan-bawah dan "menunjuk" kartu: badan menghadap kartu, miring ke arahnya, dan menyodok pelan tiap ~28 frame
// (SitoMesh tidak punya lengan). Teks (persis konsep): "Landing Page" + "Mulai Rp500.000". SFX #11 sudah di audio.ts f585.

const D = scenes.p2.duration; // 105
const FOV = 40;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const G0 = scenes.s3.duration + scenes.s4.duration + scenes.s5.duration + scenes.p1.duration; // 420

const camPose = (f: number): CameraPose => {
  const g = f + G0;
  return {
    position: [0.9 + Math.sin(g / 17) * 0.04, 2.1 + Math.sin(g / 11) * 0.02, -16.2 - 2.4 * clamp01(f / (D - 1))],
    target: [0.9, 3.0, -55],
    roll: Math.sin(g / 26) * 0.004,
    fov: FOV,
  };
};

const SITO = {dist: 9, scale: 1.5, r: 3.9, u: -1.1, fromR: 3.0, fromU: 0.35};
const MOVE = 20; // frame Sito sampai di posisi baru

const sitoAt = (f: number) => {
  const g = f + scenes.p1.duration; // fase gerak "melayang" P1 dilanjutkan
  const t = clamp01(f / MOVE);
  const e = Easing.out(Easing.cubic)(t);
  let r = SITO.fromR + (SITO.r - SITO.fromR) * e;
  let u = SITO.fromU + Math.sin(g / 13) * 0.05 + (SITO.u - SITO.fromU - Math.sin(g / 13) * 0.05) * e;
  u += 0.55 * 4 * t * (1 - t); // lompat kecil saat pindah

  // sodokan menunjuk kartu: berulang tiap 28 frame mulai f26
  const k = f - 26;
  const pulse = k >= 0 ? Math.max(0, Math.sin(((k % 28) / 28) * Math.PI * 1.0)) : 0;
  const point = Easing.inOut(Easing.cubic)(clamp01((f - 14) / 14)); // 0 -> 1: mulai menghadap kartu

  r -= 0.2 * pulse;
  const land = f - MOVE;
  const bump = land >= 0 ? Math.exp(-land / 5) * Math.cos(land * 0.85) : 0;
  const squashY = 1 - 0.18 * bump;
  const squashX = 1 + 0.12 * bump;
  u -= (1 - squashY) * 1.05 * SITO.scale; // kaki tetap menapak

  const rotY = Math.sin(104 / 21) * 0.3 * (1 - point) - 0.5 * point - 0.1 * pulse;
  const rotZ = Math.sin(g / 17) * 0.02 * (1 - point) + (0.09 + 0.06 * pulse) * point;
  const blink = f >= 58 && f <= 61 ? 0.1 : 1;
  return {r, u, sito: {squashX, squashY, rotY, rotZ, blink, lookX: -0.05 - 0.09 * point, lookY: 0.01}};
};

export const P2Harga: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..104
  const {width, height} = useVideoConfig();

  const pose = camPose(frame);
  const worldFrame = scenes.p2.from + frame;
  const sito = sitoAt(frame);

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows flat camera={{fov: FOV, near: 0.1, far: 400, position: [0.9, 2.1, -16.2]}}>
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          <SitoInView pose={pose} dist={SITO.dist} r={sito.r} u={sito.u} scale={SITO.scale} sito={sito.sito} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* kartu harga faux-3D, kiri-atas; Sito di kanan-bawah menunjuk ke arahnya */}
      <div style={{position: "absolute", left: 130, top: 150}}>
        <PriceCard title="Landing Page" lead="Mulai" price="Rp500.000" delay={0} priceSize={extraType.price - 20} />
      </div>
    </AbsoluteFill>
  );
};
