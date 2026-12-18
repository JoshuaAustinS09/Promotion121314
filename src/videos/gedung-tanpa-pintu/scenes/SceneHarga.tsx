import React from "react";
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {useTheme} from "../../../siteworthy-kit/theme";
import {CameraRig} from "../components/CameraRig";
import {COLORS, mixHex} from "../components/palette3d";
import {PriceCard3D} from "../components/PriceCard3D";
import {SitoMesh} from "../components/SitoMesh";
import {CAMERA_FOV} from "../components/world";
import {SITO_HALF} from "../components/worldS4";
import {
  CARD_MAIN,
  CARD_SEC,
  S7_CAM_DURATION,
  S7_CAM_EASE,
  S7_CAM_FROM,
  S7_CAM_TO,
  projectToScreen7,
} from "../components/worldS7";
import {SIZES} from "../layout";
import {sceneBg} from "../theme";

// S7 · 21-27 dtk · frame 630-810 (180 frame)
// Dua kartu harga 3D naik dari lantai di dunia navy. Business besar di atas, Landing Page lebih kecil di bawah.
// VO: "Mulai satu juta seratus lima puluh ribu. Empat belas hari."  SFX: 09-price (f630 = lokal f0)
// Catatan jujur: tidak menampilkan dashboard admin di scene ini.
const TARGET = 1150000;
const rupiah = (n: number) => "Rp" + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const easeOut = (frame: number, from: number, to: number) =>
  interpolate(frame, [from, to], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});

