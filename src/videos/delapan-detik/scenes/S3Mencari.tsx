import React from "react";
import {AbsoluteFill, Easing, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby, LOBBY} from "../3d/Lobby";
import {Phone} from "../3d/Phone";
import {SkyBackdrop} from "../components/SkyBackdrop";

// S3 Mencari, frame 165-240 (5.5-8.0 dtk). Gaya: halus, kamera turun dari atas ke depan lobi kaca (easing out-cubic).
// Layer: langit 2D -> ThreeCanvas (kota + lobi + ponsel 3D) -> panel teks 2D.
// Teks (persis konsep): "Calon klien mencari perusahaannya."
// Kota = CityScene yang sama (tidak diubah), hanya kamera yang beda.

const D = scenes.s3.duration; // 75
const FOV = 40;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const camPose = (f: number): CameraPose => {
  const e = Easing.out(Easing.cubic)(clamp01(f / 58)); // turun cepat, melambat di ujung
  const drift = f / (D - 1); // setelah mendarat, dolly pelan tetap jalan (kamera tidak pernah diam)
  return {
    position: [-0.9 + 0.6 * e + Math.sin(f / 17) * 0.04, 14.5 - 12.8 * e + Math.sin(f / 11) * 0.02, 2 - 12 * e - drift * 0.6],
    target: [-7 + Math.sin(f / 23) * 0.05, 3.0 - 1.2 * e, LOBBY.z],
    roll: Math.sin(f / 26) * 0.004,
    fov: FOV,
  };
};

export const S3Mencari: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..74
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  const pose = camPose(frame);
  const worldFrame = scenes.s3.from + frame;

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          flat
          camera={{fov: FOV, near: 0.1, far: 400, position: [-0.9, 14.5, 2]}}
        >
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          <Phone pose={pose} frame={frame} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* headline: panel kaca putih 85%, tengah-bawah, per kata dengan spring ringan */}
      <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center", paddingBottom: SAFE.bottom}}>
        <div
          style={{
            padding: "30px 56px 36px",
            borderRadius: 40,
            background: `${theme.colors.surface}D9`,
            boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 24px 60px ${theme.colors.secondary}26`,
          }}
        >
          <WordsIn text="Calon klien mencari perusahaannya." delay={3} stagger={4} fontSize={110} maxWidth={1300} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
