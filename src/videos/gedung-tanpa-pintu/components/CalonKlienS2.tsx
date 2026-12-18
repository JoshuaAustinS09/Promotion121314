import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {DustBurst} from "./DustBurst";
import {ImpactRing} from "./ImpactRing";
import {Person3D} from "./Person3D";
import {
  CLIENT_BONK,
  CLIENT_END_ROT_Y,
  CLIENT_RECOIL_END,
  CLIENT_X,
  clientZ,
  groundY,
  STRIDE,
  CLIENT_START_Z,
} from "./worldS2";

// Koreografi Calon Klien di S2 (frame LOKAL 0-89). Semua dihitung dari useCurrentFrame().
//   0-45   jalan lurus ke pintu tengah (kecepatan tetap, sedikit condong ke depan karena buru-buru)
//   45-48  menempel di pintu: badan penyet, cincin + debu + guncangan kamera (03-bonk di global f135)
//   48-78  terpental mundur, badan condong ke belakang, tangan terangkat kaget
//   58-90  satu tangan menggaruk kepala, kepala miring: bingung, badan berputar 3/4 ke kamera
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const SHOCK_ARM = -1.4; // lengan terangkat ke depan saat kaget
const SCRATCH_ARM = -2.5; // lengan kanan naik ke arah kepala

export const CalonKlienS2: React.FC = () => {
  const frame = useCurrentFrame();

  const z = clientZ(frame);
  // Kecepatan (satuan dunia per detik): ambil yang terbesar antara selisih ke frame lalu dan ke frame depan,
  // supaya di frame 0 dan saat benturan kaki tidak tiba-tiba "mati" satu frame.
  const speed = Math.max(Math.abs(z - clientZ(frame - 1)), Math.abs(clientZ(frame + 1) - z)) * 30;
  const walk = ((CLIENT_START_Z - z) * Math.PI) / STRIDE; // fase dari POSISI: mundur = fase turun = langkah mundur
  const walkAmp = Math.min(1, speed / 2.5);
  const sway = Math.sin(walk) * 0.04 * walkAmp;

  const lean = interpolate(
    frame,
    [0, CLIENT_BONK, CLIENT_BONK + 5, CLIENT_BONK + 16, CLIENT_RECOIL_END],
    [0.12, 0.12, -0.45, -0.18, 0],
    clamp
  );
  const squashZ = interpolate(frame, [CLIENT_BONK, CLIENT_BONK + 2, CLIENT_BONK + 8], [1, 0.72, 1], clamp);

  // Lengan: ayunan jalan -> terangkat kaget -> (kanan) menggaruk kepala.
  const swing = Math.sin(walk) * 0.7 * walkAmp;
  const shock = interpolate(frame, [CLIENT_BONK, CLIENT_BONK + 4, CLIENT_BONK + 26], [0, 1, 0], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const scratch = interpolate(frame, [58, 70], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const armL = -swing * 0.8 * (1 - shock) + SHOCK_ARM * shock;
  const armRBase = swing * 0.8 * (1 - shock) + SHOCK_ARM * shock;
  const armR = armRBase * (1 - scratch) + SCRATCH_ARM * scratch;

  const rotY = interpolate(frame, [CLIENT_BONK + 8, CLIENT_RECOIL_END], [Math.PI, CLIENT_END_ROT_Y], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const headTilt = interpolate(frame, [62, CLIENT_RECOIL_END], [0, 0.18], clamp);

  return (
    <group>
      <Person3D
        pose={{
          x: CLIENT_X + sway,
          z,
          y: groundY(z),
          rotY,
          walk,
          walkAmp,
          lean,
          squashZ,
          armL,
          armR,
          armRoll: 0.5 * scratch,
          headTilt,
        }}
      />
      <ImpactRing at={[CLIENT_X, 1.75, 0.2]} start={CLIENT_BONK} />
      <DustBurst at={[CLIENT_X, 0.5, 0.3]} start={CLIENT_BONK} seed="s2-bonk" count={12} />
    </group>
  );
};
