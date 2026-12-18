import React, {useLayoutEffect} from "react";
import {useThree} from "@react-three/fiber";
import {Easing, interpolate, useCurrentFrame} from "remotion";

export type CamPose = {
  pos: [number, number, number];
  pitch: number; // radian; positif = mendongak
  yaw?: number; // radian
};

export type Shake = {
  frame: number; // frame LOKAL saat hentakan
  amp: number; // 1 = sedang
  decay?: number; // makin besar makin lama gemetarnya (frame)
};

type Props = {
  from: CamPose;
  to: CamPose;
  duration: number; // lama dolly (frame)
  start?: number; // frame LOKAL mulai dolly
  easing?: (t: number) => number;
  shakes?: Shake[];
};

// Kamera sinematik: berpindah dari pose `from` ke `to`, plus guncangan yang meluruh.
// Dipakai ulang di scene 3D lain. Semua dihitung dari useCurrentFrame() (bukan useFrame R3F).
export const CameraRig: React.FC<Props> = ({
  from,
  to,
  duration,
  start = 0,
  easing = Easing.out(Easing.quad),
  shakes = [],
}) => {
  const frame = useCurrentFrame();
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);

  const t = interpolate(frame, [start, start + duration], [0, 1], {
    easing,
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const lerp = (a: number, b: number) => a + (b - a) * t;

  // Guncangan: jumlah sinus beda frekuensi dikali amplop eksponensial (deterministik, tanpa random).
  let sx = 0;
  let sy = 0;
  let sr = 0;
  for (const s of shakes) {
    const dt = frame - s.frame;
    if (dt < 0) continue;
    const env = s.amp * Math.exp(-dt / (s.decay ?? 5));
    sx += env * Math.sin(dt * 2.7 + 1.3) * 0.35;
    sy += env * Math.sin(dt * 3.9 + 0.4) * 0.3;
    sr += env * Math.sin(dt * 3.1 + 2.1) * 0.012;
  }

  useLayoutEffect(() => {
    camera.position.set(lerp(from.pos[0], to.pos[0]) + sx, lerp(from.pos[1], to.pos[1]) + sy, lerp(from.pos[2], to.pos[2]));
    camera.rotation.order = "YXZ";
    camera.rotation.set(lerp(from.pitch, to.pitch) + sy * 0.02, lerp(from.yaw ?? 0, to.yaw ?? 0) + sx * 0.02, sr);
    invalidate();
  });

  return null;
};
