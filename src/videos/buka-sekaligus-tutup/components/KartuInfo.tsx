import React from "react";
import {C} from "./palette";
import {manrope} from "./fonts";

// (0,0) = tengah kartu
export const KartuInfo: React.FC = () => (
  <g>
    <rect x={-488} y={-205} width={1000} height={440} rx={36} fill={C.slate} opacity={0.22} />
    <rect x={-500} y={-220} width={1000} height={440} rx={36} fill={C.peach} />
    <rect x={-500} y={-220} width={1000} height={440} rx={36} fill="none" stroke={C.teal} strokeWidth={14} />
    <g fill={C.teal} fontFamily={manrope} fontWeight={800} fontSize={150} textAnchor="middle">
      <text y={-25}>SATU INFO</text>
      <text y={145}>RESMI</text>
    </g>
  </g>
);
