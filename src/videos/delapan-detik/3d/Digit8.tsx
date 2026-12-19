import React, {useMemo} from "react";
import * as THREE from "three";
import {random} from "remotion";
import {world} from "../theme";

// ---------------------------------------------------------------------------------------------
// Angka "8" raksasa yang sudah RETAK di frame 0 (konsep bagian 2 dan 11).
// Bentuk: 2 TorusGeometry ditumpuk (cincin atas lebih kecil), tiap cincin dipotong jadi beberapa
// busur (torus `arc`) yang bergeser menjauh + berputar pelan, ditambah serpihan kecil yang berhamburan.
//
// Dibangun dalam satuan "tinggi = 1", lalu seluruh grup diskalakan oleh `height`.
// Berjalan di dalam <ThreeCanvas>: context theme tidak tersedia, jadi warna ditulis di sini.
// ---------------------------------------------------------------------------------------------

const WHITE = "#FFFFFF"; // = theme.colors.surface / textInverse (sama dengan angka hitung mundur di konsep)

const R_TOP = 0.19;
const R_BOT = 0.22;
const TUBE = 0.075;
const Y_TOP = 0.235; // pusat cincin atas
const Y_BOT = -0.205; // pusat cincin bawah
const SQUASH = 0.6; // pipihkan ketebalan (sumbu z) supaya terbaca sebagai angka, bukan donat
const TWO_PI = Math.PI * 2;

type Piece = {ring: "top" | "bot"; start: number; arc: number; k: number; i: number};

// Potong 2π menjadi n busur dengan lebar acak (deterministik) dan celah kecil = garis retak.
const splitRing = (ring: "top" | "bot", n: number): Piece[] => {
  const weights = Array.from({length: n}, (_, i) => 0.6 + random(`d8-w-${ring}-${i}`));
  const total = weights.reduce((a, b) => a + b, 0);
  const gap = 0.07;
  const startOffset = random(`d8-o-${ring}`) * TWO_PI;
  let cursor = startOffset;
  return weights.map((w, i) => {
    const span = (w / total) * TWO_PI;
    const piece: Piece = {ring, start: cursor + gap / 2, arc: Math.max(0.2, span - gap), k: i, i};
    cursor += span;
    return piece;
  });
};

const PIECES: Piece[] = [...splitRing("top", 5), ...splitRing("bot", 6)];

const SHARD_COUNT = 40;
const SHARDS = Array.from({length: SHARD_COUNT}, (_, i) => {
  const top = random(`sh-ring-${i}`) < 0.45;
  const R = top ? R_TOP : R_BOT;
  const cy = top ? Y_TOP : Y_BOT;
  const a = random(`sh-a-${i}`) * TWO_PI;
  const out = 0.0008 + random(`sh-v-${i}`) * 0.0032;
  return {
    x0: Math.cos(a) * R,
    y0: cy + Math.sin(a) * R,
    z0: (random(`sh-z-${i}`) - 0.5) * 0.04,
    vx: Math.cos(a) * out,
    vy: Math.sin(a) * out + 0.0006,
    vz: 0.001 + random(`sh-vz-${i}`) * 0.004, // melesat ke arah kamera
    size: 0.014 + random(`sh-s-${i}`) * 0.026,
    spin: [(random(`sh-rx-${i}`) - 0.5) * 0.3, (random(`sh-ry-${i}`) - 0.5) * 0.3, (random(`sh-rz-${i}`) - 0.5) * 0.3],
    glass: random(`sh-g-${i}`) < 0.35,
  };
});

type Digit8Props = {
  frame: number; // frame LOKAL scene (0 = frame pertama hook)
  height?: number; // tinggi angka di dunia (unit)
  position?: [number, number, number];
};

export const Digit8: React.FC<Digit8Props> = ({frame, height = 28, position = [0, 0, 0]}) => {
  const mats = useMemo(
    () => ({
      white: new THREE.MeshStandardMaterial({color: WHITE, roughness: 0.4, metalness: 0, side: THREE.DoubleSide}),
      glass: new THREE.MeshStandardMaterial({color: world.glass, roughness: 0.3, metalness: 0, side: THREE.DoubleSide}),
    }),
    [],
  );
  const shardGeo = useMemo(() => new THREE.TetrahedronGeometry(1, 0), []);

  // t = waktu sejak retakan. Di frame 0 retakan sudah berlangsung ~6 frame (bukan nol), jadi tidak "baru mulai".
  const t = frame + 6;

  return (
    <group
      position={position}
      rotation={[0, Math.sin(frame / 18) * 0.22, Math.sin(frame / 30) * 0.04]}
      scale={height}
    >
      {PIECES.map((p) => {
        const r1 = random(`d8-p1-${p.ring}-${p.i}`);
        const r2 = random(`d8-p2-${p.ring}-${p.i}`);
        const r3 = random(`d8-p3-${p.ring}-${p.i}`);
        const R = p.ring === "top" ? R_TOP : R_BOT;
        const cy = p.ring === "top" ? Y_TOP : Y_BOT;
        const mid = p.start + p.arc / 2;
        const d = 0.01 + 0.0013 * t * (0.6 + 0.8 * r1);
        const dx = Math.cos(mid) * d;
        const dy = Math.sin(mid) * d - 0.000008 * t * t * (0.5 + r2);
        const dz = (r3 - 0.3) * 0.0016 * t;
        const rx = (r2 - 0.5) * 0.008 * t;
        const ry = (r3 - 0.5) * 0.008 * t;
        return (
          <group key={`${p.ring}-${p.i}`} position={[0, cy, 0]}>
            <group position={[dx, dy, dz]} rotation={[rx, ry, p.start]}>
              <group scale={[1, 1, SQUASH]}>
                <mesh material={mats.white} castShadow>
                  <torusGeometry args={[R, TUBE, 12, Math.max(4, Math.round(p.arc * 7)), p.arc]} />
                </mesh>
                {/* tutup ujung busur supaya tidak terlihat berlubang */}
                <mesh position={[R, 0, 0]} rotation={[Math.PI / 2, 0, 0]} material={mats.white}>
                  <circleGeometry args={[TUBE, 12]} />
                </mesh>
                <group rotation={[0, 0, p.arc]}>
                  <mesh position={[R, 0, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mats.white}>
                    <circleGeometry args={[TUBE, 12]} />
                  </mesh>
                </group>
              </group>
            </group>
          </group>
        );
      })}

      {SHARDS.map((s, i) => (
        <mesh
          key={i}
          geometry={shardGeo}
          material={s.glass ? mats.glass : mats.white}
          position={[s.x0 + s.vx * t, s.y0 + s.vy * t - 0.000012 * t * t, s.z0 + s.vz * t]}
          rotation={[s.spin[0] * t, s.spin[1] * t, s.spin[2] * t]}
          scale={[s.size, s.size * 0.7, s.size * 0.35]}
        />
      ))}
    </group>
  );
};
