import React from "react";
import {AbsoluteFill, Easing, interpolate, random, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {CtaButton} from "../../../siteworthy-kit/CtaButton";
import {useTheme} from "../../../siteworthy-kit/theme";
import {CameraRig} from "../components/CameraRig";
import {COLORS, mixHex} from "../components/palette3d";
import {SitoMesh} from "../components/SitoMesh";
import {CAMERA_FOV, deg} from "../components/world";
import {SITO_HALF} from "../components/worldS4";
import {SAFE} from "../layout";
import {sceneBg} from "../theme";

// S8 · 27-30 dtk · frame 810-900 (90 frame)
// Pintu besar terbuka bercahaya, konfeti kubus biru melayang, Sito di kiri menunjuk tombol raksasa "DM SITEWORTHY".
// VO: "D-M Siteworthy sekarang."  SFX: 10-click (global f825 = lokal f15)
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const CAM_FROM = {pos: [0, 2.3, 12.0] as [number, number, number], pitch: deg(1.5), yaw: 0};
const CAM_TO = {pos: [0, 2.3, 10.6] as [number, number, number], pitch: deg(1.0), yaw: 0};

const CONFETTI = Array.from({length: 24}, (_, i) => ({
  vx: (random(`s8-cx-${i}`) - 0.5) * 6.5,
  vy: 1.5 + random(`s8-cy-${i}`) * 4.5,
  vz: 1.5 + random(`s8-cz-${i}`) * 4.5,
  rx: random(`s8-rx-${i}`) * 0.12,
  ry: random(`s8-ry-${i}`) * 0.14,
  size: 0.12 + random(`s8-cs-${i}`) * 0.12,
  blue: i % 3 !== 0,
}));

export const SceneCta: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  // Pintu besar terbuka f0-24
  const open = interpolate(frame, [0, 24], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const doorAngle = open * 1.25;
  const glowScale = interpolate(open, [0, 1], [0.2, 1]);

  // Sito ceria di kiri depan (x = -3.8, z = 1.4), tidak bertabrakan dengan tombol CTA di tengah
  const sitoHop = Math.abs(Math.sin(frame / 10)) * 0.18;
  const leanToBtn = interpolate(frame, [10, 26], [0, -0.14], clamp);
  const p = (frame + 8) % 68;
  const blink = p < 5 ? interpolate(p, [0, 1.5, 3, 5], [1, 0.12, 0.12, 1], clamp) : 1;

  const floorColor = mixHex(COLORS.navy, "#000000", 0.28);
  const confettiT = Math.max(0, (frame - 8) / 30);

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.cta, overflow: "hidden"}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: CAM_FROM.pos, near: 0.1, far: 150}}
        >
          <color attach="background" args={[sceneBg.cta]} />
          <fog attach="fog" args={[sceneBg.cta, 18, 45]} />
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 9, 8]} intensity={1.3} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
          <CameraRig from={CAM_FROM} to={CAM_TO} duration={90} easing={Easing.inOut(Easing.cubic)} />

          {/* Lantai gelap */}
          <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[48, 36]} />
            <meshStandardMaterial color={floorColor} roughness={0.85} />
          </mesh>

          {/* Pintu besar terbuka bercahaya di belakang tengah */}
          <group position={[0, 2.8, -1.6]}>
            {/* Cahaya putih-biru dari dalam pintu */}
            <mesh position={[0, 0, -0.05]} scale={[glowScale, 1, 1]}>
              <planeGeometry args={[4.2, 5.8]} />
              <meshBasicMaterial color={COLORS.white} />
            </mesh>
            <mesh position={[0, 0, -0.1]}>
              <planeGeometry args={[5.4, 6.8]} />
              <meshBasicMaterial color={COLORS.blue} transparent opacity={0.35 * open} />
            </mesh>
            {/* Bingkai pintu */}
            <mesh position={[-2.3, 0, 0]}>
              <boxGeometry args={[0.35, 6.2, 0.4]} />
              <meshStandardMaterial color={COLORS.trim} />
            </mesh>
            <mesh position={[2.3, 0, 0]}>
              <boxGeometry args={[0.35, 6.2, 0.4]} />
              <meshStandardMaterial color={COLORS.trim} />
            </mesh>
            <mesh position={[0, 3.05, 0]}>
              <boxGeometry args={[5.0, 0.35, 0.45]} />
              <meshStandardMaterial color={COLORS.blue} />
            </mesh>
            {/* Daun pintu kiri & kanan berayun terbuka */}
            <group position={[-2.1, 0, 0.1]} rotation={[0, -doorAngle, 0]}>
              <mesh position={[1.05, 0, 0]} castShadow>
                <boxGeometry args={[2.1, 5.8, 0.16]} />
                <meshStandardMaterial color={COLORS.blue} roughness={0.45} />
              </mesh>
            </group>
            <group position={[2.1, 0, 0.1]} rotation={[0, doorAngle, 0]}>
              <mesh position={[-1.05, 0, 0]} castShadow>
                <boxGeometry args={[2.1, 5.8, 0.16]} />
                <meshStandardMaterial color={COLORS.blue} roughness={0.45} />
              </mesh>
            </group>
          </group>

          {/* Konfeti kubus biru saat pintu terbuka */}
          {frame >= 8
            ? CONFETTI.map((c, i) => {
                const cx = c.vx * confettiT;
                const cy = 2.6 + c.vy * confettiT - 1.8 * confettiT * confettiT;
                const cz = -1.2 + c.vz * confettiT;
                return (
                  <mesh key={i} position={[cx, cy, cz]} rotation={[frame * c.rx, frame * c.ry, 0]}>
                    <boxGeometry args={[c.size, c.size, c.size]} />
                    <meshStandardMaterial color={c.blue ? COLORS.blue : COLORS.white} roughness={0.35} />
                  </mesh>
                );
              })
            : null}

          {/* Sito 3D di kiri depan, mengarah ke tombol CTA di tengah */}
          <group position={[0, 0, 1.4]}>
            <SitoMesh
              pose={{
                x: -3.85,
                y: -0.3 + sitoHop + SITO_HALF * 1.0,
                scale: 1.0,
                rotY: 0.55 + 0.05 * Math.sin(frame / 14),
                rotZ: leanToBtn + 0.04 * Math.sin(frame / 12),
                blink,
                lookX: 0.08,
                lookY: 0.02,
              }}
            />
          </group>
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Tombol CTA raksasa "DM SITEWORTHY" di tengah */}
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
        }}
      >
        <div style={{filter: `drop-shadow(0 0 48px ${theme.colors.primary}AA)`}}>
          <CtaButton label="DM SITEWORTHY" delay={6} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
