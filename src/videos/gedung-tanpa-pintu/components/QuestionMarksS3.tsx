import React from "react";
import {Easing, interpolate, spring, useCurrentFrame} from "remotion";
import {FPS} from "../scenes";
import {QuestionMark3D} from "./QuestionMark3D";
import {BOARD_SLOT_Y, BOARD_X, BOARD_Z} from "./worldS3";

// Tiga tanda tanya keluar dari tiga slot kosong papan (Layanan, Harga, Kontak), naik ke atas papan, melayang,
// lalu mengempis saat VO bilang "Kosong." Frame LOKAL S3. Semua dihitung dari useCurrentFrame().
//   pop   : f8, f22, f36 (mengikuti VO yang pelan, jeda antar kata)
//   hover : bob + goyang tipis
//   hilang: f62, f66, f70 (+8 frame), sambil berputar
const POP_AT = [8, 22, 36] as const;
const GONE_AT = [62, 66, 70] as const;
const HOVER_X = [-1.25, 0, 1.25] as const; // relatif BOARD_X
const HOVER_Y = [3.9, 4.25, 3.9] as const;
const HOVER_Z = BOARD_Z + 0.3;
const BASE_SCALE = 0.75;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const QuestionMarksS3: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <group>
      {POP_AT.map((start, i) => {
        const t = frame - start;
        const pop = t < 0 ? 0 : spring({frame: t, fps: FPS, config: {damping: 11, stiffness: 140, mass: 0.8}});
        // naik dari slot ke posisi melayang
        const rise = interpolate(frame, [start, start + 20], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
        const x = BOARD_X + HOVER_X[i] * rise;
        const y = BOARD_SLOT_Y[i] + (HOVER_Y[i] - BOARD_SLOT_Y[i]) * rise;
        const z = BOARD_Z + 0.25 + (HOVER_Z - BOARD_Z - 0.25) * rise;
        const bob = Math.sin(frame * 0.1 + i * 2.1) * 0.08 * rise;
        const sway = Math.sin(frame * 0.07 + i * 1.7) * 0.12 * rise;
        const shrink = interpolate(frame, [GONE_AT[i], GONE_AT[i] + 8], [1, 0], {...clamp, easing: Easing.in(Easing.cubic)});
        return (
          <QuestionMark3D
            key={i}
            pose={{
              x,
              y: y + bob,
              z,
              scale: BASE_SCALE * pop * shrink,
              rotY: -0.1 + (1 - shrink) * Math.PI,
              rotZ: sway,
            }}
          />
        );
      })}
    </group>
  );
};
