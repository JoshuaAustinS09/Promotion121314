import {Easing, interpolate} from "remotion";
import type {CamPose} from "./CameraRig";
import {deg, HOOK_CAM_TO} from "./world";

// Semua angka S2 (3-6 dtk, frame global 90-180). Semua frame di sini LOKAL S2 (0-89).
// S3 akan mengimpor pose akhir kamera dan posisi akhir Calon Klien dari file ini, jadi dua scene itu nyambung.

// ---- Kamera --------------------------------------------------------------------------------
// Mulai tepat di pose akhir S1 (tidak ada loncatan), lalu "menunduk" cepat menemukan Calon Klien di trotoar,
// dan terus merayap pelan sampai akhir scene (konsep: kamera tidak pernah diam).
export const S2_CAM_FROM: CamPose = HOOK_CAM_TO;
export const S2_CAM_TO: CamPose = {pos: [2.5, 1.7, 14], pitch: deg(2), yaw: deg(10)};
export const S2_CAM_DURATION = 90;
// 85% perjalanan ditempuh cepat di sepertiga awal (easing out cubic), 15% sisanya merayap linear.
export const S2_CAM_EASE = (t: number) => {
  const fast = Math.min(t * 3, 1);
  return 0.85 * (1 - Math.pow(1 - fast, 3)) + 0.15 * t;
};

// Pintu sudah tertutup sejak S1. Building menganimasikan penutupan dari frame `hit` ke `hit + 6`,
// jadi `hit` harus NEGATIF supaya di frame 0 S2 pintu sudah rata (bukan menutup ulang).
export const DOORS_SEALED = [-20, -20, -20] as const;

// ---- Calon Klien ---------------------------------------------------------------------------
export const CLIENT_X = 0; // tepat di depan pintu tengah (antara dua pilar di x = -1.3 dan 1.3)
export const CLIENT_START_Z = 5.4; // tepi trotoar
export const CLIENT_WALL_Z = 0.36; // pusat badan saat menempel di pintu (muka pintu di z ≈ 0.11)
export const CLIENT_BACK_Z = 1.9; // posisi setelah mundur (dipakai S3 sebagai posisi awal)
export const CLIENT_BONK = 45; // frame lokal benturan = 03-bonk (global 135)
export const CLIENT_HIT_STOP = 3; // frame "tertahan" di tembok sebelum terpental
export const CLIENT_RECOIL_END = 78; // frame lokal Calon Klien berhenti mundur
export const CLIENT_END_ROT_Y = Math.PI - 0.9; // arah hadap akhir (3/4 ke kamera)
export const STRIDE = 1.2; // panjang satu langkah (satuan dunia)

// z(f): jalan lurus kecepatan tetap ke pintu, tertahan sebentar, lalu terpental mundur dan melambat.
export const clientZ = (f: number) => {
  if (f <= CLIENT_BONK) {
    return interpolate(f, [0, CLIENT_BONK], [CLIENT_START_Z, CLIENT_WALL_Z], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
  }
  return interpolate(f, [CLIENT_BONK + CLIENT_HIT_STOP, CLIENT_RECOIL_END], [CLIENT_WALL_Z, CLIENT_BACK_Z], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
};

// Tinggi tanah di z tertentu: trotoar 0, undakan bawah 0.15 (z < 3), undakan atas 0.3 (z < 2.4). Dibuat landai supaya kaki tidak "loncat".
export const groundY = (z: number) =>
  interpolate(z, [2.2, 2.4, 2.8, 3.0], [0.3, 0.15, 0.15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
