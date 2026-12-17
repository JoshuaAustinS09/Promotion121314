import React from "react";
import {palette} from "../theme";

type Props = {position: [number, number, number]; color: string; open: boolean; spin: number};

export const PlanetS5: React.FC<Props> = ({position, color, open, spin}) => (
  <group position={position} rotation={[0.15, 0, spin]}>
    <mesh>
      <sphereGeometry args={[0.8, 32, 24]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh position={[0, 0.98, 0]}>
      <boxGeometry args={[0.6, 0.4, 0.45]} />
      <meshStandardMaterial color={palette.peach} />
    </mesh>
    <mesh position={[0, 1.34, 0]} rotation={[0, Math.PI / 4, 0]}>
      <coneGeometry args={[0.52, 0.32, 4]} />
      <meshStandardMaterial color={color} />
    </mesh>
    <mesh position={[0, 0.93, 0.24]}>
      <boxGeometry args={[0.2, 0.28, 0.02]} />
      <meshStandardMaterial color={color} emissive={palette.peach} emissiveIntensity={open ? 0.9 : 0} />
    </mesh>
  </group>
);
