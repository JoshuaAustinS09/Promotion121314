import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame} from "remotion";
import {palette} from "../theme";

// Transisi 3D -> 2D. Pasang di Video.tsx: <Sequence from={495} durationInFrames={30}>
export const FlashPeach: React.FC = () => {
  const frame = useCurrentFrame();
  const opacity = interpolate(frame, [0, 15, 30], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return <AbsoluteFill style={{backgroundColor: palette.peach, opacity}} />;
};
