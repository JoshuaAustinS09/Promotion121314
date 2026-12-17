import React from "react";
import {Composition} from "remotion";
import {BukaTutupVideo} from "./videos/buka-sekaligus-tutup/Composition";
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from "./videos/buka-sekaligus-tutup/scenes";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="BukaTutup"
      component={BukaTutupVideo}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
