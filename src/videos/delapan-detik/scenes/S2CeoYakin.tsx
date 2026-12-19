import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {scenes} from "../scenes";
import {CityCamera, CityScene, cameraBasis} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {MeetingRoom, ROOM} from "../3d/MeetingRoom";
import {CeoSprite} from "../2d/CeoSprite";
import {Chip} from "../2d/Chip";
import {SkyBackdrop} from "../components/SkyBackdrop";

// S2 CEO yakin, frame 75-165 (2.5-5.5 dtk). Gaya: halus, tapi kamera tidak pernah diam (dolly pelan + getar tangan mikro).
// Layer: langit 2D -> ThreeCanvas (ruang rapat + kota di luar jendela) -> CEO 2D (2 layer) -> chip -> panel teks.
// Teks (persis konsep): "CEO ini yakin menang." + chip "Proposal terlengkap".

const D = scenes.s2.duration; // 90
const FOV = 40;
const CITY_DROP = -26; // kota digeser turun: seolah ruang rapat ada di lantai tinggi

const camPose = (f: number): CameraPose => {
  const t = Math.min(1, Math.max(0, f / (D - 1)));
  const dolly = Easing.inOut(Easing.quad)(t);
  return {
    position: [0.15 + Math.sin(f / 19) * 0.03, 1.5 + Math.sin(f / 13) * 0.015, 4.6 - 0.55 * dolly],
    target: [0.35, 1.05, -2.0],
    roll: Math.sin(f / 26) * 0.004,
    fov: FOV,
  };
};

// Proyeksi titik dunia -> piksel layar dengan kamera yang SAMA dengan kamera 3D.
const project = (pose: CameraPose, p: [number, number, number], w: number, h: number) => {
  const {fwd, right, up} = cameraBasis(pose);
  const v = [p[0] - pose.position[0], p[1] - pose.position[1], p[2] - pose.position[2]];
  const dot = (a: number[], b: number[]) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const d = dot(v, fwd);
  const f = 1 / Math.tan((FOV * Math.PI) / 360);
  return {
    x: w / 2 + ((dot(v, right) / d) * f * (h / w) * w) / 2,
    y: h / 2 - ((dot(v, up) / d) * f * h) / 2,
    pxPerUnit: (h / 2) * (f / d),
  };
};

export const S2CeoYakin: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..89
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  const pose = camPose(frame);
  const worldFrame = scenes.s2.from + frame;

  // Titik penting CEO di layar (dari kamera 3D yang sama)
  const [cx, , cz] = ROOM.ceoChair;
  const hipP = project(pose, [cx, 0.8, cz], width, height);
  const clipP = project(pose, [cx, ROOM.tableTop, ROOM.tableZ0], width, height);
  const handLP = project(pose, [cx - 0.4, ROOM.tableTop, -0.35], width, height);
  const handRP = project(pose, [cx + 0.4, ROOM.tableTop, -0.35], width, height);

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          flat
          camera={{fov: FOV, near: 0.1, far: 400, position: [0.15, 1.5, 4.6]}}
        >
          <CityCamera pose={pose} />
          <group position={[0, CITY_DROP, 0]}>
            <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          </group>
          <MeetingRoom frame={frame} />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* CEO 2D faux-3D: badan di atas tepi meja, lengan di atas permukaan meja */}
      <CeoSprite
        frame={frame}
        hip={{x: hipP.x, y: hipP.y}}
        pxPerUnit={hipP.pxPerUnit}
        clipY={clipP.y}
        handL={{x: handLP.x, y: handLP.y}}
        handR={{x: handRP.x, y: handRP.y}}
      />

      {/* chip kecil di kiri atas CEO (ikut bergerak bersama kamera) */}
      <div
        style={{
          position: "absolute",
          right: width - (hipP.x - 140),
          top: hipP.y - 400,
        }}
      >
        <Chip label="Proposal terlengkap" delay={30} fontSize={60} rotate={-3} />
      </div>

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
          <WordsIn text="CEO ini yakin menang." delay={3} stagger={4} fontSize={120} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
