import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useTheme} from "../../../siteworthy-kit/theme";
import {Building} from "../components/Building";
import {CameraRig} from "../components/CameraRig";
import {DustBurst} from "../components/DustBurst";
import {COLORS} from "../components/palette3d";
import {Birds, Cars, Clouds, Ground, SceneLights, Trees} from "../components/Props";
import {CAMERA_FOV, DOOR_HITS, DOOR_X, HOOK_CAM_FROM, HOOK_CAM_TO} from "../components/world";
import {SAFE} from "../layout";
import {sceneBg} from "../theme";

// S1 · 0-3 dtk · frame 0-90
// Gedung megah sudah berdiri di frame 0, kamera meluncur maju + shake, tiga pintu "tertutup" satu per satu dengan debu.
// VO: "Megah. Tapi semua pintunya lenyap."  SFX: 01-boom (f0), 02-doors (f15)
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  // Teks sudah penuh di frame 0 (cuplikan TikTok), lalu pop 1 -> 1.08 (gaya tegas).
  const pop = interpolate(frame, [6, 14], [1, 1.08], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.hook}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: HOOK_CAM_FROM.pos, near: 0.1, far: 300}}
        >
          <color attach="background" args={[COLORS.sky]} />
          <fog attach="fog" args={[COLORS.sky, 45, 140]} />
          <SceneLights />
          <CameraRig
            from={HOOK_CAM_FROM}
            to={HOOK_CAM_TO}
            duration={90}
            shakes={[
              {frame: 0, amp: 1.4, decay: 6}, // 01-boom
              ...DOOR_HITS.map((f) => ({frame: f, amp: 1.0, decay: 5})), // hantaman pintu
            ]}
          />
          <Ground />
          <Building doorHits={DOOR_HITS} />
          {DOOR_X.map((x, i) => (
            <DustBurst key={x} at={[x, 0.6, 1.2]} start={DOOR_HITS[i]} seed={`door-${i}`} />
          ))}
          <Trees />
          <Clouds />
          <Birds />
          <Cars />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Teks hook sebagai HTML di atas canvas (tajam). Ditaruh di langit, di atas puncak gedung. */}
      <AbsoluteFill style={{alignItems: "center", justifyContent: "flex-start", paddingTop: SAFE.top + 70}}>
        <div
          style={{
            transform: `scale(${pop})`,
            textAlign: "center",
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: theme.type.headline,
            lineHeight: 1.1,
            color: theme.colors.text,
          }}
        >
          Bisnis Anda ada.
          <br />
          Bisa <span style={{color: theme.colors.primary}}>diperiksa?</span>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
