import React from "react";
import * as THREE from "three";
import {CANVAS} from "../../../siteworthy-kit/safeZone";

// Warna karakter Sito (brand Siteworthy), karena theme.ts video ini tidak mengekspor `palette`.
const palette = {
  blue: "#0755E8",
  navy: "#101F38",
  white: "#FFFFFF",
} as const;

// ---- Konversi piksel kanvas -> satuan dunia 3D --------------------------------------------
// Kamera di z=8 dengan fov 40: tinggi pandang di z=0 = 2 * 8 * tan(20°) ≈ 5.82 satuan untuk 1920 px.
export const CAMERA = {position: [0, 0, 8] as [number, number, number], fov: 40};
const UNIT_PER_PX = (2 * CAMERA.position[2] * Math.tan((CAMERA.fov / 2) * (Math.PI / 180))) / CANVAS.height;
export const worldX = (px: number) => (px - CANVAS.width / 2) * UNIT_PER_PX;
export const worldY = (py: number) => (CANVAS.height / 2 - py) * UNIT_PER_PX;
export const pxToUnits = (px: number) => px * UNIT_PER_PX;

// ---- Bentuk: dua jajar genjang, atas biru (digeser kanan), bawah navy (digeser kiri) ------
const W = 1.6; // lebar jajar genjang
const SLANT = 0.45; // kemiringan
const H = 1.0; // tinggi tiap keping

const parallelogram = (offsetX: number, y0: number) => {
  const s = new THREE.Shape();
  s.moveTo(-0.9 + offsetX, y0);
  s.lineTo(-0.9 + W + offsetX, y0);
  s.lineTo(-0.9 + W + SLANT + offsetX, y0 + H);
  s.lineTo(-0.9 + SLANT + offsetX, y0 + H);
  s.closePath();
  return s;
};

const TOP_OFFSET = 0.2;
const BOTTOM_OFFSET = -0.2;
const GAP = 0.05;
const topShape = parallelogram(TOP_OFFSET, GAP);
const bottomShape = parallelogram(BOTTOM_OFFSET, -H - GAP);

const extrude = {depth: 0.35, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 2};
const FRONT_Z = 0.41; // sedikit di depan permukaan depan, untuk mata dan mulut

// pusat tiap keping (rata-rata sudut), dipakai menaruh mata dan mulut
const topCenter = {x: -0.9 + W / 2 + SLANT / 2 + TOP_OFFSET, y: GAP + H / 2};
const bottomCenter = {x: -0.9 + W / 2 + SLANT / 2 + BOTTOM_OFFSET, y: -H - GAP + H / 2};
const MODEL_CENTER_X = (topCenter.x + bottomCenter.x) / 2; // supaya pivot Sito di tengah

export type SitoPose = {
  x: number; // posisi dunia
  y: number;
  scale: number; // skala seragam
  squashX?: number; // pengali skala sumbu X (peyot saat mendarat)
  squashY?: number;
  rotY?: number; // putar kiri-kanan (radian), memperlihatkan ketebalan
  rotZ?: number; // miring (radian)
  blink?: number; // 1 = mata terbuka penuh, ~0.1 = terpejam
  lookX?: number; // arah pandang pupil
  lookY?: number;
};

const Eye: React.FC<{x: number; y: number; blink: number; lookX: number; lookY: number}> = ({x, y, blink, lookX, lookY}) => (
  <group position={[x, y, FRONT_Z]} scale={[1, blink, 1]}>
    <mesh>
      <circleGeometry args={[0.2, 32]} />
      <meshBasicMaterial color={palette.white} />
    </mesh>
    <mesh position={[lookX, lookY, 0.005]}>
      <circleGeometry args={[0.1, 24]} />
      <meshBasicMaterial color={palette.navy} />
    </mesh>
  </group>
);

// Sito: logo "S" hidup. Komponen murni (tanpa hook waktu): semua gerak datang lewat props `pose`
// supaya scene yang memakainya (S3, S4) bebas mengatur animasinya sendiri.
export const SitoMesh: React.FC<{pose: SitoPose}> = ({pose}) => {
  const {x, y, scale, squashX = 1, squashY = 1, rotY = 0, rotZ = 0, blink = 1, lookX = 0, lookY = 0} = pose;
  return (
    <group
      position={[x, y, 0]}
      rotation={[0, rotY, rotZ]}
      scale={[scale * squashX, scale * squashY, scale]}
    >
      <group position={[-MODEL_CENTER_X, 0, -0.2]}>
        <mesh>
          <extrudeGeometry args={[topShape, extrude]} />
          <meshStandardMaterial color={palette.blue} roughness={0.45} />
        </mesh>
        <mesh>
          <extrudeGeometry args={[bottomShape, extrude]} />
          <meshStandardMaterial color={palette.navy} roughness={0.45} />
        </mesh>

        {/* mata di keping atas */}
        <Eye x={topCenter.x - 0.3} y={topCenter.y} blink={blink} lookX={lookX} lookY={lookY} />
        <Eye x={topCenter.x + 0.3} y={topCenter.y} blink={blink} lookX={lookX} lookY={lookY} />

        {/* senyum di keping bawah: setengah torus, diputar 180° supaya melengkung ke bawah */}
        <mesh position={[bottomCenter.x, bottomCenter.y + 0.08, FRONT_Z]} rotation={[0, 0, Math.PI]}>
          <torusGeometry args={[0.2, 0.04, 8, 24, Math.PI]} />
          <meshBasicMaterial color={palette.white} />
        </mesh>
      </group>
    </group>
  );
};
