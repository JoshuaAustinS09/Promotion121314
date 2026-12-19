import React from "react";
import {AbsoluteFill, Easing, interpolate, random, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby, LOBBY} from "../3d/Lobby";
import {Contract} from "../3d/Contract";
import {Countdown} from "../2d/Countdown";
import {CheckCard} from "../2d/CheckCard";
import {CeoSprite} from "../2d/CeoSprite";
import {SkyBackdrop} from "../components/SkyBackdrop";

// S5 Twist, frame 360-480 (12.0-16.0 dtk). Hitung mundur 4 -> 0 (tampil 4,3,2,1), tiga kartu centang menyala (f30/45/60 lokal
// = f390/405/420 global, sama dengan SFX #8), kontrak 3D meluncur melintasi kota dan mendarat di gedung seberang di f480 (SFX #9),
// CEO 2D menunduk di sudut selama 1 detik terakhir. Teks (persis konsep): "Bukan harga. Bukan kualitas. Tapi bukti."
// Kamera melanjutkan pose akhir S4 (menghadap lobi), lalu menyapu mengikuti kontrak.

const D = scenes.s5.duration; // 120
const FOV = 40;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const S34 = scenes.s3.duration + scenes.s4.duration; // 195: fase sin() kamera dilanjutkan dari S3+S4

// Titik pendaratan: tengah gedung sisi kanan (x +) yang memuat z ~ -26. Rumus yang sama dengan buildCity() di CityScene
// (random dengan seed yang sama), supaya kontrak tidak mendarat di celah antar gedung.
const landingZ = (near: number) => {
  let cursor = 62;
  for (let i = 0; cursor > -175; i++) {
    const d = 9 + random(`bd-1-${i}`) * 5;
    if (near > cursor - d - 0.8) return cursor - d / 2;
    cursor -= d + 0.8;
  }
  return near;
};
const LAND = {x: 8.45, y: 8.5, z: landingZ(-26)}; // x = fasad (8.5) dikurangi setengah tebal kontrak
const LAUNCH = 58; // frame lokal kontrak mulai meluncur
const LANDED = 116; // frame lokal mendarat (tahan sampai 119)
const P0: [number, number, number] = [-6.2, 3.0, LOBBY.z + 0.5]; // keluar dari depan lobi

const pan = (f: number) => Easing.inOut(Easing.cubic)(clamp01((f - 46) / 66));

const camPose = (f: number): CameraPose => {
  const g = f + S34;
  const p = pan(f);
  const land = Math.max(0, 1 - (f - LANDED) / 4); // getar singkat saat mendarat
  const shake = f >= LANDED ? land * Math.sin(f * 6.1) * 0.06 : 0;
  const tx = -7 + Math.sin(g / 23) * 0.05;
  return {
    position: [-0.3 + Math.sin(g / 17) * 0.04 + 0.5 * p, 1.7 + Math.sin(g / 11) * 0.02 + 1.6 * p + shake, -12.8 - 1.0 * p],
    target: [tx + (LAND.x - tx) * p, 1.8 + (LAND.y - 1.8) * p, LOBBY.z + (LAND.z - LOBBY.z) * p],
    roll: Math.sin(g / 26) * 0.004 + 0.035 * Math.sin(Math.PI * p),
    fov: FOV,
  };
};

