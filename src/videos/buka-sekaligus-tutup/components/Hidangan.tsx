import React from "react";

export type Jenis = "nasgor" | "mie" | "esteh" | "kopi";

// Ilustrasi makanan (SVG), viewBox 200x140
export const Hidangan: React.FC<{jenis: Jenis}> = ({jenis}) => (
  <svg viewBox="0 0 200 140" width="100%" height="100%" preserveAspectRatio="xMidYMid slice">
    <rect width="200" height="140" fill="#8A5A3B" />
    {[28, 70, 112].map((y) => <rect key={y} y={y} width="200" height="3" fill="#73472D" />)}
    {jenis === "nasgor" && (
      <g>
        <ellipse cx="100" cy="76" rx="82" ry="52" fill="#FFFFFF" />
        <path d="M52 82 Q60 36 104 40 Q150 40 148 84 Q104 108 52 82Z" fill="#C97B2A" />
        <ellipse cx="98" cy="62" rx="30" ry="20" fill="#FFFDF5" />
        <circle cx="98" cy="60" r="11" fill="#F5B301" />
        {[[140, 92], [154, 80]].map(([x, y]) => (
          <g key={x}><circle cx={x} cy={y} r="11" fill="#6FA843" /><circle cx={x} cy={y} r="6" fill="#CDE6A8" /></g>
        ))}
        <circle cx="54" cy="94" r="10" fill="#D6402B" />
      </g>
    )}
    {jenis === "mie" && (
      <g>
        <ellipse cx="100" cy="70" rx="76" ry="48" fill="#FFFFFF" />
        <ellipse cx="100" cy="68" rx="64" ry="38" fill="#B9702C" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M50 ${52 + i * 8} q14 -10 28 0 t28 0 t28 0 t20 0`} fill="none" stroke="#F3CF6B" strokeWidth="5" strokeLinecap="round" />
        ))}
        {[[80, 58], [112, 72], [96, 82]].map(([x, y]) => <rect key={x} x={x} y={y} width="18" height="12" rx="4" fill="#7A3E22" />)}
        <path d="M118 46 q22 -8 26 12 q-18 8 -26 -12Z" fill="#4F8F3A" />
        <path d="M130 20 L175 70 M146 16 L184 62" stroke="#E2B07A" strokeWidth="5" strokeLinecap="round" />
      </g>
    )}
    {(jenis === "esteh" || jenis === "kopi") && (
      <g>
        <ellipse cx="100" cy="122" rx="56" ry="12" fill="#000" opacity="0.2" />
        {jenis === "esteh" ? (
          <>
            <path d="M68 24 L132 24 L122 124 L78 124Z" fill="#FFFFFF" opacity="0.45" />
            <path d="M72 46 L128 46 L121 118 L79 118Z" fill="#B4561C" />
            {[[82, 50], [104, 58], [90, 76]].map(([x, y]) => <rect key={y} x={x} y={y} width="20" height="20" rx="4" fill="#FFF" opacity="0.55" transform={`rotate(12 ${x} ${y})`} />)}
            <path d="M112 8 L96 100" stroke="#D6402B" strokeWidth="6" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path d="M62 52 L134 52 L126 112 Q98 128 70 112Z" fill="#FFFFFF" />
            <path d="M132 64 q30 2 18 26 q-8 12 -22 8" fill="none" stroke="#FFFFFF" strokeWidth="9" />
            <ellipse cx="98" cy="52" rx="36" ry="10" fill="#4A2715" />
            <path d="M84 36 q-10 -12 0 -24 M108 36 q-10 -12 0 -24" fill="none" stroke="#FFF" strokeWidth="4" opacity="0.6" strokeLinecap="round" />
          </>
        )}
      </g>
    )}
  </svg>
);
