import React from "react";
import {AbsoluteFill, Easing, interpolate, interpolateColors, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {BRAND, CLIP_START} from "../assets";
import {Building} from "../components/Building";
import {CalonKlienS5} from "../components/CalonKlienS5";
import {CameraRig} from "../components/CameraRig";
import {CaptionBox} from "../components/CaptionBox";
import {DemoLabel} from "../components/DemoLabel";
import {DustBurst} from "../components/DustBurst";
import {InfoBoard3D} from "../components/InfoBoard3D";
import {COLORS} from "../components/palette3d";
import {Birds, Cars, Clouds, Ground, SceneLights, Trees} from "../components/Props";
import {Screen3D, ScreenVideoOverlay} from "../components/Screen3D";
import {SitoS5} from "../components/SitoS5";
import {CAMERA_FOV} from "../components/world";
import {DOORS_SEALED} from "../components/worldS2";
import {
  S5_CAM_DURATION,
  S5_CAM_EASE,
  S5_CAM_FROM,
  S5_CAM_TO,
  S5_SHAKES,
  SPLIT_FROM,
  SPLIT_TO,
} from "../components/worldS5";
import {scenes} from "../scenes";
import {sceneBg} from "../theme";

// S5 · 12,5-18 dtk · frame 375-540 (165 frame)
// Tembok terbelah, interior & jendela menyala, laptop 3D raksasa memutar demo desktop, Calon Klien masuk.
// VO: "Program, jadwal, pendaftaran. Semuanya jelas."  SFX: 06-split (lokal f0), 07-city (global f420 = lokal f45)
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const SceneWebsiteDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const frameOffset = scenes.websiteDemo.from;

  const split = interpolate(frame, [SPLIT_FROM, SPLIT_TO], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  const windowsLit = interpolate(frame, [16, 75], [0, 1], clamp);
  const skyColor = interpolateColors(frame, [0, 32], [COLORS.sky, sceneBg.websiteDemo]);

  return (
    <AbsoluteFill style={{backgroundColor: skyColor, overflow: "hidden"}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: S5_CAM_FROM.pos, near: 0.1, far: 300}}
        >
          <color attach="background" args={[skyColor]} />
          <fog attach="fog" args={[skyColor, 45, 140]} />
          <SceneLights />
          <CameraRig
            from={S5_CAM_FROM}
            to={S5_CAM_TO}
            duration={S5_CAM_DURATION}
            easing={S5_CAM_EASE}
            shakes={S5_SHAKES}
          />
          <Ground />
          <Building doorHits={DOORS_SEALED} split={split} windowsLit={windowsLit} />
          <InfoBoard3D />
          <Screen3D />
          <SitoS5 />
          <CalonKlienS5 />
          <DustBurst at={[-0.8, 0.3, 0.4]} start={2} seed="s5-split-l" count={14} />
          <DustBurst at={[0.8, 0.3, 0.4]} start={2} seed="s5-split-r" count={14} />
          <Trees frameOffset={frameOffset} />
          <Clouds frameOffset={frameOffset} />
          <Birds frameOffset={frameOffset} />
          <Cars frameOffset={frameOffset} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Video demo desktop menempel presisi di layar laptop 3D */}
      <ScreenVideoOverlay src={BRAND.demoDesktop} trimBefore={CLIP_START.desktop} />

      <CaptionBox text="Program. Jadwal. Pendaftaran." delay={18} />
      <DemoLabel />
    </AbsoluteFill>
  );
};
