import React from "react";
import {AbsoluteFill} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {CtaButton} from "../../../siteworthy-kit/CtaButton";
import {PlaceholderTag} from "../components/PlaceholderTag";
import {SAFE} from "../layout";
import {sceneBg} from "../theme";

// S8 · 27-30 dtk · frame 810-900 (90 frame)
// TODO 3D: pintu besar terbuka bercahaya, Sito menunjuk tombol raksasa.
// VO: "D-M Siteworthy sekarang."  SFX: 10-click (global f825 = lokal f15)
// Tombol sudah penuh sekitar lokal f25, jadi tampil penuh +-2 detik (minimal 1 detik terpenuhi).
export const SceneCta: React.FC = () => {
  const theme = useTheme();
  return (
    <AbsoluteFill
      style={{
        backgroundColor: sceneBg.cta,
        justifyContent: "center",
        alignItems: "center",
        padding: `${SAFE.top}px ${SAFE.right}px ${SAFE.bottom}px ${SAFE.left}px`,
      }}
    >
      {/* Glow hanya di elemen penting (CTA), warna dari palet */}
      <div style={{filter: `drop-shadow(0 0 48px ${theme.colors.primary}AA)`}}>
        <CtaButton label="DM SITEWORTHY" delay={6} />
      </div>
      <PlaceholderTag label="S8 · 3D: pintu terbuka + Sito menunjuk" />
    </AbsoluteFill>
  );
};
