import React from "react";
import {Audio, Sequence, staticFile} from "remotion";

export type AudioCue = {
  id: string;
  file: string; // path relatif ke folder public, mis. "sfx/01-toko-sepi.mp3"
  from: number; // frame GLOBAL tempat audio mulai
  volume?: number; // 0..1
  durationInFrames?: number; // kosong = putar sampai selesai
};

export type AudioEnabled = {vo: boolean; sfx: boolean; music: boolean};

type Props = {
  vo: AudioCue[];
  sfx: AudioCue[];
  music?: {file: string; volume?: number} | null;
  enabled: AudioEnabled;
};

// Satu tempat untuk semua suara. Taruh di luar scene (frame global).
export const AudioLayer: React.FC<Props> = ({vo, sfx, music, enabled}) => (
  <>
    {enabled.music && music ? <Audio src={staticFile(music.file)} volume={music.volume ?? 0.15} loop /> : null}
    {enabled.vo
      ? vo.map((c) => (
          <Sequence key={c.id} from={c.from} durationInFrames={c.durationInFrames} name={`VO ${c.id}`}>
            <Audio src={staticFile(c.file)} volume={c.volume ?? 1} />
          </Sequence>
        ))
      : null}
    {enabled.sfx
      ? sfx.map((c) => (
          <Sequence key={c.id} from={c.from} durationInFrames={c.durationInFrames} name={`SFX ${c.id}`}>
            <Audio src={staticFile(c.file)} volume={c.volume ?? 0.6} />
          </Sequence>
        ))
      : null}
  </>
);
