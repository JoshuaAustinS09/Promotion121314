import React from "react";
import {AbsoluteFill, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {Building} from "../components/Building";
import {CalonKlienS2} from "../components/CalonKlienS2";
import {CameraRig} from "../components/CameraRig";
import {CaptionBox} from "../components/CaptionBox";
import {COLORS} from "../components/palette3d";
import {Birds, Cars, Clouds, Ground, SceneLights, Trees} from "../components/Props";
import {CAMERA_FOV} from "../components/world";
import {CLIENT_BONK, DOORS_SEALED, S2_CAM_DURATION, S2_CAM_EASE, S2_CAM_FROM, S2_CAM_TO} from "../components/worldS2";
import {scenes} from "../scenes";
import {sceneBg} from "../theme";

// S2 · 3-6 dtk · frame 90-180
// Calon Klien berjalan ke gedung, menabrak tembok (pintu), terpental mundur dan bingung.
// VO: "Calon klien datang. Tidak bisa masuk."  SFX: 03-bonk (global f135 = lokal f45)

// Caption muncul saat VO sampai ke "Tidak bisa masuk" (±1,2 dtk setelah "Calon klien datang."), pas sebelum benturan.
const CAPTION_DELAY = 38;

export const SceneTidakBisaMasuk: React.FC = () => {
  const {width, height} = useVideoConfig();
  // Props dunia memakai frame lokal; offset = frame global awal scene supaya awan, pohon, burung, dan mobil
  // melanjutkan gerak S1 tanpa meloncat kembali ke posisi frame 0.
  const frameOffset = scenes.tidakBisaMasuk.from;

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.tidakBisaMasuk}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: S2_CAM_FROM.pos, near: 0.1, far: 300}}
        >
          <color attach="background" args={[COLORS.sky]} />
          <fog attach="fog" args={[COLORS.sky, 45, 140]} />
          <SceneLights />
          <CameraRig
            from={S2_CAM_FROM}
            to={S2_CAM_TO}
            duration={S2_CAM_DURATION}
            easing={S2_CAM_EASE}
            shakes={[{frame: CLIENT_BONK, amp: 0.5, decay: 5}]} // 03-bonk: pelan dan ringan
          />
          <Ground />
          <Building doorHits={DOORS_SEALED} />
          <CalonKlienS2 />
          <Trees frameOffset={frameOffset} />
          <Clouds frameOffset={frameOffset} />
          <Birds frameOffset={frameOffset} />
          <Cars frameOffset={frameOffset} />
        </ThreeCanvas>
      </AbsoluteFill>

      <CaptionBox text="Tidak bisa masuk." delay={CAPTION_DELAY} />
    </AbsoluteFill>
  );
};
