import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {Dualis} from "../components/Dualis";
import {WarungPlanet} from "../components/WarungPlanet";
import {SpaceEnvironment} from "../components/SpaceEnvironment";
import {EmphasisText} from "../components/EmphasisText";
import {VoSubtitle} from "../components/VoSubtitle";
import {palette} from "../theme";

export const S2Dualis: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // "Kamera mundur cepat": seluruh panggung mulai dekat lalu menjauh
  const pull = interpolate(frame, [0, 22], [0, 1], {extrapolateRight: "clamp", easing: Easing.out(Easing.cubic)});
  const stageZ = interpolate(pull, [0, 1], [5.2, 0]) - interpolate(frame, [22, 90], [0, 0.35], {extrapolateLeft: "clamp"});
  const stageY = interpolate(pull, [0, 1], [-0.9, 0]);

  const float = Math.sin(frame / 14) * 0.08;
  const bobL = Math.sin(frame / 11) * 0.07;
  const bobR = Math.sin(frame / 11 + Math.PI) * 0.07;

  return (
    <AbsoluteFill style={{backgroundColor: palette.slate}}>
      <AbsoluteFill style={{background: "radial-gradient(circle at 50% 45%, rgba(0,0,0,0.1), rgba(0,0,0,0.72))"}} />
      {/* Pendar di belakang DUALIS supaya siluetnya terbaca */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 480px 520px at 50% 48%, ${palette.peach}, transparent)`,
          opacity: 0.28 * pull,
        }}
      />

      <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 10], fov: 45}}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[2, 4, 8]} intensity={1.8} />
        {/* Lampu belakang untuk garis tepi */}
        <directionalLight position={[-5, 3, -4]} intensity={1.5} color={palette.peach} />

        <group position={[0, 0, stageZ * 0.3]}>
          <SpaceEnvironment frame={frame + 90} speed={0.5} streaks={4} rocks={3} />
        </group>

        <group position={[0, stageY, stageZ]}>
          <group position={[0, float, 0]}>
            <Dualis frame={frame} leftHand={[-3.55, -0.8 + bobL, 0.3]} rightHand={[3.55, -0.8 + bobR, 0.3]} />
            <group position={[-3.75, 0.45 + bobL * 1.6, 0.3]} scale={0.62}>
              <WarungPlanet variant="buka" position={[0, 0, 0]} spin={frame * 0.03} patchCount={3} />
            </group>
            <group position={[3.75, 0.45 + bobR * 1.6, 0.3]} scale={0.62}>
              <WarungPlanet variant="tutup" position={[0, 0, 0]} spin={-frame * 0.03} patchCount={3} />
            </group>
          </group>
        </group>
      </ThreeCanvas>

      <EmphasisText text="DUA VERSI." delay={12} />
      <VoSubtitle text="Dia yang pegang keduanya." delay={16} stagger={11} />
    </AbsoluteFill>
  );
};