// Kontrak di ruang dunia pada frame lokal f (u = progres 0..1 dari lobi ke dinding).
const contractAt = (f: number) => {
  const u = clamp01((f - LAUNCH) / (LANDED - LAUNCH));
  const e = Easing.inOut(Easing.cubic)(u);
  const hover = u === 0 ? Math.sin(f / 5) * 0.12 : 0;
  const pos: [number, number, number] = [
    P0[0] + (LAND.x - P0[0]) * e,
    P0[1] + (LAND.y - P0[1]) * e + 3.0 * Math.sin(Math.PI * e) + hover,
    P0[2] + (LAND.z - P0[2]) * e,
  ];
  const rot: [number, number, number] = [
    0.3 * Math.sin(f / 3.1) * (1 - e),
    -(Math.PI / 2) * e + 0.7 * Math.sin(f / 2.3) * (1 - e),
    (-0.25 + 0.2 * Math.sin(f / 2)) * (1 - e),
  ];
  const grow = interpolate(f, [48, 58], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const thud = f >= LANDED ? 1 + 0.05 * Math.max(0, 1 - (f - LANDED) / 3) : 1;
  return {pos, rot, scale: 1.8 * grow * thud, u};
};

export const S5Twist: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..119
  const {width, height, fps} = useVideoConfig();
  const theme = useTheme();

  const pose = camPose(frame);
  const worldFrame = scenes.s5.from + frame;
  const c = contractAt(frame);
  const trail = c.u > 0 && c.u < 1 ? [0.05, 0.1, 0.15] : [];

  // CEO 2D menunduk di sudut kanan-bawah: masuk f78-90, menunduk f90-108 (1 detik terakhir)
  const ceoIn = interpolate(frame, [78, 90], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const ceoDown = interpolate(frame, [90, 108], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const K = 2.8; // px per unit desain
  const hip = {x: 1770, y: 1000 + (1 - ceoIn) * 330 + ceoDown * 14};

  // "bukti": pop skala + glow
  const buktiPop = spring({frame: Math.max(0, frame - 74), fps, config: {damping: 10, stiffness: 190, mass: 0.7}});
  const rowAOut = interpolate(frame, [58, 66], [0, 1], clamp);

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          flat
          camera={{fov: FOV, near: 0.1, far: 400, position: [-0.3, 1.7, -12.8]}}
        >
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          {trail.map((d, i) => {
            const t = contractAt(frame - Math.round(d * 120)); // jejak: posisi beberapa frame sebelumnya
            return <Contract key={i} ghost position={t.pos} rotation={t.rot} scale={t.scale} opacity={0.28 - i * 0.07} />;
          })}
          <Contract position={c.pos} rotation={c.rot} scale={c.scale} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* hitung mundur faux-3D, posisi sama dengan S4 */}
      <div style={{position: "absolute", left: 440, top: 150}}>
        <Countdown from={4} />
      </div>

      {/* tiga kartu centang, kolom kanan, menyala di f30 / f45 / f60 */}
      <div style={{position: "absolute", left: 1230, top: 104, display: "flex", flexDirection: "column", gap: 26}}>
        <CheckCard label="Layanan" appearAt={4} litAt={30} index={0} />
        <CheckCard label="Portofolio" appearAt={10} litAt={45} index={1} />
        <CheckCard label="Kontak" appearAt={16} litAt={60} index={2} />
      </div>

      {/* CEO 2D menunduk di sudut (badan + lengan dalam satu layer; tidak ada meja, jadi clipY = tinggi layar) */}
      <CeoSprite
        frame={frame}
        hip={hip}
        pxPerUnit={(K * 100) / 1.35}
        clipY={1080}
        handL={{x: hip.x - 20 * K, y: hip.y + 4 * K}}
        handR={{x: hip.x + 20 * K, y: hip.y + 4 * K}}
        glance={[1000, 1001, 1002, 1003]}
        tap={false}
        down={ceoDown}
      />

      {/* headline: baris A (dua kalimat) diganti baris B ("Tapi bukti.") di panel yang sama */}
      <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center", paddingBottom: SAFE.bottom}}>
        <div
          style={{
            padding: "30px 56px 36px",
            borderRadius: 40,
            background: `${theme.colors.surface}D9`,
            boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 24px 60px ${theme.colors.secondary}26`,
            position: "relative",
            width: 1100,
            height: 242,
            boxSizing: "content-box",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "30px 56px 36px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              opacity: 1 - rowAOut,
              transform: `translateY(${-30 * rowAOut}px)`,
            }}
          >
            <WordsIn text="Bukan harga." delay={4} stagger={5} fontSize={110} />
            <WordsIn text="Bukan kualitas." delay={28} stagger={5} fontSize={110} />
          </div>
          <div
            style={{
              position: "absolute",
              inset: "30px 56px 36px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
            }}
          >
            <WordsIn text="Tapi" delay={64} fontSize={110} />
            <div
              style={{
                fontFamily: theme.fonts.heading,
                fontWeight: 800,
                fontSize: theme.type.emphasis,
                color: theme.colors.primary,
                lineHeight: 1.1,
                opacity: Math.min(1, buktiPop * 2),
                transform: `scale(${0.5 + 0.5 * buktiPop})`,
                textShadow: `0 0 ${28 * buktiPop}px ${theme.colors.primary}55, 0 6px 0 ${theme.colors.secondary}1A`,
              }}
            >
              bukti
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
