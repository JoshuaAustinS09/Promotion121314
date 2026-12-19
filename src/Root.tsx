import React from "react";
import {Composition} from "remotion";
import {DelapanDetik} from "./videos/delapan-detik/composition";
import {FPS, HEIGHT, TOTAL_FRAMES, WIDTH} from "./videos/delapan-detik/scenes";

// Kalau Root.tsx lama sudah berisi video lain, cukup tambahkan blok <Composition id="DelapanDetik" ... /> di bawah.
export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="DelapanDetik"
      component={DelapanDetik}
      durationInFrames={TOTAL_FRAMES}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  </>
);
