import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Pelanggan3D } from "../components/Pelanggan3D";
import { PlanetWarung } from "../components/PlanetWarung";
import { SpaceEnvironment } from "../components/SpaceEnvironment";
import { SubtitleVO } from "../components/SubtitleVO";
import { C } from "../theme";
import { manrope } from "../components/fonts";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Frame di sini LOKAL: 0-120 (global 300-420)
export const S4Pelanggan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  // 0-30: tengok kiri-kanan | 30-48: balik badan | 44-92: pergi | 80-92: "pop"
  const headY = interpolate(frame, [0, 9, 20, 30], [0, -0.7, 0.7, 0], clamp);
  const turn = interpolate(frame, [30, 48], [0, Math.PI], { ...clamp, easing: Easing.inOut(Easing.cubic) });
  const walk = interpolate(frame, [44, 92], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const scale = interpolate(frame, [80, 86, 92], [1, 1.15, 0], clamp);
  const float = Math.sin(frame / 12) * 0.12;
  const swing = frame > 44 ? Math.sin((frame - 44) / 4) * 0.6 : Math.sin(frame / 14) * 0.15;

  const quote = spring({ frame: frame - 30, fps, config: { damping: 12 } });
  const drift = interpolate(frame, [0, 120], [0, 0.35]); // planet pelan menjauh

  return (
    <AbsoluteFill style={{ backgroundColor: C.slate }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, rgba(0,0,0,0.45), rgba(0,0,0,0.82))" }} />

      <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 10], fov: 40 }}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 4, 6]} intensity={1.6} />
        <SpaceEnvironment frame={frame} speed={0.7} streaks={10} rocks={8} />
        <PlanetWarung position={[-5.4 - drift, -1.2, -1]} color={C.slate} open rotationY={0.3 + frame * 0.004} />
        <PlanetWarung position={[5.4 + drift, -1.2, -1]} color={C.teal} open={false} rotationY={-0.3 - frame * 0.004} />
        <Pelanggan3D
          position={[0, -0.35 + float + walk * 0.8, -walk * 9]}
          rotationY={turn}
          headY={headY}
          swing={swing}
          scale={scale}
        />
      </ThreeCanvas>

      <div
        style={{
          position: "absolute", top: 110, width: "100%", textAlign: "center",
          fontFamily: manrope, fontWeight: 800, fontSize: 150, color: C.peach,
          textShadow: "0 8px 30px rgba(0,0,0,0.5)",
          opacity: Math.min(1, quote),
          transform: `scale(${quote})`,
        }}
      >
        “Ah, nggak jadi.”
      </div>

      <SubtitleVO text="Pelanggan bingung... lalu memilih pergi." />
    </AbsoluteFill>
  );
};
