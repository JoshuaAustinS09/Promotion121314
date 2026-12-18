import React from "react";
import {Easing, OffthreadVideo, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {COLORS} from "./palette3d";
import {LAPTOP_POS, SCREEN_SIZE, projectToScreen5} from "./worldS5";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const ENTER_FROM = 16;

// Transformasi laptop 3D (mendukung override untuk S6 saat laptop bergeser ke kiri).
export const laptopTransform5 = (
  f: number,
  fps: number,
  opts?: {settled?: boolean; x?: number; scaleMul?: number},
) => {
  const settled = opts?.settled ?? false;
  const s = settled
    ? 1
    : spring({frame: Math.max(0, f - ENTER_FROM), fps, config: {damping: 13, stiffness: 120, mass: 0.9}});
  const scale = (settled ? 1 : f >= ENTER_FROM ? interpolate(s, [0, 1], [0.05, 1]) : 0) * (opts?.scaleMul ?? 1);
  const yOffset = (settled ? 0 : interpolate(s, [0, 1], [-2.2, 0])) + (settled || f > 45 ? Math.sin(f / 14) * 0.05 : 0);
  const lidOpen = settled
    ? 0
    : interpolate(f, [ENTER_FROM, ENTER_FROM + 20], [Math.PI * 0.45, 0], {
        ...clamp,
        easing: Easing.out(Easing.cubic),
      });
  return {
    x: opts?.x ?? LAPTOP_POS.x,
    y: LAPTOP_POS.y + yOffset,
    z: LAPTOP_POS.z,
    scale,
    lidOpen,
  };
};

// Rangka laptop 3D raksasa di tengah gedung yang terbuka (di dalam <ThreeCanvas>).
export const Screen3D: React.FC<{settled?: boolean; x?: number; scaleMul?: number}> = ({settled, x, scaleMul}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = laptopTransform5(f, fps, {settled, x, scaleMul});
  if (t.scale <= 0.01) return null;

  const bezelW = SCREEN_SIZE.w + 0.34;
  const bezelH = SCREEN_SIZE.h + 0.34;
  const baseD = 2.2;

  return (
    <group position={[t.x, t.y, t.z]} scale={t.scale}>
      {/* Bodi layar / lid */}
      <group position={[0, -bezelH / 2, 0]} rotation={[t.lidOpen, 0, 0]}>
        <group position={[0, bezelH / 2, 0]}>
          {/* Bezel navy */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={[bezelW, bezelH, 0.16]} />
            <meshStandardMaterial color={COLORS.navy} roughness={0.45} />
          </mesh>
          {/* Bingkai cahaya biru di tepi layar */}
          <mesh position={[0, 0, 0.082]}>
            <planeGeometry args={[SCREEN_SIZE.w + 0.08, SCREEN_SIZE.h + 0.08]} />
            <meshBasicMaterial color={COLORS.blue} />
          </mesh>
          {/* Backing layar putih */}
          <mesh position={[0, 0, 0.086]}>
            <planeGeometry args={[SCREEN_SIZE.w, SCREEN_SIZE.h]} />
            <meshBasicMaterial color={COLORS.white} />
          </mesh>
        </group>
      </group>

      {/* Alas keyboard laptop */}
      <group position={[0, -bezelH / 2 - 0.06, baseD / 2 - 0.1]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[bezelW + 0.16, 0.12, baseD]} />
          <meshStandardMaterial color={COLORS.trim} roughness={0.5} />
        </mesh>
        {/* Area keyboard */}
        <mesh position={[0, 0.065, -0.35]}>
          <boxGeometry args={[bezelW - 0.6, 0.02, 1.5]} />
          <meshStandardMaterial color={COLORS.navy} roughness={0.6} />
        </mesh>
        {/* Trackpad */}
        <mesh position={[0, 0.065, 0.85]}>
          <boxGeometry args={[1.4, 0.02, 0.7]} />
          <meshStandardMaterial color={COLORS.doorSlab} roughness={0.5} />
        </mesh>
      </group>
    </group>
  );
};

// Video demo desktop HTML yang diproyeksikan tepat ke dalam layar laptop 3D (frame-akurat lewat OffthreadVideo).
export const ScreenVideoOverlay: React.FC<{
  src: string;
  trimBefore: number;
  settled?: boolean;
  x?: number;
  scaleMul?: number;
  project?: (p: [number, number, number], f: number) => {x: number; y: number};
}> = ({src, trimBefore, settled = false, x, scaleMul, project = projectToScreen5}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = laptopTransform5(f, fps, {settled, x, scaleMul});
  if (!settled && (f < ENTER_FROM + 10 || t.scale < 0.35)) return null;

  const hw = (SCREEN_SIZE.w / 2) * t.scale;
  const hh = (SCREEN_SIZE.h / 2) * t.scale;
  const z = t.z + 0.09 * t.scale;

  const tl = project([t.x - hw, t.y + hh, z], f);
  const br = project([t.x + hw, t.y - hh, z], f);
  const w = Math.max(0, br.x - tl.x);
  const h = Math.max(0, br.y - tl.y);
  const op = settled ? 1 : interpolate(f, [ENTER_FROM + 10, ENTER_FROM + 18], [0, 1], clamp);

  return (
    <div
      style={{
        position: "absolute",
        left: tl.x,
        top: tl.y,
        width: w,
        height: h,
        overflow: "hidden",
        borderRadius: 6,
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
