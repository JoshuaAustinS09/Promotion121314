import React from "react";
import {COLORS, mixHex} from "./palette3d";

// Tokoh low-poly untuk dua peran (Calon Klien dan Pemilik Bisnis): bedanya cuma warna lewat `look`.
// Komponen MURNI (tanpa hook waktu), sama seperti SitoMesh: semua gerak datang dari props `pose`,
// jadi tiap scene bebas membuat koreografinya sendiri dari useCurrentFrame().
//
// Sistem koordinat: asal (0,0,0) = telapak kaki, tinggi badan ±1.85 satuan dunia (scale = 1).
// rotY = 0 -> tokoh menghadap +z (ke arah kamera S1/S2). rotY = Math.PI -> menghadap -z (ke gedung).

export type PersonPose = {
  x: number;
  z: number;
  y?: number; // tinggi tanah di titik itu (undakan)
  rotY?: number;
  scale?: number;
  walk?: number; // fase langkah (radian); naik = melangkah, turun = melangkah mundur
  walkAmp?: number; // 0 = diam, 1 = langkah penuh
  lean?: number; // radian, + = condong ke depan, - = condong ke belakang (badan atas, pivot di pinggul)
  squashZ?: number; // pengali kedalaman badan atas (penyet saat membentur)
  armL?: number; // sudut lengan (radian, 0 = lurus ke bawah, negatif = terangkat ke depan). Kosong = ikut ayunan jalan
  armR?: number;
  armRoll?: number; // lengan kanan diputar ke dalam (menuju kepala)
  headTilt?: number; // miring kepala (radian)
};

export type PersonLook = {
  shirt?: string;
  pants?: string;
  skin?: string;
  hair?: string;
  shoes?: string;
};

// Calon Klien: kemeja Electric Blue. (Pemilik Bisnis nanti: kemeja navy terang, lihat catatan di HANDOFF.)
// Semua warna turunan palet konsep (campuran navy / putih / biru), bukan warna baru.
const DEFAULT_LOOK: Required<PersonLook> = {
  shirt: COLORS.blue,
  pants: COLORS.doorSlab, // navy dicampur putih 40%: tetap terbaca di depan gedung navy
  skin: mixHex(COLORS.white, COLORS.navy, 0.06),
  hair: mixHex(COLORS.navy, COLORS.white, 0.3),
  shoes: COLORS.white,
};

const HIP_Y = 0.78;

export const Person3D: React.FC<{pose: PersonPose; look?: PersonLook}> = ({pose, look}) => {
  const {
    x,
    z,
    y = 0,
    rotY = 0,
    scale = 1,
    walk = 0,
    walkAmp = 0,
    lean = 0,
    squashZ = 1,
    armRoll = 0,
    headTilt = 0,
  } = pose;
  const c = {...DEFAULT_LOOK, ...look};

  const swing = Math.sin(walk) * 0.7 * walkAmp;
  const bob = Math.abs(Math.cos(walk)) * 0.05 * walkAmp;
  const armL = pose.armL ?? -swing * 0.8; // lengan berlawanan dengan kaki
  const armR = pose.armR ?? swing * 0.8;

  return (
    <group position={[x, y + bob, z]} rotation={[0, rotY, 0]} scale={scale}>
      {/* kaki: pivot di pinggul, ayun berlawanan */}
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 0.14, HIP_Y, 0]} rotation={[side === -1 ? swing : -swing, 0, 0]}>
          <mesh position={[0, -0.35, 0]} castShadow>
            <boxGeometry args={[0.21, 0.7, 0.23]} />
            <meshStandardMaterial color={c.pants} flatShading />
          </mesh>
          <mesh position={[0, -0.74, 0.05]} castShadow>
            <boxGeometry args={[0.23, 0.1, 0.36]} />
            <meshStandardMaterial color={c.shoes} flatShading />
          </mesh>
        </group>
      ))}

      {/* badan atas: pivot di pinggul (condong dan penyet dihitung dari sini) */}
      <group position={[0, HIP_Y, 0]} rotation={[lean, 0, 0]} scale={[1, 1, squashZ]}>
        <mesh position={[0, 0.31, 0]} castShadow>
          <boxGeometry args={[0.6, 0.64, 0.33]} />
          <meshStandardMaterial color={c.shirt} flatShading />
        </mesh>

        {/* lengan: pivot di bahu */}
        {([-1, 1] as const).map((side) => (
          <group
            key={side}
            position={[side * 0.39, 0.58, 0]}
            rotation={[side === -1 ? armL : armR, 0, side === 1 ? -armRoll : 0]}
          >
            <mesh position={[0, -0.28, 0]} castShadow>
              <boxGeometry args={[0.15, 0.56, 0.15]} />
              <meshStandardMaterial color={c.shirt} flatShading />
            </mesh>
            <mesh position={[0, -0.6, 0]} castShadow>
              <icosahedronGeometry args={[0.095, 0]} />
              <meshStandardMaterial color={c.skin} flatShading />
            </mesh>
          </group>
        ))}

        {/* kepala: sedikit tumpang tindih dengan badan supaya tanpa leher pun menyatu */}
        <group position={[0, 0.84, 0]} rotation={[0, 0, headTilt]}>
          <mesh castShadow>
            <icosahedronGeometry args={[0.23, 1]} />
            <meshStandardMaterial color={c.skin} flatShading />
          </mesh>
          {/* rambut: setengah bola menutup atas dan belakang kepala */}
          <mesh position={[0, 0.02, -0.02]} rotation={[-0.35, 0, 0]} castShadow>
            <sphereGeometry args={[0.245, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial color={c.hair} flatShading />
          </mesh>
          {/* mata (hanya terlihat kalau tokoh menghadap kamera) */}
          {([-1, 1] as const).map((side) => (
            <mesh key={side} position={[side * 0.085, 0.02, 0.215]}>
              <icosahedronGeometry args={[0.035, 0]} />
              <meshBasicMaterial color={COLORS.navy} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
};
