import React from "react";
import {AbsoluteFill} from "remotion";
import {world} from "../theme";

// Langit 2D di belakang canvas 3D (canvas transparan): gradasi biru muda -> putih hangat + cahaya matahari
// yang melayang pelan. Warna dasar horizon sama dengan warna kabut di CityScene, jadi gedung jauh menyatu.
export const SkyBackdrop: React.FC<{worldFrame: number}> = ({worldFrame}) => {
  const drift = Math.sin(worldFrame / 70) * 24;
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${world.skyTop} 0%, ${world.skyHorizon} 82%)`}}>
      <div
        style={{
          position: "absolute",
          right: 300 + drift,
          top: 120 - drift * 0.4,
          width: 520,
          height: 520,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${world.sun}F2 0%, ${world.sun}66 38%, ${world.sun}00 70%)`,
        }}
      />
    </AbsoluteFill>
  );
};
