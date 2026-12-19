import React from "react";
import {AbsoluteFill, Easing, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {extraType} from "../theme";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby} from "../3d/Lobby";
import {SitoInView} from "../3d/SitoInView";
import {ThumbsUp} from "../3d/ThumbsUp";
import {Chip} from "../2d/Chip";
import {SkyBackdrop} from "../components/SkyBackdrop";

// P3 Jaminan, frame 690-780 (23.0-26.0 dtk). Kamera + Sito melanjutkan pose akhir P2 (fase sin g = f + 525).
// Dua chip pop bergantian: "7 hari" (f0, biru) dan "Revisi 1x" (f30, navy) = SFX #12 di f690/f720 (sudah di audio.ts).
// Sito melompat kecil di tiap pop, lalu tangan jempol 3D muncul di sisinya (f44) dan menyentak 2x. Teks persis konsep.

const D = scenes.p3.duration; // 90
const FOV = 40;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const G0 = scenes.s3.duration + scenes.s4.duration + scenes.s5.duration + scenes.p1.duration + scenes.p2.duration; // 525
const CHIP2 = 30;
const THUMB = 44;

const camPose = (f: number): CameraPose => {
  const g = f + G0;
  return {
    position: [0.9 + Math.sin(g / 17) * 0.04, 2.1 + Math.sin(g / 11) * 0.02, -18.6 - 2.1 * clamp01(f / (D - 1))],
    target: [0.9, 3.0, -55],
    roll: Math.sin(g / 26) * 0.004,
    fov: FOV,
  };
};

const SITO = {dist: 9, scale: 1.5, r: 3.9, u: -0.8, fromU: -1.1};

// lompatan kecil + squash saat mendarat, mulai di frame `at`
const hop = (f: number, at: number, h: number) => {
  const t = clamp01((f - at) / 14);
  const lift = f >= at ? h * 4 * t * (1 - t) : 0;
  const k = f - (at + 14);
  const bump = k >= 0 ? Math.exp(-k / 5) * Math.cos(k * 0.85) : 0;
  return {lift, bump};
};

const sitoAt = (f: number) => {
  const g = f + scenes.p2.duration + scenes.p1.duration;
  const e = Easing.inOut(Easing.cubic)(clamp01(f / 14)); // dari pose "menunjuk" P2 ke pose menghadap lensa
  const h1 = hop(f, 0, 0.35);
  const h2 = hop(f, CHIP2, 0.4);
  const h3 = hop(f, THUMB, 0.5);
  const bump = h1.bump * 0.5 + h2.bump + h3.bump;
  const squashY = 1 - 0.18 * bump;
  const squashX = 1 + 0.12 * bump;
  let u = SITO.fromU + (SITO.u - SITO.fromU) * e + Math.sin(g / 13) * 0.05 + h1.lift + h2.lift + h3.lift;
  u -= (1 - squashY) * 1.05 * SITO.scale; // kaki tetap menapak
  const rotY = -0.5 * (1 - e) - 0.18 * e + Math.sin(f / 21) * 0.06;
  const rotZ = 0.12 * (1 - e) + Math.sin(f / 17) * 0.02 + (f >= THUMB ? 0.05 : 0);
  const blink = f >= 70 && f <= 73 ? 0.1 : 1;
  return {u, sito: {squashX, squashY, rotY, rotZ, blink, lookX: -0.14 * (1 - e) - 0.03, lookY: 0.02}};
};

export const P3Jaminan: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..89
  const {width, height, fps} = useVideoConfig();

  const pose = camPose(frame);
  const worldFrame = scenes.p3.from + frame;
  const sito = sitoAt(frame);

  // jempol: muncul dengan overshoot (spring), lalu menyentak di f56 dan f72
  const appear = spring({frame: Math.max(0, frame - THUMB), fps, config: {damping: 11, stiffness: 140, mass: 0.7}});
  const pk = (at: number) => (frame >= at && frame < at + 10 ? Math.sin(((frame - at) / 10) * Math.PI) : 0);
  const pulse = Math.max(pk(THUMB + 12), pk(THUMB + 28));

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas width={width} height={height} shadows flat camera={{fov: FOV, near: 0.1, far: 400, position: [0.9, 2.1, -18.6]}}>
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          <SitoInView pose={pose} dist={SITO.dist} r={SITO.r} u={sito.u} scale={SITO.scale} sito={sito.sito} />
          {frame >= THUMB && (
            <ThumbsUp pose={pose} dist={8.4} r={SITO.r - 1.95} u={sito.u - 0.55} scale={1.15} appear={appear} pulse={pulse} rotY={0.25} rotZ={0.12} />
          )}
        </ThreeCanvas>
      </AbsoluteFill>

      {/* dua chip faux-3D, pop bergantian (stagger 30 frame) */}
      <div style={{position: "absolute", left: 250, top: 300}}>
        <Chip label="7 hari" delay={0} fontSize={extraType.chip} rotate={-4} tone="blue" heading depth={10} />
      </div>
      <div style={{position: "absolute", left: 640, top: 580}}>
        <Chip label="Revisi 1x" delay={CHIP2} fontSize={extraType.chip} rotate={3} tone="navy" heading depth={10} />
      </div>
    </AbsoluteFill>
  );
};
