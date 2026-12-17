import React from "react";

// Warna brand Sito, sama dengan SitoMesh.tsx
const BLUE = "#0755E8";
const NAVY = "#101F38";

// (0,0) = tengah Sito. blink: 1 = terbuka, 0.15 = merem
export const Sito2D: React.FC<{blink?: number; lookY?: number}> = ({blink = 1, lookY = 0}) => (
  <g transform="translate(-12.5 0)">
    <polygon points="-70,-5 90,-5 135,-105 -25,-105" fill={BLUE} />
    <polygon points="-110,105 50,105 95,5 -65,5" fill={NAVY} />
    {[2.5, 62.5].map((x) => (
      <g key={x} transform={`translate(${x} -55) scale(1 ${blink})`}>
        <circle r={20} fill="#FFFFFF" />
        <circle cy={lookY} r={10} fill={NAVY} />
      </g>
    ))}
    <path d="M -27 42 Q -7 68 13 42" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
  </g>
);
