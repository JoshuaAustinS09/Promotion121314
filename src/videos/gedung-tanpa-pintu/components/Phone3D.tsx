import React from "react";
import {Easing, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {COLORS} from "./palette3d";
import {LAPTOP_POS} from "./worldS5";
import {PHONE_SIZE, PHONE_TARGET, projectToScreen6} from "./worldS6";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const EMERGE_END = 28;

// Transformasi ponsel 3D di S6: keluar dari layar laptop (f0-28) sambil berputar 360°, lalu melayang di kanan depan.
export const phoneTransform6 = (f: number, fps: number) => {
  const emerge = spring({frame: f, fps, config: {damping: 14, stiffness: 110, mass: 0.85}});
  const spin = interpolate(f, [4, EMERGE_END], [Math.PI * 2, 0], {...clamp, easing: Easing.out(Easing.cubic)});

  const x = interpolate(emerge, [0, 1], [LAPTOP_POS.x, PHONE_TARGET.x]);
  const y = interpolate(emerge, [0, 1], [LAPTOP_POS.y, PHONE_TARGET.y]) + Math.sin(f / 12) * 0.06;
  const z = interpolate(emerge, [0, 1], [LAPTOP_POS.z + 0.3, PHONE_TARGET.z]);
  const scale = interpolate(emerge, [0, 1], [0.25, 1]);
  const rotY = spin + (f > EMERGE_END ? Math.sin((f - EMERGE_END) / 16) * 0.06 : 0);

  return {x, y, z, scale, rotY};
};

// Ponsel 3D di dalam <ThreeCanvas> (S6)
export const Phone3D: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = phoneTransform6(f, fps);

  return (
    <group position={[t.x, t.y, t.z]} rotation={[0, t.rotY, 0]} scale={t.scale}>
      {/* Bodi ponsel navy */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[PHONE_SIZE.w + 0.14, PHONE_SIZE.h + 0.14, PHONE_SIZE.d]} />
        <meshStandardMaterial color={COLORS.navy} roughness={0.4} />
      </mesh>
      {/* Bingkai cahaya biru tipis di tepi layar */}
      <mesh position={[0, 0, PHONE_SIZE.d / 2 + 0.002]}>
        <planeGeometry args={[PHONE_SIZE.w + 0.04, PHONE_SIZE.h + 0.04]} />
        <meshBasicMaterial color={COLORS.blue} />
      </mesh>
      {/* Backing layar putih */}
      <mesh position={[0, 0, PHONE_SIZE.d / 2 + 0.006]}>
        <planeGeometry args={[PHONE_SIZE.w, PHONE_SIZE.h]} />
        <meshBasicMaterial color={COLORS.white} />
      </mesh>
      {/* Speaker kecil di atas */}
      <mesh position={[0, PHONE_SIZE.h / 2 - 0.08, PHONE_SIZE.d / 2 + 0.01]}>
        <boxGeometry args={[0.36, 0.03, 0.01]} />
        <meshBasicMaterial color={COLORS.navy} />
      </mesh>
    </group>
  );
};

// Video demo mobile HTML yang diproyeksikan tepat ke layar ponsel 3D setelah selesai berputar.
export const PhoneVideoOverlay: React.FC<{src: string; trimBefore: number}> = ({src, trimBefore}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  if (f < 22) return null;

  const t = phoneTransform6(f, fps);
  const hw = (PHONE_SIZE.w / 2) * t.scale;
  const hh = (PHONE_SIZE.h / 2) * t.scale;
  const z = t.z + (PHONE_SIZE.d / 2 + 0.01) * t.scale;

  const tl = projectToScreen6([t.x - hw, t.y + hh, z], f);
  const br = projectToScreen6([t.x + hw, t.y - hh, z], f);
  const w = Math.max(0, br.x - tl.x);
  const h = Math.max(0, br.y - tl.y);
  const op = interpolate(f, [22, 28], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: tl.x,
        top: tl.y,
        width: w,
        height: h,
        overflow: "hidden",
        borderRadius: 14,
        opacity: op,
        pointerEvents: "none",
      }}
    >
      <OffthreadVideo
        src={staticFile(src)}
        trimBefore={trimBefore}
        muted
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />
    </div>
  );
};
