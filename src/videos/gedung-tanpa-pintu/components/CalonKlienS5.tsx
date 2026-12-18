import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {Person3D} from "./Person3D";
import {STRIDE} from "./worldS2";
import {CLIENT_TURN_END, clientPos4} from "./worldS4";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const END_S4 = clientPos4(104); // (1.96, 4.30)

// Koreografi Calon Klien di S5:
//   0-16    melanjutkan pose akhir S4 di (1.96, 4.30)
//   16-34   berbalik menghadap gedung (-z)
//   28-96   berjalan masuk ke arah gedung yang terbuka menuju depan laptop (x=1.5, z=0.9)
//   96+     berhenti mengagumi layar laptop
export const CalonKlienS5: React.FC = () => {
  const f = useCurrentFrame();

  const walk = interpolate(f, [28, 96], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const turn = interpolate(f, [14, 34], [CLIENT_TURN_END, -Math.PI + 0.65], {...clamp, easing: Easing.inOut(Easing.cubic)});

  const x = interpolate(walk, [0, 1], [END_S4.x, 2.95]);
  const z = interpolate(walk, [0, 1], [END_S4.z, 2.7]);
  const dist = Math.hypot(x - END_S4.x, z - END_S4.z);
  const walkAmp = f >= 28 && f <= 96 ? interpolate(f, [28, 34, 90, 96], [0, 1, 1, 0], clamp) : 0;
  const phase = (dist * Math.PI) / STRIDE;

  return (
    <Person3D
      pose={{
        x,
        z,
        y: z < 2.6 ? 0.3 : 0, // naik undakan tangga saat masuk
        rotY: turn,
        walk: phase,
        walkAmp,
        lean: walkAmp * 0.05,
        headTilt: f > 96 ? 0.08 * Math.sin((f - 96) / 14) : 0,
      }}
    />
  );
};
