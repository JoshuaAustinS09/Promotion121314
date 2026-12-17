import React from "react";
import {random} from "remotion";
import {palette} from "../theme";

type Props = {
  variant: "buka" | "tutup";
  position: [number, number, number];
  tilt?: number; // miring ke arah lawan (radian)
  spin?: number; // putaran permukaan planet (radian)
  patchCount?: number; // kurangi kalau scene sudah ramai
};

export const PLANET_R = 1.55;

// Bercak permukaan: posisinya "acak" tapi sama di setiap frame (pakai seed)
const patches = (seed: string, count: number) =>
  new Array(count).fill(0).map((_, i) => {
    const a = random(`${seed}-a${i}`) * Math.PI * 2;
    const y = random(`${seed}-y${i}`) * 1.4 - 0.9;
    const r = Math.sqrt(1 - Math.min(1, y * y));
    return {
      pos: [Math.cos(a) * r * (PLANET_R - 0.2), y * (PLANET_R - 0.2), Math.sin(a) * r * (PLANET_R - 0.2)] as [number, number, number],
      size: 0.25 + random(`${seed}-s${i}`) * 0.2,
    };
  });

export const WarungPlanet: React.FC<Props> = ({variant, position, tilt = 0, spin = 0, patchCount = 6}) => {
  const open = variant === "buka";
  const ground = open ? palette.mint : palette.teal;
  const patch = open ? palette.teal : palette.slate;

  return (
    <group position={position} rotation={[0, 0, tilt]}>
      {/* Planet: berputar */}
      <group rotation={[0, spin, 0]}>
        <mesh>
          <sphereGeometry args={[PLANET_R, 40, 40]} />
          <meshStandardMaterial color={ground} roughness={0.8} />
        </mesh>
        {patches(variant, patchCount).map((p, i) => (
          <mesh key={i} position={p.pos}>
            <sphereGeometry args={[p.size, 16, 16]} />
            <meshStandardMaterial color={patch} roughness={0.9} />
          </mesh>
        ))}
      </group>

      {/* Warung: tidak ikut berputar supaya selalu menghadap kamera */}
      <group position={[0, PLANET_R + 0.3, 0.25]}>
        <mesh>
          <boxGeometry args={[1.5, 0.85, 0.9]} />
          <meshStandardMaterial color={palette.peach} />
        </mesh>
        <mesh position={[0, 0.72, 0]} rotation={[0, Math.PI / 4, 0]}>
          <coneGeometry args={[1.25, 0.6, 4]} />
          <meshStandardMaterial color={open ? palette.teal : palette.slate} flatShading />
        </mesh>

        {open ? (
          <>
            {/* Pintu terbuka + cahaya hangat dari dalam */}
            <mesh position={[0, -0.08, 0.46]}>
              <boxGeometry args={[0.95, 0.55, 0.04]} />
              <meshStandardMaterial color={palette.peach} emissive={palette.peach} emissiveIntensity={0.9} />
            </mesh>
            {/* Meja etalase */}
            <mesh position={[0, -0.3, 0.55]}>
              <boxGeometry args={[1.15, 0.18, 0.18]} />
              <meshStandardMaterial color={palette.teal} />
            </mesh>
          </>
        ) : (
          <>
            {/* Rolling door tertutup */}
            <mesh position={[0, -0.05, 0.46]}>
              <boxGeometry args={[1.15, 0.7, 0.04]} />
              <meshStandardMaterial color={palette.slate} metalness={0.5} roughness={0.4} />
            </mesh>
            {[-0.25, -0.05, 0.15].map((y) => (
              <mesh key={y} position={[0, y, 0.5]}>
                <boxGeometry args={[1.15, 0.05, 0.03]} />
                <meshStandardMaterial color={palette.mint} />
              </mesh>
            ))}
          </>
        )}
      </group>
    </group>
  );
};
