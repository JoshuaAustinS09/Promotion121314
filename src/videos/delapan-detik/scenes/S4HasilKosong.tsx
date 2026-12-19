import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from "remotion";
import {ThreeCanvas} from "@remotion/three";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../safeZone";
import {scenes} from "../scenes";
import {CityCamera, CityScene} from "../3d/CityScene";
import type {CameraPose} from "../3d/CityScene";
import {Lobby, LOBBY} from "../3d/Lobby";
import {Phone} from "../3d/Phone";
import {Countdown} from "../2d/Countdown";
import {SkyBackdrop} from "../components/SkyBackdrop";

// S4 Hasil kosong, frame 240-360 (8.0-12.0 dtk). Gaya: dingin, lambat. Ponsel miring, layar = 1 kartu "akun lama" + halaman kosong.
// Hitung mundur 8 -> 4 (tampil 8,7,6,5; angka 4 mulai di S5). Teks (persis konsep): "Hanya akun lama. Dua tahun tanpa kabar."
// Kamera melanjutkan pose akhir S3 (nyambung), lalu dolly pelan ke depan.

const D = scenes.s4.duration; // 120
const FOV = 40;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const S3_LEN = scenes.s3.duration; // fase gerak kamera dilanjutkan dari S3

const camPose = (f: number): CameraPose => {
  const g = f + S3_LEN; // frame "gabungan" supaya sin() nyambung dengan S3
  const t = Easing.inOut(Easing.quad)(Math.min(1, f / (D - 1)));
  return {
    position: [-0.3 + Math.sin(g / 17) * 0.04, 1.7 + Math.sin(g / 11) * 0.02, -10.6 - 2.2 * t],
    target: [-7 + Math.sin(g / 23) * 0.05, 1.8, LOBBY.z],
    roll: Math.sin(g / 26) * 0.004,
    fov: FOV,
  };
};

export const S4HasilKosong: React.FC = () => {
  const frame = useCurrentFrame(); // lokal 0..119
  const {width, height} = useVideoConfig();
  const theme = useTheme();

  const pose = camPose(frame);
  const worldFrame = scenes.s4.from + frame;

  // ponsel bergeser dari posisi S3 ke posisi S4 + makin miring (f0-26)
  const e = interpolate(frame, [0, 26], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});

  return (
    <AbsoluteFill>
      <SkyBackdrop worldFrame={worldFrame} />

      <AbsoluteFill>
        <ThreeCanvas
          width={width}
          height={height}
          shadows
          flat
          camera={{fov: FOV, near: 0.1, far: 400, position: [-0.3, 1.7, -10.6]}}
        >
          <CityCamera pose={pose} />
          <CityScene worldFrame={worldFrame} anchorZ={pose.position[2]} />
          <Lobby worldFrame={worldFrame} />
          <Phone
            pose={pose}
            frame={frame}
            variant="results"
            enterFrames={0}
            timeOffset={S3_LEN}
            offset={{r: 1.0 + 0.05 * e, u: 0.45 + 0.1 * e}}
            scale={1 - 0.06 * e}
            extraTilt={[0.04 * e, 0.2 * e, -0.2 * e]}
          />
        </ThreeCanvas>
      </AbsoluteFill>

      {/* hitung mundur faux-3D, kiri-tengah (ponsel di kanan, headline di tengah-bawah) */}
      <div style={{position: "absolute", left: 440, top: 150}}>
        <Countdown from={8} />
      </div>

      {/* headline: dua kalimat, jeda dingin di antaranya (VO jeda setelah titik pertama) */}
      <AbsoluteFill style={{justifyContent: "flex-end", alignItems: "center", paddingBottom: SAFE.bottom}}>
        <div
          style={{
            padding: "30px 56px 36px",
            borderRadius: 40,
            background: `${theme.colors.surface}D9`,
            boxShadow: `0 2px 0 ${theme.colors.secondary}14, 0 24px 60px ${theme.colors.secondary}26`,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <WordsIn text="Hanya akun lama." delay={6} stagger={5} fontSize={110} />
          <WordsIn text="Dua tahun tanpa kabar." delay={36} stagger={5} fontSize={110} />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
