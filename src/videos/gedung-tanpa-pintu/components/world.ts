import type {CamPose} from "./CameraRig";

export const deg = (d: number) => (d * Math.PI) / 180;

// Posisi X tiga pintu di fasad (tengah blok gedung) dan tinggi pusat pintu.
export const DOOR_X = [-2.6, 0, 2.6] as const;

// Frame LOKAL S1 saat tiap pintu "tertutup" (hentakan + debu). Dicocokkan dengan 02-doors.mp3 (mulai f15, 3 hantaman).
// Setelah kamu dengar SFX-nya, geser angka ini supaya pas dengan bunyi "buk".
export const DOOR_HITS = [16, 28, 40] as const;

// Gerak kamera S1: meluncur maju sambil mendongak sedikit.
// Dihitung supaya puncak gedung selalu di sekitar 49% tinggi layar dan teks hook (di atas) tidak menimpa gedung navy.
export const HOOK_CAM_FROM: CamPose = {pos: [0, 1.6, 23], pitch: deg(14)};
export const HOOK_CAM_TO: CamPose = {pos: [0, 1.7, 18.5], pitch: deg(17)};
export const CAMERA_FOV = 45;
