import React from "react";
import { ThreeCanvas } from "@remotion/three";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { Dualis } from "../components/Dualis";
import { SitoMesh } from "../components/SitoMesh";
import { PlanetS5 } from "../components/PlanetS5";
import { SpaceEnvironment } from "../components/SpaceEnvironment";
import { SubtitleVO } from "../components/SubtitleVO";
import { manrope } from "../components/fonts";
import { palette } from "../theme";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const DUALIS_Y = 0.4;
const DUALIS_Z = -1.5;

// Frame LOKAL 0-90 (global 420-510)
// 0-20 tahan pose | 20-44 ancang-ancang + mengepal | 44-66 hantam | 66+ Sito menahan | 75 flash
export const S5Tahan: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const keys = [20, 44, 66];
  const ease = { ...clamp, easing: Easing.inOut(Easing.cubic) };
  const handX = interpolate(frame, keys, [3.55, 4.5, 2.1], ease);
  const handY = interpolate(frame, keys, [-0.8, 0, -0.9], ease);
  const fist = interpolate(frame, [20, 40], [0, 1], clamp);

  // planet: menempel di tangan, lalu meluncur ke depan dan ke tengah
  const slam = interpolate(frame, [46, 66], [0, 1], { ...clamp, easing: Easing.in(Easing.cubic) });
  const planetX = interpolate(slam, [0, 1], [handX, 1.9]);
  const planetY = interpolate(slam, [0, 1], [handY + DUALIS_Y + 0.95, -0.6]);
  const planetZ = interpolate(slam, [0, 1], [DUALIS_Z + 0.3, 1.5]);

  const sito = spring({ frame: frame - 48, fps, config: { damping: 14 }, durationInFrames: 20 });
  const impact = interpolate(frame, [66, 70, 76], [0, 1, 0.5], clamp);
  const strain = frame >= 66 ? Math.sin(frame * 2.4) * 0.07 : 0; // planet masih mendorong
  const shake = frame >= 66 ? Math.sin(frame * 3.1) * 14 * impact : 0;

  const pop = spring({ frame: frame - 62, fps, config: { damping: 12 } });
  const beat = interpolate(frame, [68, 72, 78], [1, 1.08, 1], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: palette.slate }}>
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 45%, rgba(0,0,0,0.4), rgba(0,0,0,0.82))" }} />

      <AbsoluteFill style={{ transform: `translate(${shake}px, ${-shake * 0.5}px)` }}>
        <ThreeCanvas width={width} height={height} camera={{ position: [0, 0, 11], fov: 40 }}>
          <ambientLight intensity={0.8} />
          <directionalLight position={[3, 4, 6]} intensity={1.6} />
          <SpaceEnvironment frame={frame} speed={1.2} streaks={16} rocks={10} />

          <group position={[0, DUALIS_Y, DUALIS_Z]}>
            <Dualis frame={frame} leftHand={[-handX, handY, 0.3]} rightHand={[handX, handY, 0.3]} fist={fist} />
          </group>

          <PlanetS5 position={[-planetX + strain, planetY, planetZ]} color={palette.slate} open spin={-slam * 0.35} />
          <PlanetS5 position={[planetX - strain, planetY, planetZ]} color={palette.teal} open={false} spin={slam * 0.35} />

          <group position={[0, 0, 1.5]}>
            <SitoMesh
              pose={{
                x: 0,
                y: interpolate(sito, [0, 1], [-6, -0.6]),
                scale: 0.9,
                squashX: 1 - impact * 0.15,
                squashY: 1 + impact * 0.12,
                rotY: (1 - sito) * Math.PI * 2,
                blink: frame >= 68 ? 0.35 : 1, // menyipit menahan beban
              }}
            />
          </group>
        </ThreeCanvas>
      </AbsoluteFill>

      {frame >= 62 && (
        <div
          style={{
            position: "absolute", top: 50, width: "100%", textAlign: "center",
            fontFamily: manrope, fontWeight: 800, fontSize: 150, color: palette.peach,
            textShadow: `0 0 36px ${palette.teal}, 0 8px 24px rgba(0,0,0,0.6)`,
            transform: `scale(${pop * beat})`,
          }}
        >
          TAHAN!
        </div>
      )}

      <SubtitleVO text="Tapi ada satu yang datang." framesPerWord={11} />
    </AbsoluteFill>
  );
};
