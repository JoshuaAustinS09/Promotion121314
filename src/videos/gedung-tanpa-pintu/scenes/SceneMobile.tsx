import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {BRAND, CLIP_START} from "../assets";
import {Building} from "../components/Building";
import {CameraRig} from "../components/CameraRig";
import {CaptionBox} from "../components/CaptionBox";
import {DemoLabel} from "../components/DemoLabel";
import {InfoBoard3D} from "../components/InfoBoard3D";
import {Person3D} from "../components/Person3D";
import {Phone3D, PhoneVideoOverlay} from "../components/Phone3D";
import {Birds, Cars, Clouds, Ground, SceneLights, Trees} from "../components/Props";
import {Screen3D, ScreenVideoOverlay} from "../components/Screen3D";
import {SitoMesh} from "../components/SitoMesh";
import {CAMERA_FOV} from "../components/world";
import {DOORS_SEALED} from "../components/worldS2";
import {SIDEWALK_Y, SITO_HALF} from "../components/worldS4";
import {LAPTOP_POS} from "../components/worldS5";
import {S6_CAM_DURATION, S6_CAM_EASE, S6_CAM_FROM, S6_CAM_TO, projectToScreen6} from "../components/worldS6";
import {scenes} from "../scenes";
import {sceneBg} from "../theme";

// S6 · 18-21 dtk · frame 540-630 (90 frame)
// Ponsel 3D keluar dari laptop sambil berputar dan memutar rekaman mobile, sementara laptop terus berjalan di kiri.
// VO: "Di HP pun tetap rapi."  SFX: 08-phone (f540 = lokal f0)
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

export const SceneMobile: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const frameOffset = scenes.mobile.from;

  // Laptop geser halus ke kiri-tengah agar memberi ruang untuk ponsel 3D di kanan tanpa menabrak papan info
  const slide = interpolate(frame, [0, 26], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const laptopX = interpolate(slide, [0, 1], [LAPTOP_POS.x, -0.45]);
  const laptopScale = interpolate(slide, [0, 1], [1, 0.82]);

  // Transisi halus ke latar navy S7 di 14 frame terakhir (f76-90)
  const toNavy = interpolate(frame, [76, 90], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

  // Sito di sisi kiri tetap memantul ceria
  const sitoHop = Math.abs(Math.sin(frame / 10)) * 0.14;
  const p = (frame + 20) % 68;
  const blink = p < 5 ? interpolate(p, [0, 1.5, 3, 5], [1, 0.12, 0.12, 1], clamp) : 1;

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.mobile, overflow: "hidden"}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: S6_CAM_FROM.pos, near: 0.1, far: 300}}
        >
          <color attach="background" args={[sceneBg.mobile]} />
          <fog attach="fog" args={[sceneBg.mobile, 45, 140]} />
          <SceneLights />
          <CameraRig from={S6_CAM_FROM} to={S6_CAM_TO} duration={S6_CAM_DURATION} easing={S6_CAM_EASE} />
          <Ground />
          <Building doorHits={DOORS_SEALED} split={1} windowsLit={1} />
          <InfoBoard3D x={-4.1} />
          <Screen3D settled x={laptopX} scaleMul={laptopScale} />
          <Phone3D />
          <group position={[0, 0, -0.5]}>
            <SitoMesh
              pose={{
                x: -3.25,
                y: SIDEWALK_Y + sitoHop + SITO_HALF * 0.78,
                scale: 0.78,
                rotY: 0.55 + 0.06 * Math.sin(frame / 14),
                rotZ: 0.04 * Math.sin(frame / 12),
                blink,
                lookX: 0.06,
                lookY: 0.02,
              }}
            />
          </group>
          <Person3D
            pose={{
              x: 3.15,
              z: 2.7,
              y: 0,
              rotY: -Math.PI + 0.4,
              headTilt: 0.06 * Math.sin(frame / 14),
            }}
          />
          <Trees frameOffset={frameOffset} />
          <Clouds frameOffset={frameOffset} />
          <Birds frameOffset={frameOffset} />
          <Cars frameOffset={frameOffset} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Video demo desktop (lanjut dari S5) dan demo mobile di layar ponsel 3D */}
      <ScreenVideoOverlay
        src={BRAND.demoDesktop}
        trimBefore={CLIP_START.desktop + scenes.websiteDemo.duration}
        settled
        x={laptopX}
        scaleMul={laptopScale}
        project={projectToScreen6}
      />
      <PhoneVideoOverlay src={BRAND.demoMobile} trimBefore={CLIP_START.mobile} />

      <CaptionBox text="Rapi di HP." delay={6} />
      <DemoLabel />

      {/* Tirai navy transisi halus menuju S7 (#101F38) */}
      {toNavy > 0.01 ? (
        <AbsoluteFill style={{backgroundColor: sceneBg.harga, opacity: toNavy, pointerEvents: "none"}} />
      ) : null}
    </AbsoluteFill>
  );
};
