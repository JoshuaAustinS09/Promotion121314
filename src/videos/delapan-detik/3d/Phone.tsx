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

// Gambar layar pencarian untuk frame lokal `f`.
const drawSearchScreen = (c: HTMLCanvasElement, f: number) => {
  const g = c.getContext("2d")!;
  g.clearRect(0, 0, CW, CH);
  g.fillStyle = "#FFFFFF";
  g.fillRect(0, 0, CW, CH);

  // pil kamera di atas
  g.fillStyle = brand.navy;
  roundRect(g, CW / 2 - 60, 22, 120, 34, 17);
  g.fill();

  // kolom pencarian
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

  // kaca pembesar
  g.strokeStyle = brand.navy;
  g.lineWidth = 6;
  g.beginPath();
  g.arc(bx + 56, by + 44, 15, 0, Math.PI * 2);
  g.stroke();
  g.beginPath();
  g.moveTo(bx + 67, by + 55);
  g.lineTo(bx + 80, by + 68);
  g.stroke();

  // teks mengetik: 15 huruf, f10 -> f34
  const chars = Math.max(0, Math.min(SEARCH_TEXT.length, Math.floor((f - 10) / 1.6) + (f >= 10 ? 1 : 0)));
  const text = SEARCH_TEXT.slice(0, chars);
  g.font = `600 40px ${fonts.body}, sans-serif`;
  g.textBaseline = "middle";
  g.fillStyle = brand.navy;
  g.fillText(text, bx + 106, by + bh / 2 + 2);
  const searched = f >= 40;
  const caretOn = !searched && Math.floor(f / 8) % 2 === 0;
  if (caretOn) {
    const tw = g.measureText(text).width;
    g.fillStyle = brand.blue;
    g.fillRect(bx + 108 + tw, by + 24, 4, 44);
  }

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

type PhoneProps = {
  pose: CameraPose; // kamera aktif; ponsel ditempel di ruang kamera
  frame: number; // frame lokal scene
};

const PHONE_W = 0.85;
const PHONE_H = 1.7;
const DIST = 4.2; // jarak dari lensa
const _v = {m: new THREE.Matrix4(), q: new THREE.Quaternion()};

export const Phone: React.FC<PhoneProps> = ({pose, frame}) => {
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
  drawSearchScreen(canvas, frame);
  tex.needsUpdate = true;
  useLayoutEffect(() => {
    invalidate();
  });

  const {fwd, right, up} = cameraBasis(pose);
  const enter = interpolate(frame, [0, 18], [0, 1], {...clamp, easing: Easing.out(Easing.cubic)});
  const bob = Math.sin(frame / 12) * 0.05;
  const r = 1.0 + Math.sin(frame / 19) * 0.03;
  const u = 0.45 + bob - (1 - enter) * 2.6; // meluncur naik dari bawah layar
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
    -0.06 + Math.sin(frame / 17) * 0.03,
    0.32 + Math.sin(frame / 21) * 0.05 - (1 - enter) * 0.4,
    0.05 + (1 - enter) * 0.12,
  ];

  return (
    <group position={pos} quaternion={_v.q.clone()}>
      <group rotation={tilt}>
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
