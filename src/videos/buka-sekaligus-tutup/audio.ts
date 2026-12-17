import type { AudioCue, AudioEnabled } from "../../siteworthy-kit/AudioLayer";
import { scenes } from "./scenes";

// false dulu supaya preview jalan tanpa file audio. Ubah ke true kalau file sudah ada di public/.
export const audioEnabled: AudioEnabled = { vo: false, sfx: true, music: false };

export const voCues: AudioCue[] = Object.values(scenes).map((s, i) => ({
  id: `vo-0${i + 1}`,
  file: `vo/vo-0${i + 1}.wav`,
  from: s.from,
}));

const sfx = (id: string, from: number): AudioCue => ({ id, file: `sfx/${id}.mp3`, from, volume: 0.6 });

export const sfxCues: AudioCue[] = [
  sfx("01-impact", 0),
  sfx("02-rumble", 10),
  sfx("03-titan", 90),
  sfx("04-whip", 180),
  sfx("05-suck", 330),
  sfx("06-riser", 420),
  sfx("07-crash", 495),
  sfx("08-shrink", 540),
  sfx("09-snap", 690),
  sfx("10-reveal", 750),
  sfx("11-cta", 795),
];

// Slot musik sudah disiapkan, belum aktif (audioEnabled.music = false)
export const music: { file: string; volume?: number } | null = { file: "musik.mp3", volume: 0.12 };
