import React from "react";
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {MasWarung} from "../components/MasWarung";
import {Dualis2D} from "../components/Dualis2D";
import {KertasCatatan} from "../components/KertasCatatan";
import {SubtitleVO} from "../components/SubtitleVO";
import {C} from "../components/palette";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

// Frame LOKAL 0-120 (global 510-630)
// 0-30 DUALIS besar | 30-52 menyusut (SFX) | 50+ jadi dua kertas
export const S6InfoBeda: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const masIn = spring({frame, fps, config: {damping: 16}});
  const shrink = interpolate(frame, [30, 52], [1.5, 0], {...clamp, easing: Easing.in(Easing.back(1.6))});
  const spin = interpolate(frame, [30, 52], [0, 220], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: C.mint}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080">
        <g transform={`translate(${interpolate(masIn, [0, 1], [-400, 0])} 0)`}>
          <MasWarung
            x={430}
            y={660}
            scale={1.7}
            apronColor={C.teal}
            pose="hp"
            mood={frame < 30 ? "kaget" : frame < 70 ? "melongo" : "netral"}
            look={frame < 20 ? 0 : 0.8}
          />
        </g>

        {frame < 52 && (
          <g transform={`translate(1300 ${540 + Math.sin(frame / 10) * 10}) rotate(${spin}) scale(${shrink})`}>
            <Dualis2D ringAngle={frame * 2} />
          </g>
        )}

        {[
          {jam: "08.00?", x: 1045, paper: C.peach, ink: C.teal, rot: -5, delay: 50},
          {jam: "10.00?", x: 1565, paper: C.teal, ink: C.peach, rot: 5, delay: 58},
        ].map((k) => {
          const p = spring({frame: frame - k.delay, fps, config: {damping: 12}});
          if (frame < k.delay) return null;
          const x = interpolate(p, [0, 1], [1300, k.x]);
          const y = 500 + Math.sin((frame + k.delay) / 14) * 10; // melayang halus
          return (
            <g key={k.jam} transform={`translate(${x} ${y}) rotate(${k.rot * p}) scale(${p})`}>
              <KertasCatatan jam={k.jam} paper={k.paper} ink={k.ink} />
            </g>
          );
        })}
      </svg>

      <SubtitleVO
        text="Ternyata, monsternya info yang beda-beda."
        framesPerWord={13}
        color={C.slate}
        shadow="none"
      />
    </AbsoluteFill>
  );
};
