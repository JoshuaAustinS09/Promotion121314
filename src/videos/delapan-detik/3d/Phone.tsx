import React, {useLayoutEffect, useMemo} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {RoundedBox} from "@react-three/drei";
import {Easing, interpolate} from "remotion";
import {brand, world} from "../theme";
import {fonts} from "../fonts";
import {cameraBasis} from "./CityScene";
import type {CameraPose} from "./CityScene";

// ---------------------------------------------------------------------------------------------
// Ponsel 3D (konsep bagian 11: RoundedBox). Melayang di depan kamera (ikut pose kamera), layar = CanvasTexture
// yang digambar ulang tiap frame dari nomor frame (deterministik). Dipakai ulang di S4 (miring, hasil kosong):
// ganti `screen`, `offset`, dan `tilt`.
//
// Layar S3: kolom pencarian yang mengetik, lalu tanda "memuat" (tiga titik + kerangka abu). Tanpa merek, tanpa klaim.
// ---------------------------------------------------------------------------------------------

export const SEARCH_TEXT = "nama perusahaan"; // asumsi: konsep hanya bilang "kolom pencarian mengetik"

const CW = 480; // kanvas layar (rasio sama dengan plane 0.8 x 1.68)
const CH = 1008;
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"} as const;

const roundRect = (g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  g.beginPath();
  g.moveTo(x + r, y);
  g.arcTo(x + w, y, x + w, y + h, r);
  g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r);
  g.arcTo(x, y, x + w, y, r);
  g.closePath();
};

// Pil kamera + kolom pencarian (dipakai layar pencarian dan layar hasil).
const drawBar = (g: CanvasRenderingContext2D, f: number, text: string, caretOn: boolean) => {
  g.fillStyle = "#FFFFFF";
  g.fillRect(0, 0, CW, CH);
  g.fillStyle = brand.navy;
  roundRect(g, CW / 2 - 60, 22, 120, 34, 17);
  g.fill();
  const bx = 32;
  const by = 120;
  const bw = CW - 64;
  const bh = 92;
  const focus = interpolate(f, [4, 12], [0, 1], clamp);
  g.fillStyle = "#EEF1F4";
  roundRect(g, bx, by, bw, bh, 46);
  g.fill();
  g.lineWidth = 4;
  g.strokeStyle = focus > 0.5 ? brand.blue : world.concrete;
  roundRect(g, bx, by, bw, bh, 46);
  g.stroke();
  g.strokeStyle = brand.navy;
  g.lineWidth = 6;
  g.beginPath();
  g.arc(bx + 56, by + 44, 15, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(bx + 67, by + 55);
  g.lineTo(bx + 80, by + 68);
  g.stroke();
  g.font = `600 40px ${fonts.body}, sans-serif`;
  g.textBaseline = "middle";
  g.fillStyle = brand.navy;
  g.fillText(text, bx + 106, by + bh / 2 + 2);
  if (caretOn) {
    const tw = g.measureText(text).width;
    g.fillStyle = brand.blue;
    g.fillRect(bx + 108 + tw, by + 24, 4, 44);
  }
};

// Gambar layar pencarian untuk frame lokal `f`.
const drawSearchScreen = (c: HTMLCanvasElement, f: number) => {
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, CW, CH);
  // teks mengetik: 15 huruf, f10 -> f34
  const chars = Math.max(0, Math.min(SEARCH_TEXT.length, Math.floor((f - 10) / 1.6) + (f >= 10 ? 1 : 0)));
  const text = SEARCH_TEXT.slice(0, chars);
  const searched = f >= 40;
  drawBar(g, f, text, !searched && Math.floor(f / 8) % 2 === 0);

  // setelah "cari" (f40): tiga titik memuat + kerangka abu berdenyut
  if (searched) {
    const t = f - 40;
    for (let i = 0; i < 3; i++) {
      const phase = Math.sin((t - i * 4) / 4.5);
      const r = 13 + 5 * Math.max(0, phase);
      g.fillStyle = brand.blue;
      g.globalAlpha = 0.45 + 0.55 * Math.max(0, phase);
      g.beginPath();
      g.arc(CW / 2 - 44 + i * 44, 300, r, 0, Math.PI * 2);
      g.fill();
    }
    g.globalAlpha = 1;
    const pulse = 0.55 + 0.25 * Math.sin(t / 5);
    for (let i = 0; i < 3; i++) {
      const rowIn = interpolate(t, [4 + i * 3, 12 + i * 3], [0, 1], clamp);
      g.globalAlpha = rowIn * pulse;
      g.fillStyle = world.concrete;
      roundRect(g, 32, 400 + i * 170, 80, 80, 40);
      g.fill();
      roundRect(g, 132, 410 + i * 170, 250 - (i % 2) * 60, 26, 13);
      g.fill();
      roundRect(g, 132, 456 + i * 170, 190 - (i % 2) * 40, 22, 11);
      g.fill();
    }
    g.globalAlpha = 1;
  }
};

