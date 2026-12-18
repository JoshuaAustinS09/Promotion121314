import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {BRAND, CLIP_START} from "../assets";
import {CaptionBox} from "../components/CaptionBox";
import {DemoLabel} from "../components/DemoLabel";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {VideoFrame} from "../components/VideoFrame";
import {scenes} from "../scenes";
import {sceneBg} from "../theme";

// S6 · 18-21 dtk · frame 540-630 (90 frame)
// TODO 3D: ponsel 3D keluar dari laptop, berputar, memutar rekaman HP.
// Placeholder: laptop (rekaman desktop) tetap jalan, ponsel (rekaman mobile) naik dari bawah.
// VO: "Di HP pun tetap rapi."  SFX: 08-phone (f540 = lokal f0)
export const SceneMobile: React.FC = () => {
  const frame = useCurrentFrame();
  const phone = interpolate(frame, [6, 26], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: sceneBg.mobile,
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        gap: 100,
        paddingBottom: 140,
      }}
    >
      {/* Rekaman desktop lanjut dari scene 5 (tidak mengulang dari awal) */}
      <VideoFrame
        src={BRAND.demoDesktop}
        trimBefore={CLIP_START.desktop + scenes.websiteDemo.duration}
        width={896}
        height={504}
        radius={24}
      />
      <div style={{transform: `translateY(${(1 - phone) * 80}px)`, opacity: phone}}>
        <VideoFrame src={BRAND.demoMobile} trimBefore={CLIP_START.mobile} width={280} height={600} radius={52} bezel={10} />
      </div>
      <CaptionBox text="Rapi di HP." delay={6} />
      <DemoLabel />
      <PlaceholderTag label="S6 · 3D: ponsel keluar dari laptop" />
    </AbsoluteFill>
  );
};
