import type { AudioCue, AudioEnabled } from "../../siteworthy-kit/AudioLayer";
import { FPS, scenes, sec } from "./scenes";
import type { SceneKey } from "./scenes";

// VO & SFX dibuat Josh sendiri, taruh di folder public/ dengan nama persis seperti di bawah.
// Set false untuk preview tanpa suara (mis. file belum siap).
export const audioEnabled: AudioEnabled = { vo: true, sfx: true, music: false };

// ---- VO: satu file per scene, mulai di frame awal scene.
// durationInFrames = lama scene, jadi VO yang kepanjangan TERPOTONG di batas scene (langsung ketahuan saat preview).
const voOrder: SceneKey[] = ["s1", "s2", "s3", "s4", "s5", "p1", "p2", "p3", "cta"];
const pad = (n: number) => String(n).padStart(2, "0");

export const voCues: AudioCue[] = voOrder.map((key, i) => ({
  id: `scene-${pad(i + 1)}`,
  file: `vo/scene-${pad(i + 1)}.wav`,
  from: scenes[key].from,
  durationInFrames: scenes[key].duration,
  volume: 1,
}));

// ---- SFX: 14 baris di bagian 8 konsep (nama file dari konsep). Volume di bawah VO.
const ticks: AudioCue[] = Array.from({ length: 8 }, (_, i) => ({
  id: `06-tick-${i + 1}`,
  file: "sfx/06-tick.mp3",
  from: sec(8) + i * FPS, // f240, 270, ... 450 (tick ke-8 di f450)
  volume: 0.6,
}));

export const sfxCues: AudioCue[] = [
  { id: "01-kontrak-whoosh", file: "sfx/01-kontrak-whoosh.mp3", from: 0, volume: 0.6 },
  { id: "02-angka-retak", file: "sfx/02-angka-retak.mp3", from: 0, volume: 0.6 },
  // Ambience dasar: volume paling pelan, menemani seluruh video (30 dtk).
  { id: "03-kota-pagi", file: "sfx/03-kota-pagi.mp3", from: 0, durationInFrames: 900, volume: 0.15 },
  { id: "04-ruang-rapat", file: "sfx/04-ruang-rapat.mp3", from: 75, volume: 0.6 },
  { id: "05-ketik-ponsel", file: "sfx/05-ketik-ponsel.mp3", from: 165, volume: 0.6 },
  ...ticks,
  { id: "07-kosong", file: "sfx/07-kosong.mp3", from: 255, volume: 0.6 },
  { id: "08-centang-1", file: "sfx/08-centang.mp3", from: 390, volume: 0.6 },
  { id: "08-centang-2", file: "sfx/08-centang.mp3", from: 405, volume: 0.6 },
  { id: "08-centang-3", file: "sfx/08-centang.mp3", from: 420, volume: 0.6 },
  { id: "09-kontrak-mendarat", file: "sfx/09-kontrak-mendarat.mp3", from: 480, volume: 0.6 },
  { id: "10-sito-muncul", file: "sfx/10-sito-muncul.mp3", from: 480, volume: 0.6 },
  { id: "11-kartu-harga", file: "sfx/11-kartu-harga.mp3", from: 585, volume: 0.6 },
  { id: "12-chip-pop-1", file: "sfx/12-chip-pop.mp3", from: 690, volume: 0.6 },
  { id: "12-chip-pop-2", file: "sfx/12-chip-pop.mp3", from: 720, volume: 0.6 },
  { id: "13-cta-muncul", file: "sfx/13-cta-muncul.mp3", from: 780, volume: 0.6 },
  { id: "14-tombol-klik", file: "sfx/14-tombol-klik.mp3", from: 840, volume: 0.6 },
];

// Musik diabaikan dulu. Nanti: isi {file: "music/lagu.mp3", volume: 0.15} dan set audioEnabled.music = true.
export const music: { file: string; volume?: number } | null = null;
