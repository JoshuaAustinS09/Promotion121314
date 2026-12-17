import React from "react";
import {C} from "./palette";

// DUALIS versi flat. (0,0) = tengah dada
export const Dualis2D: React.FC<{ringAngle: number}> = ({ringAngle}) => (
  <g>
    <g transform={`translate(0 -190) rotate(${ringAngle})`}>
      <circle r={150} fill="none" stroke={C.peach} strokeWidth={14} />
      <path d="M 0 0 L 0 -120 M 0 0 L 85 0" stroke={C.peach} strokeWidth={10} />
    </g>
    <path d="M 0 -110 L -130 -70 L -230 260 L 0 230 Z" fill={C.slate} />
    <path d="M 0 -110 L 130 -70 L 230 260 L 0 230 Z" fill={C.teal} />
    <path d="M 0 -310 Q -130 -270 -110 -90 L 0 -70 Z" fill={C.slate} />
    <path d="M 0 -310 Q 130 -270 110 -90 L 0 -70 Z" fill={C.teal} />
    <path d="M -65 -215 L -10 -190 M 65 -215 L 10 -190" stroke={C.peach} strokeWidth={14} strokeLinecap="round" />
    <path d="M 0 -175 L 0 225" stroke={C.peach} strokeWidth={8} />
  </g>
);
