import React from "react";
import {OffthreadVideo, staticFile} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";

type Props = {
  src: string; // path di public/, mis. "brand/demo-desktop.mp4"
  trimBefore: number; // frame di klip sumber tempat putar dimulai
  width: number;
  height: number;
  radius?: number;
  bezel?: number; // tebal bingkai gelap (untuk ponsel)
};

// Pengganti sementara untuk Screen3D: rekaman demo di dalam bingkai 2D.
// Nanti diganti tekstur layar di laptop/ponsel 3D.
export const VideoFrame: React.FC<Props> = ({src, trimBefore, width, height, radius = 24, bezel}) => {
  const theme = useTheme();
  return (
    <div
      style={{
        width,
        height,
        boxSizing: "border-box",
        borderRadius: radius,
        overflow: "hidden",
        background: theme.colors.secondary,
        border: bezel ? `${bezel}px solid ${theme.colors.secondary}` : undefined,
        boxShadow: `0 24px 60px ${theme.colors.secondary}33`,
      }}
    >
      <OffthreadVideo
        src={staticFile(src)}
        trimBefore={trimBefore}
        muted
        style={{width: "100%", height: "100%", objectFit: "cover"}}
      />
    </div>
  );
};
