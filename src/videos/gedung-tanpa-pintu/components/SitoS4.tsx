import React from "react";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {COLORS} from "./palette3d";
import {SitoMesh} from "./SitoMesh";
import {
  LAND_FRAME,
  SIDEWALK_Y,
  SITO_HALF,
  SITO_SCALE,
  SITO_START_BOTTOM,
  SITO_X,
  SITO_Z,
} from "./worldS4";

// Koreografi Sito di S4 (frame LOKAL 0-104). Memakai SitoMesh milik Josh apa adanya lewat `pose`.
//   0-15    jatuh dari langit: percepatan (easing in quad), badan memanjang, berputar sekali, miring
//   16      mendarat: peyot (squash) lalu memantul kembali (osilasi teredam), mata terpejam sebentar
//   30+     memantul ceria terus (hop tiap 24 frame), napas, kedip, pupil melirik Calon Klien lalu ke pintu
// "Bawah Sito" dikunci ke tanah: yang dihitung adalah tinggi alas, pusat model diturunkan dari situ,
// jadi peyot tidak membuat Sito melayang atau tenggelam.
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const BASE_ROT_Y = 0.18; // sedikit menghadap kanan (ke Calon Klien), mata tetap terlihat kamera
const HOP_START = 14; // frame setelah mendarat saat lompatan ceria pertama dimulai
const HOP_PERIOD = 24;
const HOP_HEIGHT = 0.32;

const blinkAt = (f: number) => {
  // pusing sesaat saat mendarat, lalu mata terbuka
  if (f >= LAND_FRAME && f < LAND_FRAME + 9) {
    return interpolate(f, [LAND_FRAME, LAND_FRAME + 5, LAND_FRAME + 8], [0.15, 0.15, 1], clamp);
  }
  // kedip berkala (deterministik): 5 frame tiap 68 frame
  const p = (f + 21) % 68;
  return p < 5 ? interpolate(p, [0, 1.5, 3, 5], [1, 0.12, 0.12, 1], clamp) : 1;
};

export const sitoPose4 = (f: number) => {
  const t = f - LAND_FRAME;
  let bottom: number;
  let squashY: number;
  let squashX: number;
  let rotY: number;
  let rotZ: number;

  if (t < 0) {
    // jatuh
    const k = Easing.in(Easing.quad)(clamp01(f / LAND_FRAME));
    bottom = SITO_START_BOTTOM + (SIDEWALK_Y - SITO_START_BOTTOM) * k;
    squashY = 1.16; // memanjang saat melesat
    squashX = 0.92;
    rotY = interpolate(f, [0, LAND_FRAME], [-Math.PI * 2, BASE_ROT_Y], {...clamp, easing: Easing.out(Easing.quad)});
    rotZ = interpolate(f, [0, LAND_FRAME], [-0.5, 0], {...clamp, easing: Easing.out(Easing.quad)});
  } else {
    // mendarat: osilasi teredam. q = 1 di frame pendaratan (paling peyot), lalu memantul balik (stretch) dan tenang.
    const q = Math.exp(-t / 5) * Math.cos(0.55 * t);
    squashY = 1 - 0.38 * q;
    squashX = 1 + 0.55 * (1 - squashY); // lebar mengimbangi tinggi supaya volumenya terasa tetap

    // lompatan ceria berulang + napas
    let hop = 0;
    if (t >= HOP_START) {
      const ph = ((t - HOP_START) % HOP_PERIOD) / HOP_PERIOD;
      hop = HOP_HEIGHT * 4 * ph * (1 - ph);
      squashY += -0.1 * Math.exp(-(ph * HOP_PERIOD) / 3) + 0.06 * Math.sin(Math.PI * ph); // jongkok sebelum lompat, memanjang di udara
      squashX += 0.05 * Math.exp(-(ph * HOP_PERIOD) / 3) - 0.03 * Math.sin(Math.PI * ph);
    }
    squashY *= 1 + 0.012 * Math.sin(t * 0.13); // napas
    bottom = SIDEWALK_Y + hop;
    rotY = BASE_ROT_Y + 0.1 * Math.sin(t * 0.09); // goyang tipis, memperlihatkan ketebalan
    rotZ = 0.04 * Math.sin(t * 0.12 + 1);
  }

  const centerY = bottom + SITO_HALF * SITO_SCALE * squashY;

  // Pupil: menunduk saat jatuh, melirik Calon Klien (kanan) saat "Ini Siteworthy", melirik ke atas-kiri (pintu) saat "Kita buka jalannya".
  const lookX = interpolate(f, [0, 16, 24, 50, 58, 82, 92], [0, 0, 0.065, 0.065, -0.03, -0.03, 0.065], clamp);
  const lookY = interpolate(f, [0, 16, 24, 50, 58, 82, 92], [-0.06, -0.06, 0, 0, 0.065, 0.065, 0], clamp);

  return {
    pose: {x: SITO_X, y: centerY, scale: SITO_SCALE, squashX, squashY, rotY, rotZ, blink: blinkAt(f), lookX, lookY},
    bottom,
  };
};

// Bayangan lembut di tanah: kecil dan samar saat Sito masih tinggi, membesar dan gelap menjelang mendarat.
const SitoShadow: React.FC<{height: number; appear: number}> = ({height, appear}) => {
  const r = SITO_SCALE * (0.45 + 0.5 / (1 + 0.5 * height));
  const opacity = (0.32 / (1 + 0.35 * height)) * appear;
  return (
    <mesh position={[SITO_X, SIDEWALK_Y + 0.012, SITO_Z]} rotation={[-Math.PI / 2, 0, 0]} scale={[r, r * 0.7, 1]} visible={opacity > 0.002}>
      <circleGeometry args={[1, 32]} />
      <meshBasicMaterial color={COLORS.navy} transparent opacity={opacity} depthWrite={false} />
    </mesh>
  );
};

export const SitoS4: React.FC = () => {
  const frame = useCurrentFrame();
  const {pose, bottom} = sitoPose4(frame);
  const appear = interpolate(frame, [1, 6], [0, 1], clamp);
  return (
    <group>
      <SitoShadow height={bottom - SIDEWALK_Y} appear={appear} />
      {/* SitoMesh selalu berada di z = 0; dibungkus group supaya berdiri di trotoar (z = SITO_Z) */}
      <group position={[0, 0, SITO_Z]}>
        <SitoMesh pose={pose} />
      </group>
    </group>
  );
};
