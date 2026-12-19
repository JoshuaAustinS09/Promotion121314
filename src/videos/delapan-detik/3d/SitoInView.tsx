import React from "react";
import * as THREE from "three";
import {cameraBasis} from "./CityScene";
import type {CameraPose} from "./CityScene";
import {SitoMesh} from "./SitoMesh";
import type {SitoPose} from "./SitoMesh";

// ---------------------------------------------------------------------------------------------
// Sito (SitoMesh milik Josh, tidak diubah) ditempel di RUANG KAMERA, seperti ponsel di S3/S4:
// posisi = kamera + depan * dist + kanan * r + atas * u, menghadap lensa. Jadi Sito ikut kamera kota dan
// gampang ditaruh di titik layar tertentu. Dipakai ulang di P2 (menunjuk kartu), P3 (jempol), CTA (menunjuk tombol).
//
// `sito` = pose SitoMesh TANPA x/y/scale (squash, rotY, rotZ, blink, lookX, lookY). SitoMesh memakai meshStandardMaterial,
// jadi ada satu pointLight kecil (jangkauan terbatas, decay 0) di depan Sito supaya mukanya tidak gelap oleh cahaya kota.
// ---------------------------------------------------------------------------------------------

type SitoInViewProps = {
  pose: CameraPose; // kamera aktif
  dist: number; // jarak dari lensa (unit dunia)
  r: number; // geser kanan (+) / kiri (-) dalam unit dunia pada jarak `dist`
  u: number; // geser atas (+) / bawah (-)
  scale: number; // skala seragam SitoMesh (tinggi Sito ~ 2.1 x scale unit)
  sito?: Omit<SitoPose, "x" | "y" | "scale">;
  fill?: number; // intensitas lampu isi (default Math.PI * 0.6)
};

// px layar dari offset ruang-kamera (r, u) pada jarak dist. Dipakai untuk menaruh elemen 2D (glow) tepat di Sito.
export const viewToScreen = (dist: number, r: number, u: number, fov: number, w: number, h: number) => {
  const ppu = h / 2 / (dist * Math.tan((fov * Math.PI) / 360));
  return {x: w / 2 + r * ppu, y: h / 2 - u * ppu, ppu};
};

const _m = new THREE.Matrix4();

export const SitoInView: React.FC<SitoInViewProps> = ({pose, dist, r, u, scale, sito, fill = Math.PI * 0.6}) => {
  const {fwd, right, up} = cameraBasis(pose);
  const pos: [number, number, number] = [
    pose.position[0] + fwd[0] * dist + right[0] * r + up[0] * u,
    pose.position[1] + fwd[1] * dist + right[1] * r + up[1] * u,
    pose.position[2] + fwd[2] * dist + right[2] * r + up[2] * u,
  ];
  _m.makeBasis(
    new THREE.Vector3(right[0], right[1], right[2]),
    new THREE.Vector3(up[0], up[1], up[2]),
    new THREE.Vector3(-fwd[0], -fwd[1], -fwd[2]),
  );
  const q = new THREE.Quaternion().setFromRotationMatrix(_m);
  return (
    <group position={pos} quaternion={q}>
      <pointLight position={[0.6, 1.6, 4]} intensity={fill} distance={5.5} decay={0} />
      <SitoMesh pose={{x: 0, y: 0, scale, ...sito}} />
    </group>
  );
};
