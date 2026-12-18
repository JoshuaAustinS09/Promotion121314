import React from "react";
import {COLORS, mixHex} from "./palette3d";
import {BOARD_SLOT_Y, BOARD_X, BOARD_Z} from "./worldS3";

// Papan info berdiri di trotoar: dua tiang, bingkai, kepala biru, dan tiga slot KOSONG (Layanan, Harga, Kontak).
// Sengaja tanpa teks apa pun: kosongnya itu pesannya. Komponen murni (statis), posisi dari worldS3.ts.
// Warna: bingkai/tiang = `trim` supaya terbaca di depan gedung navy; panel putih; kepala = Electric Blue.

const SLOT_COLOR = mixHex(COLORS.white, COLORS.navy, 0.1);

type Props = {x?: number; z?: number};

export const InfoBoard3D: React.FC<Props> = ({x = BOARD_X, z = BOARD_Z}) => (
  <group position={[x, 0, z]}>
    {/* dua tiang */}
    {([-1.0, 1.0] as const).map((px) => (
      <mesh key={px} position={[px, 1.1, -0.02]} castShadow>
        <boxGeometry args={[0.13, 2.2, 0.13]} />
        <meshStandardMaterial color={COLORS.trim} flatShading />
      </mesh>
    ))}
    {/* bingkai */}
    <mesh position={[0, 2.0, 0]} castShadow receiveShadow>
      <boxGeometry args={[2.8, 2.0, 0.14]} />
      <meshStandardMaterial color={COLORS.trim} flatShading />
    </mesh>
    {/* panel putih */}
    <mesh position={[0, 2.0, 0.06]} receiveShadow>
      <boxGeometry args={[2.6, 1.8, 0.06]} />
      <meshStandardMaterial color={COLORS.white} flatShading />
    </mesh>
    {/* kepala biru */}
    <mesh position={[0, 2.73, 0.07]}>
      <boxGeometry args={[2.6, 0.34, 0.07]} />
      <meshStandardMaterial color={COLORS.blue} flatShading />
    </mesh>
    {/* tiga slot kosong */}
    {BOARD_SLOT_Y.map((y) => (
      <mesh key={y} position={[0, y, 0.085]}>
        <boxGeometry args={[2.2, 0.36, 0.05]} />
        <meshStandardMaterial color={SLOT_COLOR} flatShading />
      </mesh>
    ))}
  </group>
);
