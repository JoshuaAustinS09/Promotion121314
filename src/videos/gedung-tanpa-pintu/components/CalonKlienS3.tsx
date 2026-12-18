import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {Person3D} from "./Person3D";
import {groundY} from "./worldS2";
import {clientPos3, clientRotY3, clientWalkPhase3, S3_CLIENT_SPEED_REF} from "./worldS3";

// Koreografi Calon Klien di S3 (frame LOKAL 0-89). Mulai persis dari pose akhir S2 (tangan kanan di kepala).
//   0-28   lepaskan tangan, berbalik, turun dari undakan ke depan papan (jalan pelan)
//   28-50  berdiri menghadap papan, mendongak membaca (slot kosong)
//   46-60  badan melorot (menghela napas)
//   50-62  berbalik lewat menghadap kamera
//   60-89  berjalan pergi ke kanan layar dengan langkah malas (S4 melanjutkan dari sini)
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const S2_END_ARM_R = -2.5; // sama dengan SCRATCH_ARM di CalonKlienS2
const S2_END_ROLL = 0.5;
const S2_END_TILT = 0.18;

export const CalonKlienS3: React.FC = () => {
  const frame = useCurrentFrame();

  const pos = clientPos3(frame);
  const prev = clientPos3(frame - 1);
  const next = clientPos3(frame + 1);
  const speed = Math.max(Math.hypot(pos.x - prev.x, pos.z - prev.z), Math.hypot(next.x - pos.x, next.z - pos.z)) * 30;
  const walkAmp = Math.min(1, speed / S3_CLIENT_SPEED_REF) * 0.75; // langkah lebih kecil dari S2: lesu, bukan buru-buru
  const walk = clientWalkPhase3(frame);

  // Tangan kanan turun dari kepala (f0-14), lalu ikut ayunan jalan.
  const swing = Math.sin(walk) * 0.7 * walkAmp;
  const released = interpolate(frame, [0, 14], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const armR = S2_END_ARM_R * (1 - released) + swing * 0.8 * released;
  const armL = -swing * 0.8;
  const armRoll = S2_END_ROLL * (1 - released);

  const headTilt = interpolate(frame, [0, 26, 36, 46, 56, 89], [S2_END_TILT, S2_END_TILT, -0.1, -0.1, 0.14, 0.0], clamp);
  const lean = interpolate(frame, [0, 34, 42, 50, 58, 89], [0, 0, -0.08, 0.2, 0.2, 0.1], {
    ...clamp,
    easing: Easing.inOut(Easing.quad),
  });

  return (
    <Person3D
      pose={{
        x: pos.x,
        z: pos.z,
        y: groundY(pos.z),
        rotY: clientRotY3(frame),
        walk,
        walkAmp,
        lean,
        armL,
        armR,
        armRoll,
        headTilt,
      }}
    />
  );
};
