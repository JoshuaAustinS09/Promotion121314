import React from "react";
import {AbsoluteFill, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {BlueWave} from "../components/BlueWave";
import {Building} from "../components/Building";
import {CalonKlienS4} from "../components/CalonKlienS4";
import {CameraRig} from "../components/CameraRig";
import {CaptionBox} from "../components/CaptionBox";
import {DustBurst} from "../components/DustBurst";
import {GroundShockwave} from "../components/GroundShockwave";
import {InfoBoard3D} from "../components/InfoBoard3D";
import {COLORS} from "../components/palette3d";
import {Birds, Cars, Clouds, Ground, SceneLights, Trees} from "../components/Props";
import {SitoS4} from "../components/SitoS4";
import {CAMERA_FOV} from "../components/world";
import {DOORS_SEALED} from "../components/worldS2";
import {
  LAND_FRAME,
  S4_CAM_DURATION,
  S4_CAM_EASE,
  S4_CAM_FROM,
  S4_CAM_TO,
  S4_SHAKES,
  SIDEWALK_Y,
  SITO_X,
  SITO_Z,
} from "../components/worldS4";
import {scenes} from "../scenes";
import {sceneBg} from "../theme";

// S4 · 9-12,5 dtk · frame 270-375 (105 frame)
// Sito jatuh dari langit ke trotoar di depan pintu tengah, gelombang biru menyapu layar, Calon Klien menoleh.
// VO: "Ini Siteworthy. Kita buka jalannya."  SFX: 05-drop (f270 = lokal f0; puncak "buk" = LAND_FRAME di worldS4.ts)
//
// Lapisan: ThreeCanvas (dunia 3D) -> BlueWave (HTML 2D, gelombang menyapu) -> CaptionBox (teks HTML tajam).
// Caption "Siteworthy" muncul tepat saat Sito mendarat.
export const SceneSitoMuncul: React.FC = () => {
  const {width, height} = useVideoConfig();
  // Dunia memakai frame lokal; offset = frame global awal scene supaya awan, pohon, burung, mobil terus bergerak dari S1-S3.
  const frameOffset = scenes.sitoMuncul.from;

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.sitoMuncul, overflow: "hidden"}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: S4_CAM_FROM.pos, near: 0.1, far: 300}}
        >
          <color attach="background" args={[COLORS.sky]} />
          <fog attach="fog" args={[COLORS.sky, 45, 140]} />
          <SceneLights />
          <CameraRig
            from={S4_CAM_FROM}
            to={S4_CAM_TO}
            duration={S4_CAM_DURATION}
            easing={S4_CAM_EASE}
            shakes={S4_SHAKES}
          />
          <Ground />
          <Building doorHits={DOORS_SEALED} />
          <InfoBoard3D />
          <CalonKlienS4 />
          <SitoS4 />
          <GroundShockwave at={[SITO_X, SIDEWALK_Y + 0.02, SITO_Z]} start={LAND_FRAME} />
          <DustBurst at={[SITO_X, 0.12, SITO_Z + 0.9]} start={LAND_FRAME} seed="s4-landing" count={18} />
          <Trees frameOffset={frameOffset} />
          <Clouds frameOffset={frameOffset} />
          <Birds frameOffset={frameOffset} />
          <Cars frameOffset={frameOffset} />
        </ThreeCanvas>
      </AbsoluteFill>

      <BlueWave />
      <CaptionBox text="Siteworthy" delay={LAND_FRAME} />
    </AbsoluteFill>
  );
};
