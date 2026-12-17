import React from "react";
import { C } from "./palette";

type Props = {
  position: [number, number, number];
  color: string;
  open: boolean;
  rotationY: number;
};

export const PlanetWarung: React.FC<Props> = ({ position, color, open, rotationY }) => (
  <group position={position} rotation={[0.15, rotationY, 0]}>
    <mesh>
      <sphereGeometry args={[1.25, 32, 24]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh position={[0, 1.5, 0]}>
      <boxGeometry args={[0.9, 0.6, 0.7]} />
      <meshStandardMaterial color={C.peach} />
    </mesh>
    <mesh position={[0, 2.05, 0]} rotation={[0, Math.PI / 4, 0]}>
      <coneGeometry args={[0.8, 0.5, 4]} />
      <meshStandardMaterial color={C.slate} />
    </mesh>
    {/* pintu: menyala = buka, gelap = tutup */}
    <mesh position={[0, 1.42, 0.36]}>
      <boxGeometry args={[0.3, 0.42, 0.02]} />
      <meshStandardMaterial
        color={open ? C.mint : C.slate}
        emissive={C.peach}
        emissiveIntensity={open ? 0.6 : 0}
      />
    </mesh>
  </group>
);
