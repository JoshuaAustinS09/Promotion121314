import {Easing} from "remotion";
import type {CamPose, Shake} from "./CameraRig";
import {CAMERA_FOV, deg} from "./world";
import {S4_CAM_TO} from "./worldS4";
import {HEIGHT, WIDTH} from "../scenes";

// Semua konstanta S5 (12,5-18 dtk, frame global 375-540, lokal 0-165).
export const S5_CAM_FROM: CamPose = S4_CAM_TO;
export const S5_CAM_TO: CamPose = {pos: [-0.15, 2.35, 10.6], pitch: deg(3.5), yaw: deg(0)};
export const S5_CAM_DURATION = 165;
export const S5_CAM_EASE = Easing.inOut(Easing.cubic);
export const S5_SHAKES: Shake[] = [{frame: 4, amp: 0.45, decay: 8}];

export const SPLIT_FROM = 0;
export const SPLIT_TO = 32;

export const LAPTOP_POS = {x: 0.25, y: 2.65, z: 0.4} as const;
export const SCREEN_SIZE = {w: 4.4, h: 2.475} as const; // rasio 16:9

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const camPoseAt5 = (f: number) => {
  const t = S5_CAM_EASE(clamp01(f / S5_CAM_DURATION));
  const lerp = (a: number, b: number) => a + (b - a) * t;
  return {
    pos: [
      lerp(S5_CAM_FROM.pos[0], S5_CAM_TO.pos[0]),
      lerp(S5_CAM_FROM.pos[1], S5_CAM_TO.pos[1]),
      lerp(S5_CAM_FROM.pos[2], S5_CAM_TO.pos[2]),
    ] as [number, number, number],
    pitch: lerp(S5_CAM_FROM.pitch, S5_CAM_TO.pitch),
    yaw: lerp(S5_CAM_FROM.yaw ?? 0, S5_CAM_TO.yaw ?? 0),
  };
};

// Proyeksi titik dunia 3D -> koordinat piksel 1920x1080 pada frame lokal f.
export const projectToScreen5 = (p: [number, number, number], f: number) => {
  const {pos, pitch, yaw} = camPoseAt5(f);
  const d = [p[0] - pos[0], p[1] - pos[1], p[2] - pos[2]];
  const fwd = [-Math.cos(pitch) * Math.sin(yaw), Math.sin(pitch), -Math.cos(pitch) * Math.cos(yaw)];
  const right = [Math.cos(yaw), 0, -Math.sin(yaw)];
  const up = [Math.sin(pitch) * Math.sin(yaw), Math.cos(pitch), Math.sin(pitch) * Math.cos(yaw)];
  const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const depth = dot(d, fwd);
  const th = Math.tan((CAMERA_FOV / 2) * (Math.PI / 180));
  const nx = dot(d, right) / (depth * th * (WIDTH / HEIGHT));
  const ny = dot(d, up) / (depth * th);
  return {x: ((nx + 1) / 2) * WIDTH, y: ((1 - ny) / 2) * HEIGHT};
};
