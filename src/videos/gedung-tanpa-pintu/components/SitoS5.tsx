import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {COLORS} from "./palette3d";
import {SitoMesh} from "./SitoMesh";
import {sitoPose4} from "./SitoS4";
import {SIDEWALK_Y, SITO_HALF, SITO_SCALE, SITO_X, SITO_Z} from "./worldS4";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Koreografi Sito di S5: mulai dari pose akhir S4 (f104), lalu melompat ceria ke sisi kiri laptop (-3.4, 3.8)
// saat tembok terbelah agar memberi ruang untuk laptop & Calon Klien masuk.
export const SitoS5: React.FC = () => {
  const f = useCurrentFrame();
  const start = sitoPose4(104);

  const move = interpolate(f, [4, 32], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const hop = 0.65 * 4 * move * (1 - move);
  const idleHop = f > 32 ? Math.abs(Math.sin((f - 32) / 10)) * 0.14 : 0;

  const x = interpolate(move, [0, 1], [SITO_X, -2.35]);
  const z = interpolate(move, [0, 1], [SITO_Z, -0.5]);
  const scale = interpolate(move, [0, 1], [SITO_SCALE, 0.78]);
  const bottom = SIDEWALK_Y + hop + idleHop;
  const y = bottom + SITO_HALF * scale;

  const p = (f + 15) % 68;
  const blink = p < 5 ? interpolate(p, [0, 1.5, 3, 5], [1, 0.12, 0.12, 1], clamp) : 1;

  return (
    <group>
      {/* Bayangan lembut di trotoar */}
      <mesh position={[x, SIDEWALK_Y + 0.01, z]} rotation={[-Math.PI / 2, 0, 0]} scale={scale / 1.3}>
        <circleGeometry args={[0.95, 24]} />
        <meshBasicMaterial color={COLORS.navy} transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <group position={[0, 0, z]}>
        <SitoMesh
          pose={{
            x,
            y,
            scale,
            squashX: f < 6 ? start.pose.squashX : 1,
            squashY: f < 6 ? start.pose.squashY : 1 + 0.015 * Math.sin(f / 8),
            rotY: interpolate(move, [0, 1], [start.pose.rotY ?? 0.18, 0.55]) + 0.06 * Math.sin(f / 14),
            rotZ: 0.04 * Math.sin(f / 12),
            blink,
            lookX: 0.06,
            lookY: 0.02,
          }}
        />
      </group>
    </group>
  );
};
