import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {BRAND, CLIP_START} from "../assets";
import {CaptionBox} from "../components/CaptionBox";
import {DemoLabel} from "../components/DemoLabel";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {VideoFrame} from "../components/VideoFrame";
import {sceneBg} from "../theme";

// S5 · 12,5-18 dtk · frame 375-540 (165 frame)
// TODO 3D: tembok terbelah, interior menyala, laptop 3D raksasa memutar rekaman demo, Calon Klien masuk.
// Placeholder: rekaman demo desktop di bingkai 2D (pengganti Screen3D).
// VO: "Program, jadwal, pendaftaran. Semuanya jelas."  SFX: 06-split (lokal f0), 07-city (global f420 = lokal f45)
export const SceneWebsiteDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const enter = interpolate(frame, [0, 18], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{backgroundColor: sceneBg.websiteDemo, justifyContent: "center", alignItems: "center", paddingBottom: 140}}
    >
      <div style={{transform: `scale(${0.9 + 0.1 * enter})`, opacity: enter}}>
        <VideoFrame src={BRAND.demoDesktop} trimBefore={CLIP_START.desktop} width={1024} height={576} radius={28} />
      </div>
      <CaptionBox text="Program. Jadwal. Pendaftaran." delay={6} />
      <DemoLabel />
      <PlaceholderTag label="S5 · 3D: tembok terbelah + laptop raksasa" />
    </AbsoluteFill>
  );
};
