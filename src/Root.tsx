import React from "react";
import {Composition} from "remotion";
import {GedungTanpaPintu} from "./videos/gedung-tanpa-pintu/composition";
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from "./videos/gedung-tanpa-pintu/scenes";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="GedungTanpaPintu"
        component={GedungTanpaPintu}
        durationInFrames={TOTAL_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};
