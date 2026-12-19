import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {extraType} from "../theme";
import {scenes} from "../scenes";
import {CityCamera, CityScene, cameraBasis} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Digit8} from "../3d/Digit8";
import {Contract} from "../3d/Contract";
import {SkyBackdrop} from "../components/SkyBackdrop";

// S1 Hook, frame 0-75 (0.0-2.5 dtk). Gaya: tegas, impact. Tanpa fade: teks dan dunia sudah PENUH di frame 0.
// Urutan layer: langit 2D -> ThreeCanvas (kota + angka 8 + kontrak) -> panel teks 2D.

const D = scenes.s1.duration; // 75
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Kamera terbang menyusuri jalan. Fungsi murni dari frame lokal, jadi kontrak/angka 8 bisa dihitung dari pose yang sama.
const camPose = (f: number): CameraPose => {
  const t = Math.min(1, Math.max(0, f / (D - 1)));
  const ease = 0.5 * t + 0.5 * Easing.out(Easing.cubic)(t); // cepat di awal, melambat tapi tidak berhenti
  const z = 28 - 46 * ease;
  const shake = Math.sin(f * 6.3) * Math.max(0, 1 - f / 6); // guncangan 6 frame saat angka 8 retak
  const x = Math.sin(f / 13) * 0.5 + shake * 0.35;
  const y = 3.2 + 1.6 * t + shake * 0.2; // naik pelan
  return {
    position: [x, y, z],
    target: [0, 12 + shake * 0.4, z - 40],
    roll: Math.sin(f / 21) * 0.025 + shake * 0.01,
    fov: 50,
  };
};

// Jalur kontrak, dihitung di ruang kamera (kanan, atas, depan): dari tepi gedung kiri ke tepi gedung kanan.
const FLIGHT = 46; // frame terbang
const SHRINK = 10; // frame masuk ke dinding gedung kanan
const CONTRACT_SCALE = 1.8;

const contractAt = (f: number) => {
  const pose = camPose(f);
  const {fwd, right, up} = cameraBasis(pose);
  const t = interpolate(f, [0, FLIGHT], [0, 1], {...clamp, easing: Easing.out(Easing.quad)}); // melesat, melambat saat mendarat
  const cx = -8.4 + 16.6 * t;
  const cy = 2.6 + 3.2 * Math.sin(Math.PI * t) - 1.4 * t;
  const cd = 21 + 3 * t;
  const pos: [number, number, number] = [
    pose.position[0] + right[0] * cx + up[0] * cy + fwd[0] * cd,
    pose.position[1] + right[1] * cx + up[1] * cy + fwd[1] * cd,
    pose.position[2] + right[2] * cx + up[2] * cy + fwd[2] * cd,
  ];
  const rot: [number, number, number] = [
    0.35 * Math.sin(f / 3.1),
    0.7 * Math.sin(f / 2.3),
    -0.25 + 0.55 * t + 0.18 * Math.sin(f / 2),
  ];
  const shrink = interpolate(f, [FLIGHT, FLIGHT + SHRINK], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)});
  return {pos, rot, scale: CONTRACT_SCALE * shrink};
};

export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame(); // frame LOKAL (0..74)
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  const worldFrame = scenes.s1.from + frame;
  const pose = camPose(frame);

  const main = contractAt(frame);
  const ghosts = [1, 2, 3].map((k) => {
    const g = contractAt(Math.max(0, frame - k * 3));
    return {...g, opacity: 0.34 - k * 0.09};
  });
  const showContract = frame < FLIGHT + SHRINK;

  // Pop kecil teks 1.0 -> 1.06 -> 1.0 SETELAH tampil penuh (teks tidak pernah fade-in).
  const pop = interpolate(frame, [10, 18, 28], [1, 1.06, 1], {...clamp, easing: Easing.inOut(Easing.quad)});

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          flat
          camera={{fov: 50, near: 0.5, far: 400, position: [0, 3.2, 28]}}
        >
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Digit8 frame={frame} height={28} position={[0, 17, -48 - frame * 0.2]} />
          {showContract && main.scale > 0.01 ? (
            <>
              {ghosts.map((g, i) => (
                <Contract key={i} ghost position={g.pos} rotation={g.rot} scale={g.scale} opacity={g.opacity} />
              ))}
              <Contract position={main.pos} rotation={main.rot} scale={main.scale} />
            </>
          ) : null}
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Teks hook: langsung penuh di frame 0. Panel kaca putih 85%, Manrope 800, 140 px, 2 baris. */}
      <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center", paddingBottom: SAFE.bottom}}>
        <div
          style={{
            padding: "30px 64px 36px",
            borderRadius: 40,
            background: `${theme.colors.surface}D9`,
            boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 24px 60px ${theme.colors.secondary}26`,
            transform: `scale(${pop})`,
            textAlign: "center",
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: extraType.hook,
            lineHeight: 1.08,
            color: theme.colors.text,
            whiteSpace: "nowrap",
          }}
        >
          8 detik. Kontrak
          <br />
          Rp2 miliar pindah.
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