export const SceneHarga: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();
  const theme = useTheme();

  const rise = easeOut(frame, 0, 24); // kartu utama naik dari lantai
  const slide = easeOut(frame, 14, 40); // kartu kedua slide dari kanan
  const enterFade = easeOut(frame, 0, 12); // lantai & Sito masuk halus melanjutkan transisi navy S6
  const s = spring({frame: Math.max(0, frame - 6), fps, config: {damping: 200}, durationInFrames: 40});
  const shown = s > 0.995 ? TARGET : Math.round((TARGET * s) / 1000) * 1000;

  // Posisi 3D kedua kartu (sama persis dipakai untuk proyeksi teks HTML di atasnya)
  const mainY = interpolate(rise, [0, 1], [-1.8, CARD_MAIN.y]) + Math.sin(frame / 18) * 0.04;
  const secX = interpolate(slide, [0, 1], [11.5, CARD_SEC.x]);
  const secY = CARD_SEC.y + Math.cos(frame / 18) * 0.03;

  // Proyeksi kotak depan kedua kartu ke layar 1920x1080
  const mTL = projectToScreen7([CARD_MAIN.x - CARD_MAIN.w / 2, mainY + CARD_MAIN.h / 2, CARD_MAIN.z + CARD_MAIN.d / 2], frame);
  const mBR = projectToScreen7([CARD_MAIN.x + CARD_MAIN.w / 2, mainY - CARD_MAIN.h / 2, CARD_MAIN.z + CARD_MAIN.d / 2], frame);
  const sTL = projectToScreen7([secX - CARD_SEC.w / 2, secY + CARD_SEC.h / 2, CARD_SEC.z + CARD_SEC.d / 2], frame);
  const sBR = projectToScreen7([secX + CARD_SEC.w / 2, secY - CARD_SEC.h / 2, CARD_SEC.z + CARD_SEC.d / 2], frame);

  // Sito berdiri di sebelah kiri kartu (x = -5.4, z = 1.1) sehingga tidak pernah menembus kartu
  const sitoHop = Math.abs(Math.sin(frame / 11)) * 0.16;
  const p = (frame + 12) % 68;
  const blink = p < 5 ? interpolate(p, [0, 1.5, 3, 5], [1, 0.12, 0.12, 1], clamp) : 1;

  const floorColor = mixHex(COLORS.navy, "#000000", 0.28);

  return (
    <AbsoluteFill style={{backgroundColor: sceneBg.harga, overflow: "hidden"}}>
      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          camera={{fov: CAMERA_FOV, position: S7_CAM_FROM.pos, near: 0.1, far: 150}}
        >
          <color attach="background" args={[sceneBg.harga]} />
          <fog attach="fog" args={[sceneBg.harga, 18, 42]} />
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 9, 8]} intensity={1.3} castShadow shadow-mapSize-width={1024} shadow-mapSize-height={1024} />
          <CameraRig from={S7_CAM_FROM} to={S7_CAM_TO} duration={S7_CAM_DURATION} easing={S7_CAM_EASE} />

          {/* Lantai gelap di y = -0.3 + garis aksen biru di tepi */}
          <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
            <planeGeometry args={[48, 36]} />
            <meshStandardMaterial color={floorColor} roughness={0.85} />
          </mesh>
          <mesh position={[0, -0.29, 2.2]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[18, 0.05]} />
            <meshBasicMaterial color={COLORS.blue} transparent opacity={0.45 * enterFade} />
          </mesh>

          {/* Dua kartu harga 3D */}
          <PriceCard3D position={[CARD_MAIN.x, mainY, CARD_MAIN.z]} size={CARD_MAIN} accent />
          <PriceCard3D position={[secX, secY, CARD_SEC.z]} size={CARD_SEC} accent={false} />

          {/* Sito di kiri kartu (terpisah jauh dari tepi kartu utama) */}
          <group position={[0, 0, 1.1]}>
            <SitoMesh
              pose={{
                x: -5.4,
                y: interpolate(enterFade, [0, 1], [-1.8, -0.3]) + sitoHop + SITO_HALF * 0.85,
                scale: 0.85 * (0.5 + 0.5 * enterFade),
                rotY: 0.45 + 0.06 * Math.sin(frame / 14),
                rotZ: 0.04 * Math.sin(frame / 12),
                blink,
                lookX: 0.06,
                lookY: 0.03,
              }}
            />
          </group>
        </ThreeCanvas>
      </AbsoluteFill>

      {/* Teks HTML tajam menempel tepat di atas permukaan depan kartu 3D */}
      <div
        style={{
          position: "absolute",
          left: mTL.x,
          top: mTL.y,
          width: Math.max(0, mBR.x - mTL.x),
          height: Math.max(0, mBR.y - mTL.y),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 6,
          opacity: rise,
          pointerEvents: "none",
        }}
      >
        <div style={{fontFamily: theme.fonts.body, fontWeight: 600, fontSize: SIZES.cardLine, color: theme.colors.text}}>
          Business Website mulai
        </div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: theme.type.number,
            lineHeight: 1,
            color: theme.colors.primary,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {rupiah(shown)}
        </div>
        <div style={{fontFamily: theme.fonts.body, fontWeight: 600, fontSize: SIZES.cardLine, color: theme.colors.text}}>
          14 hari · 1x revisi
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: sTL.x,
          top: sTL.y,
          width: Math.max(0, sBR.x - sTL.x),
          height: Math.max(0, sBR.y - sTL.y),
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 4,
          opacity: slide,
          pointerEvents: "none",
        }}
      >
        <div style={{fontFamily: theme.fonts.body, fontWeight: 600, fontSize: SIZES.cardLineSmall, color: theme.colors.text}}>
          Landing Page mulai
        </div>
        <div
          style={{
            fontFamily: theme.fonts.heading,
            fontWeight: 800,
            fontSize: SIZES.numberSecondary,
            lineHeight: 1,
            color: theme.colors.text,
          }}
        >
          Rp500.000
        </div>
        <div style={{fontFamily: theme.fonts.body, fontWeight: 600, fontSize: SIZES.cardLineSmall, color: theme.colors.text}}>
          7 hari · 1x revisi
        </div>
      </div>
    </AbsoluteFill>
  );
};
