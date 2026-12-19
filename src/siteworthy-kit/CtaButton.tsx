import React from "react";
import {spring, useCurrentFrame, useVideoConfig} from "remotion";
import {useTheme} from "./theme";

// Tombol CTA berbentuk pill, muncul dengan pop, lalu berdenyut halus.
export const CtaButton: React.FC<{label: string; delay?: number}> = ({label, delay = 0}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const theme = useTheme();
  const local = Math.max(0, frame - delay);
  const pop = spring({frame: local, fps, config: {damping: 10, stiffness: 160, mass: 0.7}});
  const pulse = local > 20 ? 1 + 0.025 * Math.sin(local / 6) : 1;

  return (
    <div
      style={{
        display: "inline-block",
        padding: "28px 72px",
        borderRadius: 999,
        background: theme.colors.primary,
        color: theme.colors.textInverse,
        fontFamily: theme.fonts.button,
        fontWeight: 600,
        fontSize: theme.type.button,
        transform: `scale(${pop * pulse})`,
        opacity: Math.min(1, pop * 3),
      }}
    >
      {label}
    </div>
  );
};
