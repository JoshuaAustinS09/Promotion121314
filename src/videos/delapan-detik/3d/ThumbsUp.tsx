import React from "react";
import * as THREE from "three";
import {RoundedBox} from "@react-three/drei";
import {cameraBasis} from "./CityScene";
import type {CameraPose} from "./CityScene";
import {brand} from "../theme";

// Tangan jempol 3D low-poly (RoundedBox + silinder), ditempel di RUANG KAMERA seperti SitoInView:
// posisi = kamera + depan*dist + kanan*r + atas*u, menghadap lensa. SitoMesh tidak punya lengan, jadi
// "Sito mengacungkan jempol" = tangan ini muncul di sisi Sito. Warna hanya biru/navy brand (sama dengan Sito).
// `appear` (0..1, boleh >1 untuk overshoot) = skala muncul; `pulse` (0..1) = jempol menyentak naik.
type ThumbsUpProps = {
  pose: CameraPose;
  dist: number;
  r: number;
  u: number;
  scale?: number;
  appear?: number;
  pulse?: number;
  rotY?: number;
  rotZ?: number;
};

const _m = new THREE.Matrix4();

export const ThumbsUp: React.FC<ThumbsUpProps> = ({pose, dist, r, u, scale = 1, appear = 1, pulse = 0, rotY = 0, rotZ = 0}) => {
  const {fwd, right, up} = cameraBasis(pose);
  const pos: [number, number, number] = [
    pose.position[0] + fwd[0] * dist + right[0] * r + up[0] * u,
    pose.position[1] + fwd[1] * dist + right[1] * r + up[1] * u,
    pose.position[2] + fwd[2] * dist + right[2] * r + up[2] * u,
  ];
  _m.makeBasis(new THREE.Vector3(right[0], right[1], right[2]), new THREE.Vector3(up[0], up[1], up[2]), new THREE.Vector3(-fwd[0], -fwd[1], -fwd[2]));
  const q = new THREE.Quaternion().setFromRotationMatrix(_m);
  const s = Math.max(0.001, appear) * scale;
  const thumbLift = 0.12 * pulse;
  return (
    <group position={pos} quaternion={q}>
      <pointLight position={[0.6, 1.6, 4]} intensity={Math.PI * 0.6} distance={5.5} decay={0} />
      <group scale={[s, s, s]} rotation={[0, rotY, rotZ]}>
        {/* kepalan */}
        <RoundedBox args={[1.0, 0.85, 0.6]} radius={0.18} smoothness={3}>
          <meshStandardMaterial color={brand.blue} />
        </RoundedBox>
        {/* garis jari */}
        {[-0.3, -0.12, 0.06].map((y) => (
          <mesh key={y} position={[0.04, y, 0.31]}>
            <boxGeometry args={[0.8, 0.035, 0.02]} />
            <meshStandardMaterial color={brand.navy} />
          </mesh>
        ))}
        {/* jempol (naik + menyentak) */}
        <group position={[-0.2, 0.3 + thumbLift, 0.02]} rotation={[0, 0, 0.12 - 0.1 * pulse]}>
          <mesh position={[0, 0.4, 0]}>
            <cylinderGeometry args={[0.2, 0.22, 0.8, 16]} />
            <meshStandardMaterial color={brand.blue} />
          </mesh>
          <mesh position={[0, 0.8, 0]}>
            <sphereGeometry args={[0.2, 16, 12]} />
            <meshStandardMaterial color={brand.blue} />
          </mesh>
        </group>
        {/* manset */}
        <RoundedBox args={[1.1, 0.35, 0.7]} radius={0.1} smoothness={3} position={[0, -0.6, 0]}>
          <meshStandardMaterial color={brand.navy} />
        </RoundedBox>
      </group>
    </group>
  );
};
