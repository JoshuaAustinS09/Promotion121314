import React from "react";
import {world} from "../theme";

// Selembar kontrak 3D (konsep bagian 11): kotak tipis putih krem + batang abu tipis (garis teks)
// + silinder merah (segel). Dipakai di S1 (melesat antar gedung) dan S5 (mendarat, f480).
// Ukuran dasar 1.6 x 2.2 unit; ubah lewat `scale`.

type ContractProps = {
  position?: [number, number, number];
  rotation?: [number, number, number];
  scale?: number;
  ghost?: boolean; // true = hanya lembar kosong semi-transparan (jejak gerak)
  opacity?: number;
};

const LINES: {w: number; y: number}[] = [
  {w: 1.2, y: 0.45},
  {w: 1.2, y: 0.22},
  {w: 1.2, y: -0.01},
  {w: 0.9, y: -0.24},
];

export const Contract: React.FC<ContractProps> = ({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  ghost = false,
  opacity = 1,
}) => (
  <group position={position} rotation={rotation} scale={scale}>
    <mesh>
      <boxGeometry args={[1.6, 2.2, 0.05]} />
      <meshLambertMaterial color={world.paper} transparent={opacity < 1} opacity={opacity} />
    </mesh>

    {ghost ? null : (
      <>
        {/* judul */}
        <mesh position={[0, 0.82, 0.035]}>
          <boxGeometry args={[1.0, 0.14, 0.02]} />
          <meshLambertMaterial color={world.concrete} />
        </mesh>
        {/* garis teks */}
        {LINES.map((l, i) => (
          <mesh key={i} position={[0, l.y, 0.035]}>
            <boxGeometry args={[l.w, 0.07, 0.02]} />
            <meshLambertMaterial color={world.concrete} />
          </mesh>
        ))}
        {/* garis tanda tangan */}
        <mesh position={[-0.35, -0.8, 0.035]}>
          <boxGeometry args={[0.6, 0.04, 0.02]} />
          <meshLambertMaterial color={world.concrete} />
        </mesh>
        {/* segel merah (silinder, sumbunya diputar menghadap depan) */}
        <mesh position={[0.45, -0.78, 0.045]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.2, 0.05, 20]} />
          <meshLambertMaterial color={world.seal} />
        </mesh>
      </>
    )}
  </group>
);
