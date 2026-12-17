import React from "react";
import {interpolate, useCurrentFrame} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {palette} from "../theme";

type Props = {
  text: string;
  delay?: number; // frame lokal saat kata pertama muncul
  stagger?: number; // jeda antar kata, sesuaikan dengan tempo VO
};

// Subtitle muncul per kata. Dipakai ulang di semua scene.
export const VoSubtitle: React.FC<Props> = ({text, delay = 0, stagger = 9}) => {
  const frame = useCurrentFrame();
  const theme = useTheme();

  return (
    <div style={{position: "absolute", bottom: 48, width: "100%", display: "flex", justifyContent: "center"}}>
      <div
        style={{
          display: "flex",
          gap: 16,
          padding: "12px 36px",
          borderRadius: 24,
          background: `${palette.slate}E6`,
          color: palette.peach,
          fontFamily: theme.fonts.body,
          fontWeight: 600,
          fontSize: theme.type.caption,
          whiteSpace: "nowrap",
        }}
      >
        {text.split(" ").map((word, i) => {
          const p = interpolate(frame - delay - i * stagger, [0, 6], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          return (
            <span key={i} style={{display: "inline-block", opacity: p, transform: `translateY(${(1 - p) * 16}px)`}}>
              {word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
