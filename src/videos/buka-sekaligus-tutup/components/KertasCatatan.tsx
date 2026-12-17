import React from "react";
import {C} from "./palette";
import {manrope} from "./fonts";

type Props = {jam: string; paper: string; ink: string};

// (0,0) = tengah kertas. Bisa dipakai lagi di Scene 7
export const KertasCatatan: React.FC<Props> = ({jam, paper, ink}) => (
  <g>
    <rect x={-222} y={-208} width={460} height={440} rx={24} fill={C.slate} opacity={0.2} />
    <rect x={-230} y={-220} width={460} height={440} rx={24} fill={paper} />
    <rect x={-70} y={-245} width={140} height={50} rx={8} fill={C.slate} opacity={0.45} />
    <g fill={ink} fontFamily={manrope} fontWeight={800} textAnchor="middle">
      <text y={-30} fontSize={130}>BUKA</text>
      <text y={125} fontSize={125}>{jam}</text>
    </g>
  </g>
);
