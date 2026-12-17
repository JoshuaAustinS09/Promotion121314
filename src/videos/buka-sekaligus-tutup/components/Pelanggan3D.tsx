import React from "react";
import { C } from "./palette";

type Props = {
  position: [number, number, number];
  rotationY: number;
  headY: number; // tengok kiri/kanan
  scale: number;
  swing: number; // ayunan tangan & kaki
};

const Limb: React.FC<{ x: number; y: number; angle: number; color: string; len: number }> = ({
  x, y, angle, color, len,
}) => (
  // group = engsel di bahu/pinggul, mesh digeser ke bawah engsel
  <group position={[x, y, 0]} rotation={[angle, 0, 0]}>
    <mesh position={[0, -len / 2, 0]}>
      <cylinderGeometry args={[0.13, 0.11, len, 12]} />
      <meshStandardMaterial color={color} />
    </mesh>
  </group>
);

export const Pelanggan3D: React.FC<Props> = ({ position, rotationY, headY, scale, swing }) => (
  <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
    {/* badan kapsul: silinder + dua bola */}
    <mesh>
      <cylinderGeometry args={[0.45, 0.45, 0.8, 20]} />
      <meshStandardMaterial color={C.mint} />
    </mesh>
    {[0.4, -0.4].map((y) => (
      <mesh key={y} position={[0, y, 0]}>
        <sphereGeometry args={[0.45, 20, 14]} />
        <meshStandardMaterial color={C.mint} />
      </mesh>
    ))}

    <group position={[0, 1.2, 0]} rotation={[0, headY, 0]}>
      <mesh>
        <sphereGeometry args={[0.42, 24, 18]} />
        <meshStandardMaterial color={C.peach} />
      </mesh>
      {[-0.15, 0.15].map((x) => (
        <mesh key={x} position={[x, 0.05, 0.39]}>
          <sphereGeometry args={[0.055, 10, 10]} />
          <meshStandardMaterial color={C.slate} />
        </mesh>
      ))}
      {/* mulut datar = bingung */}
      <mesh position={[0, -0.16, 0.39]} rotation={[0, 0, 0.18]}>
        <boxGeometry args={[0.18, 0.035, 0.03]} />
        <meshStandardMaterial color={C.slate} />
      </mesh>
    </group>

    <Limb x={-0.57} y={0.4} angle={swing} color={C.peach} len={0.85} />
    <Limb x={0.57} y={0.4} angle={-swing} color={C.peach} len={0.85} />
    <Limb x={-0.22} y={-0.7} angle={-swing} color={C.teal} len={0.8} />
    <Limb x={0.22} y={-0.7} angle={swing} color={C.teal} len={0.8} />
  </group>
);
