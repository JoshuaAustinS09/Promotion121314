import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {palette} from "../theme";
import {FLASH} from "../scenes";

// Ditaruh di LUAR Sequence karena melintasi batas S5 -> S6
export const FlashTransition: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [FLASH.start, FLASH.peak, FLASH.end], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{backgroundColor: palette.peach, opacity, pointerEvents: "none"}} />;
};
