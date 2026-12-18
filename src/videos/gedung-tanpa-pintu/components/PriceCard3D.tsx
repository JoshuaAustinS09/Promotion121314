import React from "react";
import {COLORS, mixHex} from "./palette3d";

type Props = {
  position: [number, number, number];
  size: {w: number; h: number; d: number};
  accent?: boolean;
  rotY?: number;
};

// Kartu harga 3D solid (putih dengan lis biru/navy di tepi, ringan untuk GTX 1650 Ti).
export const PriceCard3D: React.FC<Props> = ({position, size, accent = true, rotY = 0}) => {
  const trimColor = accent ? COLORS.blue : mixHex(COLORS.navy, COLORS.white, 0.25);
  return (
    <group position={position} rotation={[0, rotY, 0]}>
      {/* Badan kartu putih */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[size.w, size.h, size.d]} />
        <meshStandardMaterial color={COLORS.white} roughness={0.4} />
      </mesh>
      {/* Bingkai belakang sedikit lebih lebar sebagai aksen tepi */}
      <mesh position={[0, 0, -0.04]}>
        <boxGeometry args={[size.w + 0.14, size.h + 0.14, size.d * 0.8]} />
        <meshStandardMaterial color={trimColor} roughness={0.45} />
      </mesh>
    </group>
  );
};
