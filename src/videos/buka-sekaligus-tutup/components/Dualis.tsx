import React, {useEffect, useMemo} from "react";
import * as THREE from "three";
import {palette} from "../theme";

type Vec3 = [number, number, number];
type Props = {
  frame: number;
  leftHand?: Vec3; // posisi tangan bisa diubah (dipakai lagi di S5)
  rightHand?: Vec3;
  fist?: number; // 0 = telapak terbuka, 1 = mengepal
};

// Setengah jubah bergelombang. side -1 = kiri, 1 = kanan
const Cloak: React.FC<{frame: number; side: 1 | -1; color: string}> = ({frame, side, color}) => {
  const geometry = useMemo(() => {
    const g = new THREE.PlaneGeometry(1, 1, 6, 12);
    const pos = g.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < pos.count; i++) {
      const u = pos.getX(i) + 0.5; // 0..1
      const v = 0.5 - pos.getY(i); // 0 = bahu, 1 = ujung bawah
      const across = side === 1 ? u : 1 - u; // 0 = garis tengah, 1 = tepi luar
      const x = side * across * (1.05 + v * 1.35);
      const y = 0.65 - v * 3.55 + Math.sin(across * 9 + frame * 0.1) * 0.1 * v;
      const z = -0.45 + Math.sin(frame * 0.12 + v * 4 + across * 3) * 0.28 * v;
      pos.setXYZ(i, x, y, z);
    }
    g.computeVertexNormals();
    return g;
  }, [frame, side]);
  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <mesh geometry={geometry}>
      <meshStandardMaterial color={color} side={THREE.DoubleSide} roughness={0.75} />
    </mesh>
  );
};

const Metal: React.FC<{color: string}> = ({color}) => (
  <meshStandardMaterial color={color} metalness={0.7} roughness={0.3} flatShading side={THREE.DoubleSide} />
);

const Glow: React.FC = () => (
  <meshStandardMaterial color={palette.peach} emissive={palette.peach} emissiveIntensity={1.4} />
);

// Lengan + sarung tangan besi dengan telapak menghadap ke atas
const Arm: React.FC<{side: 1 | -1; hand: Vec3; color: string; fist: number}> = ({side, hand, color, fist}) => {
  const from = [side * 0.9, 0.35, 0];
  const dx = hand[0] - from[0];
  const dy = hand[1] - from[1];
  return (
    <>
      <mesh
        position={[from[0] + dx / 2, from[1] + dy / 2, hand[2] / 2]}
        rotation={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]}
      >
        <cylinderGeometry args={[0.17, 0.24, Math.hypot(dx, dy), 8]} />
        <Metal color={color} />
      </mesh>
      <group position={hand}>
        <mesh position={[-side * 0.42, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.3, 0.22, 0.35, 6]} />
          <Metal color={color} />
        </mesh>
        <mesh>
          <boxGeometry args={[0.7, 0.2, 0.7]} />
          <Metal color={color} />
        </mesh>
        {[-0.24, 0, 0.24].map((z) => (
          <mesh
            key={z}
            position={[side * (0.45 - 0.17 * fist), 0.16 + 0.22 * fist, z]}
            rotation={[0, 0, side * (0.7 + 1.9 * fist)]}
          >
            <boxGeometry args={[0.46, 0.14, 0.17]} />
            <Metal color={color} />
          </mesh>
        ))}
      </group>
    </>
  );
};

export const Dualis: React.FC<Props> = ({frame, leftHand = [-3.55, -0.8, 0.3], rightHand = [3.55, -0.8, 0.3], fist = 0}) => {
  const halves = [
    {side: -1 as const, color: palette.slate, theta: Math.PI},
    {side: 1 as const, color: palette.teal, theta: 0},
  ];

  return (
    <group>
      {/* Cincin jam (halo mekanis) */}
      <group position={[0, 1.25, -0.8]}>
        <group rotation={[0, 0, -frame * 0.015]}>
          <mesh>
            <torusGeometry args={[1.25, 0.06, 8, 48]} />
            <Glow />
          </mesh>
          {new Array(6).fill(0).map((_, i) => {
            const a = (i / 6) * Math.PI * 2;
            return (
              <mesh key={i} position={[Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0]} rotation={[0, 0, a]}>
                <boxGeometry args={[0.24, 0.07, 0.05]} />
                <Glow />
              </mesh>
            );
          })}
        </group>
        {/* Dua jarum jam dengan kecepatan berbeda */}
        {[{len: 1, speed: 0.09}, {len: 0.75, speed: -0.05}].map((h) => (
          <group key={h.len} rotation={[0, 0, -frame * h.speed]}>
            <mesh position={[0, h.len / 2, 0]}>
              <boxGeometry args={[0.05, h.len, 0.04]} />
              <Glow />
            </mesh>
          </group>
        ))}
      </group>

      {halves.map((h) => (
        <React.Fragment key={h.side}>
          <Cloak frame={frame} side={h.side} color={h.color} />
          {/* Badan */}
          <mesh position={[0, -0.1, 0]}>
            <cylinderGeometry args={[0.95, 0.5, 1.5, 3, 1, false, h.theta, Math.PI]} />
            <Metal color={h.color} />
          </mesh>
          {/* Pelindung bahu */}
          <mesh position={[h.side * 0.92, 0.55, 0.1]} rotation={[0, 0, -h.side * 0.5]} scale={[1.2, 0.75, 1]}>
            <octahedronGeometry args={[0.5, 0]} />
            <Metal color={h.color} />
          </mesh>
          {/* Topeng */}
          <mesh position={[0, 1.2, 0]}>
            <cylinderGeometry args={[0.48, 0.34, 1, 3, 1, false, h.theta, Math.PI]} />
            <Metal color={h.color} />
          </mesh>
          {/* Visor: dua celah mata menukik ke tengah */}
          <mesh position={[h.side * 0.19, 1.34, 0.37]} rotation={[0, h.side * 0.52, h.side * 0.28]}>
            <boxGeometry args={[0.3, 0.08, 0.06]} />
            <Glow />
          </mesh>
          {/* Tudung: kerucut terbuka di bagian depan */}
          <mesh position={[0, 1.5, -0.05]}>
            <coneGeometry args={[0.9, 1.5, 8, 1, true, h.side === 1 ? 0.95 : Math.PI, Math.PI - 0.95]} />
            <meshStandardMaterial color={h.color} side={THREE.DoubleSide} roughness={0.75} />
          </mesh>
        </React.Fragment>
      ))}

      {/* Jahitan energi: dada sampai wajah */}
      <mesh position={[0, -0.1, 0.74]} rotation={[0.29, 0, 0]}>
        <boxGeometry args={[0.07, 1.55, 0.05]} />
        <Glow />
      </mesh>
      <mesh position={[0, 1.2, 0.43]} rotation={[0.14, 0, 0]}>
        <boxGeometry args={[0.04, 1.01, 0.04]} />
        <Glow />
      </mesh>

      <Arm side={-1} hand={leftHand} color={palette.slate} fist={fist} />
      <Arm side={1} hand={rightHand} color={palette.teal} fist={fist} />
    </group>
  );
};
