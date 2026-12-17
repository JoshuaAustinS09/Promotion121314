import React from "react";
import {ThreeCanvas} from "@remotion/three";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {WarungPlanet} from "../components/WarungPlanet";
import {SpaceEnvironment} from "../components/SpaceEnvironment";
import {HookText} from "../components/HookText";
import {VoSubtitle} from "../components/VoSubtitle";
import {palette} from "../theme";

export const S1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // 0 = awal (sudah besar di layar), 1 = nyaris tabrakan
  const rush = interpolate(frame, [0, 90], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.quad),
  });
  const x = interpolate(rush, [0, 1], [5.2, 1.9]);
  const z = interpolate(rush, [0, 1], [-2.5, 1.2]);
  const tilt = interpolate(rush, [0, 1], [0.08, 0.24]);

  // Guncangan: hentakan di f0 (boom), lalu membesar lagi menjelang tabrakan
  const shake = interpolate(frame, [0, 15, 50, 90], [0.14, 0.02, 0.04, 0.13], {extrapolateRight: "clamp"});
  const sx = Math.sin(frame * 2.7) * shake;
  const sy = Math.cos(frame * 3.9) * shake;

  return (
    <AbsoluteFill style={{backgroundColor: palette.slate}}>
      {/* Langit digelapkan */}
      <AbsoluteFill style={{background: "radial-gradient(circle at 50% 55%, rgba(0,0,0,0.15), rgba(0,0,0,0.7))"}} />
      {/* Pendar Peach di titik tabrakan, makin terang */}
      <AbsoluteFill
        style={{
          background: `radial-gradient(ellipse 320px 460px at 50% 66%, ${palette.peach}, transparent)`,
          opacity: interpolate(rush, [0, 1], [0.05, 0.55]),
        }}
      />

      <ThreeCanvas width={width} height={height} camera={{position: [0, 0, 10], fov: 45}}>
        <ambientLight intensity={0.9} />
        <directionalLight position={[3, 5, 8]} intensity={1.8} />
        <pointLight position={[0, 0, 2]} color={palette.peach} intensity={rush * 3} decay={0} />
        <group position={[sx, sy, 0]}>
          <SpaceEnvironment frame={frame} speed={1.2} />
          <WarungPlanet variant="buka" position={[-x, -1.2, z]} tilt={-tilt} spin={frame * 0.025} />
          <WarungPlanet variant="tutup" position={[x, -1.2, z]} tilt={tilt} spin={-frame * 0.025} />
        </group>
      </ThreeCanvas>

      <HookText lines={["BUKA.", "SEKALIGUS TUTUP."]} />
      <VoSubtitle text="Gawat. Warung ini buka, sekaligus tutup!" delay={4} stagger={10} />
    </AbsoluteFill>
  );
};
