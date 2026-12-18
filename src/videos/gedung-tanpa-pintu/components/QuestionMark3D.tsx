import React from "react";
import {COLORS} from "./palette3d";

// Tanda tanya 3D low-poly: kait (busur torus 290 derajat) + batang + titik. Pusat kira-kira di tengah tinggi.
// Komponen murni: gerak (pop, melayang, goyang) datang dari props, dihitung scene dari useCurrentFrame().
// Warna Electric Blue dengan sedikit emissive supaya tetap menyala di depan gedung navy.

export type QuestionMarkPose = {
  x: number;
  y: number;
  z: number;
  scale: number;
  rotY?: number;
  rotZ?: number;
};

const R = 0.5; // radius kait
const TUBE = 0.13;
const ARC = (290 * Math.PI) / 180;

export const QuestionMark3D: React.FC<{pose: QuestionMarkPose}> = ({pose}) => {
  const {x, y, z, scale, rotY = 0, rotZ = 0} = pose;
  const s = Math.max(0.0001, scale); // skala 0 bisa merusak matriks
  return (
    <group position={[x, y, z]} rotation={[0, rotY, rotZ]} scale={s} visible={scale > 0.001}>
      <group position={[0, 0.4, 0]}>
        {/* kait: mulai dari bawah (-90 derajat), memutar berlawanan jarum jam lewat kanan dan atas sampai kiri-bawah */}
        <mesh rotation={[0, 0, -Math.PI / 2]} castShadow>
          <torusGeometry args={[R, TUBE, 8, 20, ARC]} />
          <meshStandardMaterial color={COLORS.blue} emissive={COLORS.blue} emissiveIntensity={0.35} flatShading />
        </mesh>
        {/* batang di bawah ujung kait */}
        <mesh position={[0, -R - 0.17, 0]} castShadow>
          <cylinderGeometry args={[TUBE, TUBE, 0.34, 8]} />
          <meshStandardMaterial color={COLORS.blue} emissive={COLORS.blue} emissiveIntensity={0.35} flatShading />
        </mesh>
        {/* titik */}
        <mesh position={[0, -R - 0.62, 0]} castShadow>
          <icosahedronGeometry args={[0.17, 1]} />
          <meshStandardMaterial color={COLORS.blue} emissive={COLORS.blue} emissiveIntensity={0.35} flatShading />
        </mesh>
      </group>
    </group>
  );
};
