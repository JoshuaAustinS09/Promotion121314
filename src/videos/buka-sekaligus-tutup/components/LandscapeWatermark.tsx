import React from "react";
import {Img, staticFile, useCurrentFrame, useVideoConfig} from "remotion";
import {useTheme} from "../../../siteworthy-kit/theme";
import {palette} from "../theme";

const SIZE = 140;

// Versi landscape (watermark di kit dihitung untuk 9:16). Frame GLOBAL.
export const LandscapeWatermark: React.FC<{logoFile: string}> = ({logoFile}) => {
  const frame = useCurrentFrame();
  const {width, durationInFrames} = useVideoConfig();
  const theme = useTheme();
  const progress = frame / (durationInFrames - 1);

  return (
    <>
      <div style={{position: "absolute", left: 0, bottom: 0, height: 8, width: width * progress, background: palette.teal}} />
      {/* Alas Peach supaya terbaca di latar gelap (3D) maupun terang (2D) */}
      <div style={{position: "absolute", top: 40, right: 40, width: SIZE, height: SIZE, borderRadius: SIZE / 2, background: palette.peach}}>
        <svg viewBox="0 0 200 200" width={SIZE} height={SIZE} style={{position: "absolute", transform: `rotate(${frame * 0.8}deg)`}}>
          <defs>
            <path id="bt-ring" d="M 100,100 m -76,0 a 76,76 0 1,1 152,0 a 76,76 0 1,1 -152,0" />
          </defs>
          <text fill={palette.slate} style={{fontFamily: theme.fonts.heading, fontWeight: 800, fontSize: 19}}>
            <textPath href="#bt-ring" textLength={475} lengthAdjust="spacing">
              SITEWORTHY • SITEWORTHY • SITEWORTHY •
            </textPath>
          </text>
        </svg>
        <Img
          src={staticFile(logoFile)}
          style={{position: "absolute", left: "27%", top: "27%", width: "46%", height: "46%", objectFit: "contain"}}
        />
      </div>
    </>
  );
};
