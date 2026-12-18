import React from "react";
import {AbsoluteFill, Easing, interpolate, useCurrentFrame} from "remotion";
import {theme} from "../theme";
import {LAND_FRAME, WAVE_CENTER} from "./worldS4";

// Gelombang biru 2D yang "menyapu layar" dari titik pendaratan Sito (konsep: S4 titik balik, #0755E8).
// Satu div dengan beberapa radial-gradient bertumpuk (tanpa filter blur, ringan untuk render lokal):
//   - kilatan putih singkat tepat saat mendarat (tenaga benturan)
//   - gelombang utama: pita biru yang melebar sampai melewati sudut layar, meninggalkan semburat biru tipis di belakangnya
//   - gema: pita kedua yang lebih tipis dan telat 7 frame (stagger)
// Semburat biru memudar sebelum S5 yang terang. Warna hanya turunan opasitas dari primary dan putih konsep.
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const withAlpha = (hex: string, a: number) =>
  hex + Math.round(Math.min(1, Math.max(0, a)) * 255).toString(16).padStart(2, "0");

const RINGS = [
  {delay: 0, maxR: 1550, dur: 30, band: 240, peak: 0.45, inner: 0.2},
  {delay: 7, maxR: 1250, dur: 28, band: 110, peak: 0.3, inner: 0},
] as const;

const TINT_FADE_START = LAND_FRAME + 30; // semburat mulai memudar
const TINT_FADE_END = 98;

export const BlueWave: React.FC = () => {
  const frame = useCurrentFrame();
  const blue = theme.colors.primary;
  const white = theme.colors.textInverse;
  const {x, y} = WAVE_CENTER;
  const layers: string[] = [];

  // kilatan putih (di lapisan paling atas)
  const flashT = frame - LAND_FRAME;
  if (flashT >= 0 && flashT < 8) {
    const a = 0.55 * (1 - flashT / 8);
    layers.push(`radial-gradient(circle at ${x}px ${y}px, ${withAlpha(white, a)} 0px, ${withAlpha(white, 0)} 520px)`);
  }

  const tintK = interpolate(frame, [TINT_FADE_START, TINT_FADE_END], [1, 0], clamp);
  for (const ring of RINGS) {
    const t = frame - LAND_FRAME - ring.delay;
    if (t < 0) continue;
    const r = interpolate(t, [0, ring.dur], [0, ring.maxR], {...clamp, easing: Easing.out(Easing.cubic)});
    if (r < 1) continue;
    const frontA = ring.peak * interpolate(t, [ring.dur * 0.6, ring.dur + 8], [1, 0], clamp);
    const innerA = ring.inner * tintK;
    const inner = Math.max(0, r - ring.band);
    layers.push(
      `radial-gradient(circle at ${x}px ${y}px, ${withAlpha(blue, innerA)} 0px, ${withAlpha(blue, innerA)} ${inner}px, ${withAlpha(blue, frontA)} ${r}px, ${withAlpha(blue, 0)} ${r + 28}px)`
    );
  }

  if (layers.length === 0) return null;
  return <AbsoluteFill style={{background: layers.join(", ")}} />;
};
