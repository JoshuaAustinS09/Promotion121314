import React from "react";
import * as THREE from "three";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {COLORS} from "./palette3d";

// Riak gelombang biru di tanah saat Sito mendarat: dua cincin tipis melebar dan memudar.
// Geometri dibuat sekali (radius 1), ukuran lewat scale. Hanya meshBasicMaterial, tanpa lampu tambahan.
type Props = {
  at: [number, number, number]; // pusat riak (permukaan tanah)
  start: number; // frame LOKAL saat riak mulai (= frame pendaratan)
};

const RINGS = [
  {delay: 0, maxR: 7, life: 26, peak: 0.75},
  {delay: 5, maxR: 5, life: 22, peak: 0.5},
] as const;

export const GroundShockwave: React.FC<Props> = ({at, start}) => {
  const frame = useCurrentFrame();
  return (
    <group position={at} rotation={[-Math.PI / 2, 0, 0]}>
      {RINGS.map((ring, i) => {
        const t = frame - start - ring.delay;
        const alive = t >= 0 && t < ring.life;
        const k = interpolate(t, [0, ring.life], [0, 1], {
          easing: Easing.out(Easing.cubic),
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
        const r = 0.4 + (ring.maxR - 0.4) * k;
        return (
          <mesh key={i} scale={[r, r, 1]} visible={alive}>
            <ringGeometry args={[0.88, 1, 48]} />
            <meshBasicMaterial
              color={COLORS.blue}
              transparent
              opacity={alive ? ring.peak * (1 - k) : 0}
              side={THREE.DoubleSide}
              depthWrite={false}
            />
          </mesh>
        );
      })}
    </group>
  );
};
