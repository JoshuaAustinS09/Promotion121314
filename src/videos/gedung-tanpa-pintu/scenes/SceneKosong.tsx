import React from "react";
import {AbsoluteFill, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {Building} from "../components/Building";
import {CalonKlienS3} from "../components/CalonKlienS3";
import {CameraRig} from "../components/CameraRig";
import {CaptionBox} from "../components/CaptionBox";
import {InfoBoard3D} from "../components/InfoBoard3D";
import {COLORS} from "../components/palette3d";
import {Birds, Cars, Clouds, Ground, SceneLights, Trees} from "../components/Props";
import {QuestionMarksS3} from "../components/QuestionMarksS3";
import {CAMERA_FOV} from "../components/world";
import {DOORS_SEALED} from "../components/worldS2";
import {S3_CAM_DURATION, S3_CAM_EASE, S3_CAM_FROM, S3_CAM_TO} from "../components/worldS3";
import {scenes} from "../scenes";
import {sceneBg} from "../theme";

// S3 · 6-9 dtk · frame 180-270
// Tiga tanda tanya 3D keluar dari tiga slot kosong papan info dan melayang, Calon Klien membaca papan lalu berbalik pergi.
// VO: "Layanan? Harga? Kontak? Kosong."  SFX: 04-empty (f180 = lokal f0)

// Caption "Layanan? Harga? Kontak?" muncul di awal; tanda tanya menyusul satu per satu mengikuti VO.
const CAPTION_DELAY = 4;

export const SceneKosong: React.FC = () => {
  const {width, height} = useVideoConfig();
  // Dunia memakai frame lokal; offset = frame global awal scene supaya awan, pohon, burung, mobil terus bergerak dari S1-S2.
  const frameOffset = scenes.kosong.from;

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.kosong}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: S3_CAM_FROM.pos, near: 0.1, far: 300}}
        >
          <color attach="background" args={[COLORS.sky]} />
          <fog attach="fog" args={[COLORS.sky, 45, 140]} />
          <SceneLights />
          <CameraRig from={S3_CAM_FROM} to={S3_CAM_TO} duration={S3_CAM_DURATION} easing={S3_CAM_EASE} />
          <Ground />
          <Building doorHits={DOORS_SEALED} />
          <InfoBoard3D />
          <CalonKlienS3 />
          <QuestionMarksS3 />
          <Trees frameOffset={frameOffset} />
          <Clouds frameOffset={frameOffset} />
          <Birds frameOffset={frameOffset} />
          <Cars frameOffset={frameOffset} />
        </ThreeCanvas>
      </AbsoluteFill>

      <CaptionBox text="Layanan? Harga? Kontak?" delay={CAPTION_DELAY} />
    </AbsoluteFill>
  );
};
