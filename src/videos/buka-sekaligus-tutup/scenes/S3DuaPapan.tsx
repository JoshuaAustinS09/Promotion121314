import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {WarungPlanet} from "../components/WarungPlanet";
import {SpaceEnvironment} from "../components/SpaceEnvironment";
import {SignBoard} from "../components/SignBoard";
import {VoSubtitle} from "../components/VoSubtitle";
import {palette} from "../theme";

const X = 4.2; // jarak tiap warung dari tengah

// Peta gerak kamera (frame lokal)
const WHIP_START = 55;
const WHIP_END = 66;

const move = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

export const S3DuaPapan: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Lebar -> zoom BUKA -> whip -> TUTUP -> mundur, dua papan terlihat
  const focusX = move(frame, [0, WHIP_START, WHIP_END, 90, 108], [-X, -X, X, X, 0]);
  const zoom = move(frame, [0, 18, WHIP_START, 61, WHIP_END, 90, 108], [-0.8, 1.6, 1.85, 0.7, 1.6, 1.85, -0.8]);
  const lift = move(frame, [0, 18, 90, 108], [0.2, 0.7, 0.7, 0.1]);

  // Blur hanya saat whip
  const blur = interpolate(frame, [WHIP_START, 60.5, WHIP_END], [0, 9, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Di akhir, kedua papan bergoyang bergantian: "mana yang benar?"
  const doubt = interpolate(frame, [100, 110], [0, 0.035], {extrapolateLeft: "clamp", extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{backgroundColor: palette.slate}}>
      <AbsoluteFill style={{background: "radial-gradient(circle at 50% 50%, rgba(0,0,0,0.1), rgba(0,0,0,0.72))"}} />

      <AbsoluteFill style={{filter: blur > 0.2 ? `blur(${blur}px)` : undefined}}>
        <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 10], fov: 45}}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[3, 5, 8]} intensity={1.7} />

          {/* Parallax: latar bergeser jauh lebih pelan */}
          <group position={[-focusX * 0.18, 0, 0]}>
            <SpaceEnvironment frame={frame + 180} speed={0.4} streaks={4} rocks={3} />
          </group>

          <group position={[-focusX, lift, zoom]}>
            <WarungPlanet variant="buka" position={[-X, -0.4, 0]} spin={frame * 0.012} patchCount={3} />
            <SignBoard
              time="09.00:"
              status="BUKA"
              bg={palette.mint}
              color={palette.teal}
              position={[-X, -0.7, 2.2]}
              wobble={Math.sin(frame / 4) * doubt}
            />
            <WarungPlanet variant="tutup" position={[X, -0.4, 0]} spin={-frame * 0.012} patchCount={3} />
            <SignBoard
              time="09.00:"
              status="TUTUP"
              bg={palette.peach}
              color={palette.slate}
              position={[X, -0.7, 2.2]}
              wobble={-Math.sin(frame / 4) * doubt}
            />
          </group>
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Garis angin saat whip */}
      {blur > 0.2
        ? [180, 330, 520, 700, 860].map((top, i) => (
            <div
              key={top}
              style={{
                position: "absolute",
                top,
                left: interpolate(frame, [WHIP_START, WHIP_END], [1920 + i * 90, -900 + i * 90]),
                width: 800,
                height: 6,
                borderRadius: 3,
                background: palette.peach,
                opacity: blur / 14,
              }}
            />
          ))
        : null}

      <VoSubtitle text="Jam sembilan pagi. Mana yang benar?" delay={6} stagger={13} />
    </AbsoluteFill>
  );
};
