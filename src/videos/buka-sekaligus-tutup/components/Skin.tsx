import React from "react";
import {C} from "./palette";

// Warna kulit netral hangat + outline Slate (dipakai MasWarung)
const SKIN = "#EFC09A";
const INK = C.slate;

export const SkinCircle: React.FC<{cx: number; cy: number; r: number}> = ({cx, cy, r}) => (
  <circle cx={cx} cy={cy} r={r} fill={SKIN} stroke={INK} strokeWidth={4} />
);

export const Limb: React.FC<{d: string; color?: string; width?: number}> = ({
  d,
  color = SKIN,
  width = 24,
}) => (
  <>
    <path d={d} fill="none" stroke={INK} strokeWidth={width + 8} strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} fill="none" stroke={color} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
  </>
);
