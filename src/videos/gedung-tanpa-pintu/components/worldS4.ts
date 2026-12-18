import type {CamPose, Shake} from "./CameraRig";
import {deg, CAMERA_FOV} from "./world";
import {STRIDE} from "./worldS2";
import {clientWalkPhase3, LEAVE_START, READ_X, READ_Z, S3_CAM_TO, S3_END_X, S3_END_Z} from "./worldS3";
import {HEIGHT, WIDTH} from "../scenes";

// Semua angka S4 (9-12,5 dtk, frame global 270-375). Semua frame di sini LOKAL S4 (0-104).
// Pose awal S4 = pose akhir S3 (kamera `S3_CAM_TO`, Calon Klien di (`S3_END_X`, `S3_END_Z`) masih berjalan ke +x).
// S5 akan mengimpor dari file ini kalau perlu pose akhir S4 (kamera `S4_CAM_TO`, Sito, Calon Klien).

// ---- Momen pendaratan ------------------------------------------------------------------------
// Frame LOKAL saat Sito menyentuh tanah = puncak "buk" di 05-drop.mp3 (global 270 + LAND_FRAME).
// Kalau setelah didengar bunyi "buk"-nya lebih awal/lambat, ubah angka ini SAJA:
// caption, gelombang, debu, guncangan kamera, dan reaksi Calon Klien semuanya mengikuti.
export const LAND_FRAME = 16;

// ---- Sito ------------------------------------------------------------------------------------
// Satuan dunia gedung (tinggi gedung 7,2; orang 1,85). Model Sito ±2,18 tinggi x skala (lihat SitoMesh).
export const SITO_X = 0.0; // tepat di depan pintu tengah (pintu di x = 0)
export const SITO_Z = 3.5; // di trotoar, di depan tangga (tangga mulai z < 3)
export const SITO_SCALE = 1.3;
export const SITO_HALF = 1.09; // setengah tinggi model (lokal, sudah termasuk bevel), dikali skala = jarak pusat ke alas
export const SIDEWALK_Y = 0.04; // permukaan trotoar (lihat Ground di Props.tsx)
export const SITO_START_BOTTOM = 7.4; // tinggi alas Sito di frame 0: di atas tepi layar, jadi belum terlihat

// ---- Kamera ----------------------------------------------------------------------------------
// Terus merayap (tidak pernah diam) dari pose akhir S3: sedikit maju dan bergeser ke tengah,
// pitch turun supaya kaki Sito (dan bayangannya) tetap di atas kotak caption.
export const S4_CAM_FROM: CamPose = S3_CAM_TO;
export const S4_CAM_TO: CamPose = {pos: [-0.4, 1.7, 12.6], pitch: deg(0.5), yaw: deg(1)};
export const S4_CAM_DURATION = 105;
export const S4_CAM_EASE = (t: number) => t; // linear: kecepatan nyambung dengan S3 (juga linear)
export const S4_SHAKES: Shake[] = [{frame: LAND_FRAME, amp: 0.8, decay: 6}];

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

// Pose kamera di frame f (tanpa guncangan). Sama persis dengan hitungan CameraRig.
export const camPoseAt4 = (f: number) => {
  const t = S4_CAM_EASE(clamp01(f / S4_CAM_DURATION));
  const lerp = (a: number, b: number) => a + (b - a) * t;
  return {
    pos: [
      lerp(S4_CAM_FROM.pos[0], S4_CAM_TO.pos[0]),
      lerp(S4_CAM_FROM.pos[1], S4_CAM_TO.pos[1]),
      lerp(S4_CAM_FROM.pos[2], S4_CAM_TO.pos[2]),
    ] as [number, number, number],
    pitch: lerp(S4_CAM_FROM.pitch, S4_CAM_TO.pitch),
    yaw: lerp(S4_CAM_FROM.yaw ?? 0, S4_CAM_TO.yaw ?? 0),
  };
};

// Titik dunia -> piksel layar (1920x1080) di frame f. Urutan rotasi kamera "YXZ" seperti di CameraRig.
// Dipakai supaya pusat gelombang biru 2D tepat di Sito walau angka kamera diubah.
export const projectToScreen = (p: [number, number, number], f: number) => {
  const {pos, pitch, yaw} = camPoseAt4(f);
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

// Pusat gelombang biru 2D = pusat badan Sito saat mendarat.
export const WAVE_CENTER = projectToScreen([SITO_X, SIDEWALK_Y + SITO_HALF * SITO_SCALE, SITO_Z], LAND_FRAME);

// ---- Calon Klien -----------------------------------------------------------------------------
// Melanjutkan langkah S3 (kecepatan akhir lintasan S3), kaget di LAND_FRAME, berhenti, lalu menoleh ke Sito.
// Kecepatan akhir S3 = turunan `tOut` di u = 1 (0,5 per satuan u), u berjalan dari LEAVE_START sampai f89.
const S3_LAST = 89;
const V0X = ((S3_END_X - READ_X) * 0.5) / (S3_LAST - LEAVE_START); // satuan dunia per frame
const V0Z = ((S3_END_Z - READ_Z) * 0.5) / (S3_LAST - LEAVE_START);
export const CLIENT_V0 = Math.hypot(V0X, V0Z); // ±0,038 sat/frame = ±1,14 sat/dtk
export const CLIENT_STOP_FRAMES = 6; // lama ia melambat sampai berhenti setelah pendaratan
export const CLIENT_TURN_END = -1.15; // arah hadap akhir: 3/4 ke kamera, memandang ke kiri (ke Sito)
const WALK_PHASE_0 = clientWalkPhase3(S3_LAST); // fase langkah di akhir S3, supaya kaki nyambung

// "Frame-setara" yang sudah ditempuh: 1 per frame saat berjalan, melambat linear sampai 0 setelah pendaratan.
export const clientTravel4 = (f: number) => {
  if (f <= LAND_FRAME) return f + 1; // f + 1 karena S4 f0 = satu langkah setelah S3 f89
  const s = Math.min(f - LAND_FRAME, CLIENT_STOP_FRAMES);
  return LAND_FRAME + 1 + s - (s * s) / (2 * CLIENT_STOP_FRAMES);
};
export const clientPos4 = (f: number) => {
  const n = clientTravel4(f);
  return {x: S3_END_X + V0X * n, z: S3_END_Z + V0Z * n};
};
// Kecepatan (sat/dtk) di frame f.
export const clientSpeed4 = (f: number) => {
  const rate = f <= LAND_FRAME ? 1 : Math.max(0, 1 - (f - LAND_FRAME) / CLIENT_STOP_FRAMES);
  return rate * CLIENT_V0 * 30;
};
export const clientWalkPhase4 = (f: number) => WALK_PHASE_0 + ((clientTravel4(f) * CLIENT_V0) * Math.PI) / STRIDE;

