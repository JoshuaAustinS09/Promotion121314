import React from "react";
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {brand} from "../theme";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby} from "../3d/Lobby";
import {Contract} from "../3d/Contract";
import {SitoInView, viewToScreen} from "../3d/SitoInView";
import {LogoReveal} from "../2d/LogoReveal";
import {SkyBackdrop} from "../components/SkyBackdrop";

// P1 Reveal, frame 480-585 (16.0-19.5 dtk). Kamera melanjutkan pose akhir S5 (kontrak menempel di gedung seberang), lalu berayun
// ke arah jalan. Sito melompat masuk ke kota yang sama (dua lompatan, squash and stretch), logo Siteworthy muncul pertama kali.
// Teks (persis konsep): "Siteworthy" + "Bisnis Anda mudah dicek." SFX #10 (Sito muncul) sudah di audio.ts f480.

const D = scenes.p1.duration; // 105
const FOV = 40;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const G0 = scenes.s3.duration + scenes.s4.duration + scenes.s5.duration; // 315: fase sin() kamera dilanjutkan

// Titik kontrak di S5 (rumus sama dengan S5Twist/buildCity), supaya kontrak masih menempel di gedung yang sama di awal P1.
const landingZ = (near: number) => {
  let cursor = 62;
  for (let i = 0; cursor > -175; i++) {
    const d = 9 + random(`bd-1-${i}`) * 5;
    if (near > cursor - d - 0.8) return cursor - d / 2;
    cursor -= d + 0.8;
  }
  return near;
};
const LAND = {x: 8.45, y: 8.5, z: landingZ(-26)};

// Kamera: mulai tepat di pose akhir S5, lalu berayun (f3-31) ke pandangan jalan; setelah itu dolly pelan.
const camPose = (f: number): CameraPose => {
  const g = f + G0;
  const b = Easing.inOut(Easing.cubic)(clamp01((f - 3) / 28));
  const a: [number, number, number] = [0.2 + Math.sin(g / 17) * 0.04, 3.3 + Math.sin(g / 11) * 0.02, -13.8];
  const s: [number, number, number] = [0.9 + Math.sin(g / 17) * 0.04, 2.1 + Math.sin(g / 11) * 0.02, -13.8 - 2.4 * clamp01(f / (D - 1))];
  const ta: [number, number, number] = [LAND.x, LAND.y, LAND.z];
  const ts: [number, number, number] = [0.9, 3.0, -55];
  const lerp = (p: number[], q: number[]) => p.map((v, i) => v + (q[i] - v) * b) as [number, number, number];
  return {
    position: lerp(a, s),
    target: lerp(ta, ts),
    roll: Math.sin(g / 26) * 0.004 + 0.03 * Math.sin(Math.PI * b),
    fov: FOV,
  };
};

// ---- Gerak Sito (ruang kamera): lompatan besar dari kiri, mendarat (squash), lompatan kecil, lalu diam melayang ----
const SITO = {dist: 9, scale: 1.5, landR: 3.0, landU: 0.35};
const LEAP = 22; // frame mendarat pertama
const HOP0 = 30;
const HOP1 = 46; // frame mendarat kedua

const sitoAt = (f: number) => {
  const t = clamp01(f / LEAP);
  const e = Easing.out(Easing.cubic)(t);
  let r = -6.5 + (SITO.landR + 6.5) * e;
  let u = SITO.landU + 2.6 * 4 * t * (1 - t);
  let squashX = 1;
  let squashY = 1;

  if (f < LEAP) {
    const stretch = Math.sin(Math.PI * t);
    squashY = 1 + 0.12 * stretch;
    squashX = 1 - 0.08 * stretch;
  } else {
    r = SITO.landR;
  }
  // lompatan kecil kedua
  if (f >= HOP0 && f < HOP1) {
    const t2 = (f - HOP0) / (HOP1 - HOP0);
    u += 0.7 * 4 * t2 * (1 - t2);
    squashY += 0.05 * Math.sin(Math.PI * t2);
  }
  // pegas saat mendarat: lompatan 1 di f22 (penuh), lompatan 2 di f46 (setengah)
  const k1 = f - LEAP;
  const k2 = f - HOP1;
  const bump = (k1 >= 0 ? Math.exp(-k1 / 5) * Math.cos(k1 * 0.85) : 0) + (k2 >= 0 ? 0.5 * Math.exp(-k2 / 4) * Math.cos(k2 * 0.9) : 0);
  squashY -= 0.3 * bump;
  squashX += 0.2 * bump;
  // kaki tetap menapak: kompensasi karena SitoMesh diskalakan dari pusatnya
  u -= (1 - squashY) * 1.05 * SITO.scale;

  const settled = clamp01((f - 50) / 10);
  u += settled * Math.sin(f / 13) * 0.05; // melayang pelan
  const rotY = -(1 - e) * Math.PI * 1.1 + settled * Math.sin(f / 21) * 0.3 + (1 - settled) * 0.25; // berputar saat lompat, lalu goyang pelan
  const rotZ = -0.55 * (1 - t) + Math.sin(f / 17) * 0.02;
  const blink = f >= 66 && f <= 69 ? 0.1 : 1;
  return {r, u, sito: {squashX, squashY, rotY, rotZ, blink, lookX: -0.05, lookY: 0.01}};
};

export const P1Reveal: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..104
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  const pose = camPose(frame);
  const worldFrame = scenes.p1.from + frame;
  const sito = sitoAt(frame);

  // glow biru lembut di belakang Sito setelah mendarat (satu-satunya efek glow scene ini selain logo)
  const sp = viewToScreen(SITO.dist, SITO.landR, SITO.landU, FOV, width, height);
  const glow = clamp01((frame - 20) / 12) * (0.75 + 0.25 * Math.sin(frame / 9));

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          flat
          camera={{fov: FOV, near: 0.1, far: 400, position: [0.2, 3.3, -13.8]}}
        >
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          {/* kontrak dari S5, masih menempel di gedung seberang di awal scene */}
          <Contract position={[LAND.x, LAND.y, LAND.z]} rotation={[0, -Math.PI / 2, 0]} scale={1.8} />
          <SitoInView pose={pose} dist={SITO.dist} r={sito.r} u={sito.u} scale={SITO.scale} sito={sito.sito} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* glow di titik layar Sito */}
      <div
        style={{
          position: "absolute",
          left: sp.x - 420,
          top: sp.y - 420,
          width: 840,
          height: 840,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${brand.blue}38 0%, ${brand.blue}14 45%, ${brand.blue}00 70%)`,
          opacity: glow,
        }}
      />

      {/* logo Siteworthy (pertama kali muncul), kiri-tengah */}
      <div style={{position: "absolute", left: 200, top: 120}}>
        <LogoReveal delay={6} />
      </div>

      {/* tagline: panel kaca putih 85%, tengah-bawah */}
      <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center", paddingBottom: SAFE.bottom}}>
        <div
          style={{
            padding: "30px 56px 36px",
            borderRadius: 40,
            background: `${theme.colors.surface}D9`,
            boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 24px 60px ${theme.colors.secondary}26`,
            opacity: interpolate(frame, [32, 38], [0, 1], clamp),
          }}
        >
          <WordsIn text="Bisnis Anda mudah dicek." delay={34} stagger={4} fontSize={110} maxWidth={1560} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
