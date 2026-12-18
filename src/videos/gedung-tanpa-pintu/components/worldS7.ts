import {Easing} from "remotion";
import type {CamPose} from "./CameraRig";
import {CAMERA_FOV, deg} from "./world";
import {HEIGHT, WIDTH} from "../scenes";

// Semua konstanta S7 (21-27 dtk, frame global 630-810, lokal 0-180).
export const S7_CAM_FROM: CamPose = {pos: [0, 2.2, 11.4], pitch: deg(1.5), yaw: deg(0)};
export const S7_CAM_TO: CamPose = {pos: [0, 2.15, 10.3], pitch: deg(1.0), yaw: deg(0)};
export const S7_CAM_DURATION = 180;
export const S7_CAM_EASE = Easing.inOut(Easing.cubic);

// Dua kartu terpisah vertikal dengan jarak aman (kartu utama bottom = 3.55 - 1.55 = 2.0; kartu kedua top = 0.72 + 0.95 = 1.67)
export const CARD_MAIN = {x: 0, y: 3.55, z: 0, w: 8.2, h: 3.1, d: 0.4} as const;
export const CARD_SEC = {x: 0, y: 0.72, z: 0.15, w: 5.8, h: 1.9, d: 0.32} as const;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const camPoseAt7 = (f: number) => {
  const t = S7_CAM_EASE(clamp01(f / S7_CAM_DURATION));
  const lerp = (a: number, b: number) => a + (b - a) * t;
  return {
    pos: [
      lerp(S7_CAM_FROM.pos[0], S7_CAM_TO.pos[0]),
      lerp(S7_CAM_FROM.pos[1], S7_CAM_TO.pos[1]),
      lerp(S7_CAM_FROM.pos[2], S7_CAM_TO.pos[2]),
    ] as [number, number, number],
    pitch: lerp(S7_CAM_FROM.pitch, S7_CAM_TO.pitch),
    yaw: lerp(S7_CAM_FROM.yaw ?? 0, S7_CAM_TO.yaw ?? 0),
  };
};

export const projectToScreen7 = (p: [number, number, number], f: number) => {
  const {pos, pitch, yaw} = camPoseAt7(f);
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