// Layar S4: pencarian sudah selesai. Satu kartu "akun lama" (redup) + halaman kosong di bawahnya. Tanpa merek.
export const drawResultsScreen = (c: HTMLCanvasElement, f: number) => {
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, CW, CH);
  drawBar(g, 99, SEARCH_TEXT, false);

  // kartu akun lama: meluncur masuk f6-20
  const cardIn = interpolate(f, [6, 20], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  g.save();
  g.globalAlpha = cardIn;
  g.translate(0, (1 - cardIn) * 40);
  g.shadowColor = "rgba(16,31,56,0.18)";
  g.shadowBlur = 24;
  g.shadowOffsetY = 8;
  g.fillStyle = "#FFFFFF";
  roundRect(g, 32, 262, CW - 64, 190, 28);
  g.fill();
  g.shadowColor = "transparent";
  g.strokeStyle = "#E3E7EB";
  g.lineWidth = 3;
  roundRect(g, 32, 262, CW - 64, 190, 28);
  g.stroke();
  g.fillStyle = world.concrete; // avatar abu
  g.beginPath();
  g.arc(100, 357, 38, 0, Math.PI * 2);
  g.fill();
  g.fillStyle = "#D5D9DE"; // judul + keterangan (batang abu)
  roundRect(g, 160, 316, 230, 26, 13);
  g.fill();
  roundRect(g, 160, 360, 170, 20, 10);
  g.fill();
  g.fillStyle = "#EEF1F4"; // pil "akun lama"
  roundRect(g, 160, 396, 150, 36, 18);
  g.fill();
  g.font = `600 24px ${fonts.body}, sans-serif`;
  g.fillStyle = "#7A838D";
  g.textBaseline = "middle";
  g.fillText("akun lama", 178, 415);
  g.restore();

  // halaman kosong: bingkai putus-putus + ikon kaca pembesar dicoret, muncul f18-32
  const emptyIn = interpolate(f, [18, 32], [0, 1], clamp);
  g.globalAlpha = emptyIn;
  g.strokeStyle = world.concrete;
  g.lineWidth = 4;
  g.setLineDash([16, 14]);
  roundRect(g, 32, 500, CW - 64, 440, 28);
  g.stroke();
  g.setLineDash([]);
  g.lineWidth = 8;
  g.beginPath();
  g.arc(CW / 2 - 8, 690, 46, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(CW / 2 + 26, 724);
  g.lineTo(CW / 2 + 60, 758);
  g.stroke();
  g.strokeStyle = world.signalRed;
  g.beginPath();
  g.moveTo(CW / 2 - 52, 650);
  g.lineTo(CW / 2 + 36, 738);
  g.stroke();
  g.globalAlpha = 1;
};

type PhoneProps = {
  pose: CameraPose; // kamera aktif; ponsel ditempel di ruang kamera
  frame: number; // frame lokal scene
  variant?: "search" | "results"; // layar yang digambar (default: pencarian, dipakai S3)
  offset?: {r: number; u: number}; // posisi di ruang kamera (kanan, atas); default S3
  scale?: number;
  extraTilt?: [number, number, number]; // tambahan kemiringan (radian), dipakai S4 untuk \"ponsel miring\"
  enterFrames?: number; // lama meluncur masuk; 0 = sudah di tempat
  timeOffset?: number; // geser fase melayang supaya nyambung dengan scene sebelumnya
};

const PHONE_W = 0.85;
const PHONE_H = 1.7;
const DIST = 4.2; // jarak dari lensa
const _v = {m: new THREE.Matrix4(), q: new THREE.Quaternion()};

export const Phone: React.FC<PhoneProps> = ({
  pose,
  frame,
  variant = "search",
  offset = {r: 1.0, u: 0.45},
  scale = 1,
  extraTilt = [0, 0, 0],
  enterFrames = 18,
  timeOffset = 0,
}) => {
  const invalidate = useThree((s) => s.invalidate);

  const {canvas, tex} = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = CW;
    canvas.height = CH;
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return {canvas, tex};
  }, []);

  // gambar ulang tiap render (= tiap frame Remotion); murni dari nomor frame
  if (variant === "results") drawResultsScreen(canvas, frame);
  else drawSearchScreen(canvas, frame);
  tex.needsUpdate = true;
  useLayoutEffect(() => {
    invalidate();
  });

  const {fwd, right, up} = cameraBasis(pose);
  const tf = frame + timeOffset;
  const enter = enterFrames <= 0 ? 1 : interpolate(frame, [0, enterFrames], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const bob = Math.sin(tf / 12) * 0.05;
  const r = offset.r + Math.sin(tf / 19) * 0.03;
  const u = offset.u + bob - (1 - enter) * 2.6; // meluncur naik dari bawah layar
  const pos: [number, number, number] = [
    pose.position[0] + fwd[0] * DIST + right[0] * r + up[0] * u,
    pose.position[1] + fwd[1] * DIST + right[1] * r + up[1] * u,
    pose.position[2] + fwd[2] * DIST + right[2] * r + up[2] * u,
  ];
  // orientasi: menghadap lensa (sumbu +z ponsel = arah balik fwd)
  _v.m.makeBasis(
    new THREE.Vector3(right[0], right[1], right[2]),
    new THREE.Vector3(up[0], up[1], up[2]),
    new THREE.Vector3(-fwd[0], -fwd[1], -fwd[2]),
  );
  _v.q.setFromRotationMatrix(_v.m);

  const tilt: [number, number, number] = [
    -0.06 + Math.sin(tf / 17) * 0.03 + extraTilt[0],
    0.32 + Math.sin(tf / 21) * 0.05 - (1 - enter) * 0.4 + extraTilt[1],
    0.05 + (1 - enter) * 0.12 + extraTilt[2],
  ];

  return (
    <group position={pos} quaternion={_v.q.clone()}>
      <group rotation={tilt} scale={scale}>
        <RoundedBox args={[PHONE_W, PHONE_H, 0.1]} radius={0.13} smoothness={3}>
          <meshStandardMaterial color={brand.navy} roughness={0.4} metalness={0.2} />
        </RoundedBox>
        <mesh position={[0, 0, 0.053]}>
          <planeGeometry args={[0.77, 1.62]} />
          <meshBasicMaterial map={tex} toneMapped={false} />
        </mesh>
      </group>
    </group>
  );
};
