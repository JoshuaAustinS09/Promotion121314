import React, {useMemo} from "react";
import {random} from "remotion";
import {palette} from "../theme";

const rnd = (key: string, min: number, max: number) => min + random(key) * (max - min);

// Lingkungan 3D: bintang, garis kecepatan, dan batu melayang.
// frame dikirim lewat props, jadi bisa dipakai ulang di S2 dan S5.
export const SpaceEnvironment: React.FC<{frame: number; speed?: number; streaks?: number; rocks?: number}> = ({
  frame,
  speed = 1,
  streaks = 14,
  rocks = 8,
}) => {
  const stars = useMemo(() => {
    const arr = new Float32Array(300 * 3);
    for (let i = 0; i < 300; i++) {
      arr[i * 3] = rnd(`sx${i}`, -22, 22);
      arr[i * 3 + 1] = rnd(`sy${i}`, -13, 13);
      arr[i * 3 + 2] = rnd(`sz${i}`, -18, -4);
    }
    return arr;
  }, []);

  return (
    <>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[stars, 3]} />
        </bufferGeometry>
        <pointsMaterial color={palette.peach} size={0.08} sizeAttenuation />
      </points>

      {/* Garis kecepatan: melesat dari jauh ke arah kamera lalu mengulang */}
      {new Array(streaks).fill(0).map((_, i) => {
        const x = rnd(`lx${i}`, 3, 11) * (i % 2 ? 1 : -1);
        const y = rnd(`ly${i}`, -5, 5);
        const z = -16 + ((frame * 0.45 * speed + rnd(`lz${i}`, 0, 22)) % 22);
        return (
          <mesh key={`l${i}`} position={[x, y, z]}>
            <boxGeometry args={[0.025, 0.025, 1.6]} />
            <meshBasicMaterial color={palette.mint} transparent opacity={0.55} />
          </mesh>
        );
      })}

      {/* Batu kecil berputar */}
      {new Array(rocks).fill(0).map((_, i) => (
        <mesh
          key={`r${i}`}
          position={[rnd(`rx${i}`, -9, 9), rnd(`ry${i}`, -4.5, 3), rnd(`rz${i}`, -7, -2) + frame * 0.012 * speed]}
          rotation={[frame * 0.03 + i, frame * 0.04 + i, 0]}
        >
          <dodecahedronGeometry args={[rnd(`rs${i}`, 0.12, 0.35), 0]} />
          <meshStandardMaterial color={palette.slate} flatShading />
        </mesh>
      ))}
    </>
  );
};
