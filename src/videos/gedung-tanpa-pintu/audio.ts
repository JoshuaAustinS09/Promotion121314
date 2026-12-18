import type { AudioCue, AudioEnabled } from "../../siteworthy-kit/AudioLayer";

// VO & SFX dibuat Josh sendiri, taruh di folder public/ dengan nama persis seperti di bawah.
// Set false untuk preview tanpa suara (mis. file belum siap).
export const audioEnabled: AudioEnabled = { vo: true, sfx: true, music: false };

// VO: satu file per scene (s1..s8), mulai di frame awal scene.
export const voCues: AudioCue[] = [
  { id: "s1", file: "vo/s1.wav", from: 0 },
  { id: "s2", file: "vo/s2.wav", from: 90 },
  { id: "s3", file: "vo/s3.wav", from: 180 },
  { id: "s4", file: "vo/s4.wav", from: 270 },
  { id: "s5", file: "vo/s5.wav", from: 375 },
  { id: "s6", file: "vo/s6.wav", from: 540 },
  { id: "s7", file: "vo/s7.wav", from: 630 },
  { id: "s8", file: "vo/s8.wav", from: 810 },
];

// SFX: frame dan nama file dari tabel SFX di konsep. Volume default 0.6 (di bawah VO).
export const sfxCues: AudioCue[] = [
  { id: "01-boom", file: "sfx/01-boom.mp3", from: 0 },
  { id: "02-doors", file: "sfx/02-doors.mp3", from: 15 },
  { id: "03-bonk", file: "sfx/03-bonk.mp3", from: 135 },
  { id: "04-empty", file: "sfx/04-empty.mp3", from: 180 },
  { id: "05-drop", file: "sfx/05-drop.mp3", from: 270 },
  { id: "06-split", file: "sfx/06-split.mp3", from: 375 },
  { id: "07-city", file: "sfx/07-city.mp3", from: 420 },
  { id: "08-phone", file: "sfx/08-phone.mp3", from: 540 },
  { id: "09-price", file: "sfx/09-price.mp3", from: 630 },
  { id: "10-click", file: "sfx/10-click.mp3", from: 825 },
];

// Musik diabaikan dulu. Nanti: isi {file: "music/lagu.mp3", volume: 0.15} dan set audioEnabled.music = true.
export const music: { file: string; volume?: number } | null = null;
