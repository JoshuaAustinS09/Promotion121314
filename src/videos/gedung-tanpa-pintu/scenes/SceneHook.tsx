import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {SAFE} from "../layout";
import {sceneBg} from "../theme";

// S1 · 0-3 dtk · frame 0-90
// TODO 3D: gedung megah sudah berdiri, kamera meluncur maju + shake, pintu lenyap satu per satu dengan debu.
// VO: "Megah. Tapi semua pintunya lenyap."  SFX: 01-boom (f0), 02-doors (f15)
export const SceneHook: React.FC = () => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  // Teks sudah penuh di frame 0 (cuplikan TikTok), lalu pop 1 -> 1.08 (gaya tegas).
  const pop = interpolate(frame, [6, 14], [1, 1.08], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <AbsoluteFill
      style={{
        backgroundColor: sceneBg.hook,
        justifyContent: "center",
        alignItems: "center",
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
      }}
    >
      <div
        style={{
          transform: `scale(${pop})`,
          textAlign: "center",
          fontFamily: theme.fonts.heading,
          fontWeight: 800,
          fontSize: theme.type.headline,
          lineHeight: 1.1,
          color: theme.colors.text,
        }}
      >
        Bisnis Anda ada.
        <br />
        Bisa <span style={{color: theme.colors.primary}}>diperiksa?</span>
      </div>
      <PlaceholderTag label="S1 · 3D: gedung + pintu lenyap" />
    </AbsoluteFill>
  );
};
