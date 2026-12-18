import {Easing, interpolate} from "remotion";
import type {CamPose} from "./CameraRig";
import {deg} from "./world";
import {CLIENT_BACK_Z, CLIENT_END_ROT_Y, CLIENT_X, S2_CAM_TO, STRIDE} from "./worldS2";

// Semua angka S3 (6-9 dtk, frame global 180-270). Semua frame di sini LOKAL S3 (0-89).
// Pose awal S3 = pose akhir S2 (kamera `S2_CAM_TO`, Calon Klien di `CLIENT_BACK_Z`), jadi tidak ada loncatan.
// S4 mengimpor `S3_END_*` dari sini sebagai pose awalnya.

// ---- Kamera --------------------------------------------------------------------------------
// Merayap linear (tanpa berhenti) dari pose akhir S2 ke pose yang memuat papan info (kiri) dan jalur Calon Klien (tengah).
export const S3_CAM_FROM: CamPose = S2_CAM_TO;
export const S3_CAM_TO: CamPose = {pos: [1.0, 1.7, 13.5], pitch: deg(2), yaw: deg(6)};
export const S3_CAM_DURATION = 90;
export const S3_CAM_EASE = (t: number) => t;

// ---- Papan info ----------------------------------------------------------------------------
// Papan berdiri di trotoar (z 2.4-5.6), menghadap +z (ke jalan / kamera), di kiri pintu tengah.
export const BOARD_X = -3.0;
export const BOARD_Z = 4.2;
// Tinggi pusat tiga slot kosong (lokal papan, = tinggi dunia karena papan berdiri di tanah): Layanan, Harga, Kontak.
export const BOARD_SLOT_Y = [2.28, 1.82, 1.36] as const;

// ---- Calon Klien ---------------------------------------------------------------------------
export const READ_X = -1.0; // berdiri di kanan papan, menghadap -x (membaca)
export const READ_Z = 3.9;
export const WALK_IN_END = 28; // frame tiba di depan papan
export const LEAVE_START = 60; // frame mulai berjalan pergi
export const S3_END_X = 1.2;
export const S3_END_Z = 4.2;
export const S3_END_ROT_Y = Math.PI / 2; // menghadap +x (berjalan ke kanan layar)
export const S3_CLIENT_SPEED_REF = 2.2; // sat/dtk: kecepatan yang dianggap "langkah penuh"

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Posisi Calon Klien tiap frame: turun dari undakan ke depan papan, diam, lalu pergi ke +x dengan langkah malas.
export const clientPos3 = (f: number) => {
  const tIn = interpolate(f, [0, WALK_IN_END], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
  const u = interpolate(f, [LEAVE_START, 89], [0, 1], clamp);
  const tOut = 0.5 * u * u * (3 - 2 * u) + 0.5 * u; // mulai pelan, tidak berhenti di ujung (S4 melanjutkan)
  return {
    x: CLIENT_X + (READ_X - CLIENT_X) * tIn + (S3_END_X - READ_X) * tOut,
    z: CLIENT_BACK_Z + (READ_Z - CLIENT_BACK_Z) * tIn + (S3_END_Z - READ_Z) * tOut,
  };
};

// Arah hadap: berbalik dari dinding ke arah jalan, menghadap papan, lalu berbalik (lewat menghadap kamera) untuk pergi.
export const clientRotY3 = (f: number) =>
  interpolate(
    f,
    [0, 12, 26, 36, 50, 62],
    [CLIENT_END_ROT_Y, -0.46, -0.46, -Math.PI / 2, -Math.PI / 2, S3_END_ROT_Y],
    {...clamp, easing: Easing.inOut(Easing.cubic)}
  );

// Panjang lintasan sampai frame f (dipakai untuk fase langkah supaya kaki tidak "meluncur").
export const clientPathLen3 = (f: number) => {
  let len = 0;
  let prev = clientPos3(0);
  for (let i = 1; i <= Math.floor(f); i++) {
    const p = clientPos3(i);
    len += Math.hypot(p.x - prev.x, p.z - prev.z);
    prev = p;
  }
  return len;
};

export const clientWalkPhase3 = (f: number) => (clientPathLen3(f) * Math.PI) / STRIDE;
