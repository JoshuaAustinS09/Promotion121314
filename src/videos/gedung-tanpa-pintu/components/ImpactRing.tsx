import React from "react";
import * as THREE from "three";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {COLORS} from "./palette3d";

type Props = {
  at: [number, number, number]; // pusat cincin (menempel di dinding, menghadap +z)
  start: number; // frame LOKAL saat benturan
  maxR?: number;
  life?: number; // frame
};

// Cincin biru tipis yang melebar dan memudar di titik benturan: penanda visual "buk" yang halus.
// Geometri dibuat sekali (radius 1), ukuran lewat scale, jadi tidak ada geometri baru tiap frame.
export const ImpactRing: React.FC<Props> = ({at, start, maxR = 1.3, life = 12}) => {
  const frame = useCurrentFrame();
  const t = frame - start;
  const alive = t >= 0 && t < life;
  const k = interpolate(t, [0, life], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const r = 0.25 + (maxR - 0.25) * k;
  const opacity = alive ? 0.55 * (1 - k) : 0;
  return (
    <mesh position={at} scale={[r, r, 1]} visible={alive}>
      <ringGeometry args={[0.85, 1, 32]} />
      <meshBasicMaterial color={COLORS.blue} transparent opacity={opacity} side={THREE.DoubleSide} depthWrite={false} />
    </mesh>
  );
};
