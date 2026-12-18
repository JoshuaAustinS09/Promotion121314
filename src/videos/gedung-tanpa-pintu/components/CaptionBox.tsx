import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {WordsIn} from "../../../siteworthy-kit/KineticText";
import {useTheme} from "../../../siteworthy-kit/theme";
import {SAFE} from "../layout";

// Caption: Inter 600, 64 px, putih di kotak navy, muncul per kata (dari tabel Tipografi).
// delay = frame LOKAL scene.
export const CaptionBox: React.FC<{text: string; delay?: number}> = ({text, delay = 0}) => {
  const frame = useCurrentFrame();
  const theme = useTheme();
  const appear = interpolate(frame, [delay, delay + 6], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: SAFE.bottom,
        display: "flex",
        justifyContent: "center",
      }}
    >
      <div
        style={{
          background: theme.colors.secondary,
          borderRadius: 24,
          padding: "24px 56px",
          opacity: appear,
        }}
      >
        <WordsIn
          text={text}
          role="body"
          delay={delay}
          stagger={4}
          fontSize={theme.type.caption}
          weight={600}
          color={theme.colors.textInverse}
        />
      </div>
    </div>
  );
};
