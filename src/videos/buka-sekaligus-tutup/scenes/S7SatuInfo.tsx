import React from "react";
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from "remotion";
import {KertasCatatan} from "../components/KertasCatatan";
import {KartuInfo} from "../components/KartuInfo";
import {Sito2D} from "../components/Sito2D";
import {SubtitleVO} from "../components/SubtitleVO";
import {C} from "../components/palette";

const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const SNAP = 60; // global f690

// Frame LOKAL 0-120 (global 630-750)
// 8 Sito masuk | 20-60 dorong & tumpuk | 60 snap | 60-120 kartu resmi
export const S7SatuInfo: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  const move = interpolate(frame, [20, SNAP], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
  const leftX = interpolate(move, [0, 1], [1045, 960]);
  const rightX = interpolate(move, [0, 1], [1565, 960]);
  // kertas kanan terangkat dulu, lalu jatuh menumpuk di atas kertas kiri
  const lift = Math.sin(move * Math.PI) * 130;
  const noteY = interpolate(move, [0, 1], [500, 460]);

  const sitoIn = spring({frame: frame - 8, fps, config: {damping: 14}});
  const after = spring({frame: frame - SNAP, fps, config: {damping: 10}});
  const sitoX = frame < SNAP ? rightX : 960;
  const sitoY =
    interpolate(sitoIn, [0, 1], [1300, 810]) - (frame < SNAP ? lift : Math.abs(Math.sin((frame - SNAP) / 9)) * 25);

  const pop = interpolate(frame, [SNAP, SNAP + 5, SNAP + 12], [1, 1.08, 1], clamp);
  const ring = interpolate(frame, [SNAP, SNAP + 18], [0, 1], clamp);

  return (
    <AbsoluteFill style={{backgroundColor: C.mint}}>
      <svg width="100%" height="100%" viewBox="0 0 1920 1080">
        {frame < SNAP ? (
          <>
            <g transform={`translate(${leftX} ${noteY}) rotate(${-5 * (1 - move)})`}>
              <KertasCatatan jam="08.00?" paper={C.peach} ink={C.teal} />
            </g>
            <g transform={`translate(${rightX} ${noteY - lift}) rotate(${5 * (1 - move)})`}>
              <KertasCatatan jam="10.00?" paper={C.teal} ink={C.peach} />
            </g>
          </>
        ) : (
          <>
            {/* cincin "klik" magnet */}
            <ellipse cx={960} cy={460} rx={500 + ring * 260} ry={220 + ring * 200} fill="none" stroke={C.teal} strokeWidth={12} opacity={1 - ring} />
            <g transform={`translate(960 ${460 - after * 20}) scale(${pop})`}>
              <KartuInfo />
            </g>
          </>
        )}

        <g transform={`translate(${sitoX} ${sitoY}) scale(${1 + (pop - 1) * 2})`}>
          <Sito2D blink={frame >= SNAP && frame < SNAP + 8 ? 0.15 : 1} lookY={frame < SNAP ? -7 : 0} />
        </g>
      </svg>

      <SubtitleVO text="Solusinya? Satukan di satu tempat resmi." color={C.slate} shadow="none" />
    </AbsoluteFill>
  );
};
