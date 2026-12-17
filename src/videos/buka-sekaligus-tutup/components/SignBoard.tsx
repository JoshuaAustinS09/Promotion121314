import React, {useEffect, useState} from "react";
import {cancelRender, continueRender, delayRender} from "remotion";
import * as THREE from "three";
import {fonts, waitForHeading} from "../fonts";
import {palette} from "../theme";

type Props = {
  time: string;
  status: string;
  bg: string;
  color: string;
  position: [number, number, number];
  wobble?: number; // miring (radian)
};

export const SIGN_W = 3.6;
export const SIGN_H = 2;

// Teks papan digambar ke canvas 2D, lalu dipasang sebagai tekstur di 3D
const useSignTexture = (time: string, status: string, bg: string, color: string) => {
  const [handle] = useState(() => delayRender("Menunggu font papan"));
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    waitForHeading()
      .then(() => {
        const canvas = document.createElement("canvas");
        canvas.width = 1440;
        canvas.height = 800;
        const ctx = canvas.getContext("2d")!;
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, 1440, 800);
        ctx.strokeStyle = color;
        ctx.lineWidth = 24;
        ctx.strokeRect(48, 48, 1344, 704);
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = `800 190px ${fonts.heading}`;
        ctx.fillText(time, 720, 235);
        ctx.font = `800 340px ${fonts.heading}`;
        ctx.fillText(status, 720, 540, 1240);

        const tex = new THREE.CanvasTexture(canvas);
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 8;
        setTexture(tex);
      })
      .catch((err) => cancelRender(err));
  }, [time, status, bg, color]);

  // Lanjutkan render setelah tekstur sudah terpasang
  useEffect(() => {
    if (texture) continueRender(handle);
  }, [texture, handle]);

  return texture;
};

export const SignBoard: React.FC<Props> = ({time, status, bg, color, position, wobble = 0}) => {
  const texture = useSignTexture(time, status, bg, color);

  return (
    <group position={position} rotation={[0, 0, wobble]}>
      {/* Tiang */}
      <mesh position={[0, -SIGN_H / 2 - 0.45, -0.1]}>
        <cylinderGeometry args={[0.09, 0.09, 0.9, 8]} />
        <meshStandardMaterial color={palette.slate} metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Bingkai */}
      <mesh position={[0, 0, -0.08]}>
        <boxGeometry args={[SIGN_W + 0.18, SIGN_H + 0.18, 0.14]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {texture ? (
        <mesh position={[0, 0, 0.01]}>
          <planeGeometry args={[SIGN_W, SIGN_H]} />
          {/* toneMapped false: warna papan persis sama dengan palet */}
          <meshBasicMaterial map={texture} toneMapped={false} />
        </mesh>
      ) : null}
    </group>
  );
};
