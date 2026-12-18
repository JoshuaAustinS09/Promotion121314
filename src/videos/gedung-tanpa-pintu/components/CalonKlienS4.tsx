import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {Person3D} from "./Person3D";
import {groundY} from "./worldS2";
import {S3_CLIENT_SPEED_REF} from "./worldS3";
import {
  CLIENT_TURN_END,
  clientPos4,
  clientSpeed4,
  clientWalkPhase4,
  LAND_FRAME,
} from "./worldS4";

// Koreografi Calon Klien di S4 (frame LOKAL 0-104). Mulai persis dari akhir S3 (berjalan malas ke +x, badan condong 0,1).
//   0-16   terus berjalan (belum tahu ada yang jatuh)
//   17     Sito mendarat: berhenti dalam 6 frame, loncat kecil kaget, badan condong ke belakang, kedua tangan terangkat
//   18-40  MENOLEH: badan berputar lewat menghadap kamera ke arah Sito (3/4, wajah terlihat)
//   40-104 berdiri memandang Sito: tangan turun pelan, kepala miring penasaran, napas tipis
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const L = LAND_FRAME;
const SHOCK_ARM = -1.3; // sudut lengan terangkat kaget (mirip SHOCK_ARM di S2)

export const CalonKlienS4: React.FC = () => {
  const frame = useCurrentFrame();

  const pos = clientPos4(frame);
  const speed = clientSpeed4(frame);
  const walkAmp = Math.min(1, speed / S3_CLIENT_SPEED_REF) * 0.75; // sama dengan S3: langkah lesu
  const walk = clientWalkPhase4(frame);
  const swing = Math.sin(walk) * 0.7 * walkAmp;

  // Lengan: ikut ayunan jalan -> terangkat kaget -> turun pelan.
  const shock = interpolate(frame, [L + 1, L + 5], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const relax = interpolate(frame, [L + 30, L + 56], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const armR = (swing * 0.8 * (1 - shock) + SHOCK_ARM * shock) * (1 - relax) + 0.04 * relax;
  const armL = (-swing * 0.8 * (1 - shock) + SHOCK_ARM * shock) * (1 - relax) + 0.04 * relax;

  // Badan: condong 0,1 (akhir S3) -> terhentak ke belakang -> tegak, plus napas.
  const lean =
    interpolate(frame, [0, L, L + 4, L + 14, L + 40, 104], [0.1, 0.1, -0.32, -0.12, -0.02, -0.02], {
      ...clamp,
      easing: Easing.out(Easing.cubic),
    }) +
    0.012 * Math.sin(frame * 0.14) * interpolate(frame, [L + 20, L + 30], [0, 1], clamp);

  // Loncat kecil saat kaget.
  const hop = 0.16 * Math.sin(Math.PI * Math.min(1, Math.max(0, (frame - L - 1) / 9)));

  // Menoleh: dari menghadap +x (π/2) lewat menghadap kamera (0) sampai 3/4 ke kiri.
  const rotY = interpolate(frame, [0, L + 2, L + 24], [Math.PI / 2, Math.PI / 2, CLIENT_TURN_END], {
    ...clamp,
    easing: Easing.inOut(Easing.cubic),
  });

  // Kepala miring penasaran setelah menoleh, lalu goyang tipis.
  const headTilt =
    interpolate(frame, [0, L + 10, L + 34], [0, 0, 0.22], {...clamp, easing: Easing.inOut(Easing.quad)}) +
    0.025 * Math.sin(frame * 0.09) * interpolate(frame, [L + 34, L + 44], [0, 1], clamp);

  return (
    <Person3D
      pose={{
        x: pos.x,
        z: pos.z,
        y: groundY(pos.z) + hop,
        rotY,
        walk,
        walkAmp,
        lean,
        armL,
        armR,
        headTilt,
      }}
    />
  );
};
