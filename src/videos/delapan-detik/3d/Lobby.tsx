import React, {useMemo} from "react";
import * as THREE from "three";
import {brand, world} from "../theme";

// ---------------------------------------------------------------------------------------------
// Lobi kaca (S3). Menempel di trotoar SISI KIRI jalan (x negatif), karena matahari dari +x:
// sisi ini yang kena cahaya. Posisi z = -20 dipilih supaya tidak menabrak pohon di CityScene (z -12 dan -28).
// Isi: kotak kaca + rangka, atap beton, lantai kayu, meja resepsionis, tanaman, pintu putar yang berputar pelan.
// Warna hanya dari `world`/`brand`. Tanpa teks, tanpa nama perusahaan.
// ---------------------------------------------------------------------------------------------

export const LOBBY = {
  z: -20, // pusat lobi di sumbu z
  xBack: -8.45, // dinding belakang (tepat di depan fasad gedung di x = -8.5)
  xFront: -5.9, // bidang kaca depan
  width: 8, // sepanjang sumbu z
  floorY: 0.3, // tinggi trotoar
  height: 4.0,
} as const;

export const Lobby: React.FC<{worldFrame: number}> = ({worldFrame}) => {
  const {z, xBack, xFront, width, floorY, height} = LOBBY;
  const cx = (xBack + xFront) / 2;
  const depth = xFront - xBack;

  const m = useMemo(
    () => ({
      glass: new THREE.MeshStandardMaterial({
        color: world.glass,
        transparent: true,
        opacity: 0.26,
        roughness: 0.15,
        metalness: 0.1,
        side: THREE.DoubleSide,
        depthWrite: false,
      }),
      frame: new THREE.MeshLambertMaterial({color: world.chair}),
      floor: new THREE.MeshLambertMaterial({color: world.woodWarm}),
      wall: new THREE.MeshLambertMaterial({color: world.wallBone}),
      concrete: new THREE.MeshLambertMaterial({color: world.concrete}),
      backing: new THREE.MeshLambertMaterial({color: world.glass}),
      leaf: new THREE.MeshLambertMaterial({color: world.foliage}),
      trunk: new THREE.MeshLambertMaterial({color: world.woodWarm}),
      lamp: new THREE.MeshBasicMaterial({color: world.paper}),
      post: new THREE.MeshLambertMaterial({color: brand.navy}),
    }),
    [],
  );

  const spin = worldFrame * 0.03; // pintu putar
  const sway = Math.sin(worldFrame / 24) * 0.03; // tanaman
  const mullions = Array.from({length: 9}, (_, i) => i - 4).filter((o) => Math.abs(o) > 1); // sisakan celah untuk pintu
  const glassH = height - 0.1;

  return (
    <group>
      {/* penutup bila ada celah antar gedung di belakang lobi */}
      <mesh position={[-8.62, 7, z]} material={m.backing}>
        <boxGeometry args={[0.2, 14, width + 0.6]} />
      </mesh>
      {/* dinding belakang interior */}
      <mesh position={[xBack + 0.03, floorY + height / 2, z]} material={m.wall}>
        <boxGeometry args={[0.06, height, width]} />
      </mesh>
      {/* lantai */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[cx, floorY + 0.02, z]} material={m.floor} receiveShadow>
        <planeGeometry args={[depth, width]} />
      </mesh>
      {/* atap beton (menaungi trotoar, melempar bayangan) */}
      <mesh position={[xFront - 1.0, floorY + height + 0.15, z]} material={m.concrete} castShadow receiveShadow>
        <boxGeometry args={[depth + 1.0, 0.3, width + 0.6]} />
      </mesh>
      {/* lampu langit-langit */}
      {[-2, 2].map((o) => (
        <mesh key={o} position={[cx, floorY + height - 0.01, z + o]} material={m.lamp}>
          <boxGeometry args={[1.0, 0.03, 2.0]} />
        </mesh>
      ))}

      {/* kaca depan + dua sisi */}
      <mesh rotation={[0, Math.PI / 2, 0]} position={[xFront, floorY + glassH / 2, z]} material={m.glass}>
        <planeGeometry args={[width, glassH]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[cx, floorY + glassH / 2, z + (s * width) / 2]} material={m.glass}>
          <planeGeometry args={[depth, glassH]} />
        </mesh>
      ))}
      {/* rangka: kolom + rel atas + kolom ujung */}
      {mullions.map((o) => (
        <mesh key={o} position={[xFront, floorY + height / 2, z + o]} material={m.frame}>
          <boxGeometry args={[0.1, height, 0.1]} />
        </mesh>
      ))}
      {[-1, 1].map((s) => (
        <mesh key={`e${s}`} position={[xFront, floorY + height / 2, z + (s * width) / 2]} material={m.frame}>
          <boxGeometry args={[0.14, height, 0.14]} />
        </mesh>
      ))}
      <mesh position={[xFront, floorY + height - 0.06, z]} material={m.frame}>
        <boxGeometry args={[0.12, 0.12, width]} />
      </mesh>

      {/* pintu putar */}
      <group position={[xFront - 0.2, floorY, z]}>
        <mesh position={[0, 1.7, 0]} material={m.glass}>
          <cylinderGeometry args={[1.15, 1.15, 3.4, 24, 1, true]} />
        </mesh>
        <mesh position={[0, 3.45, 0]} material={m.frame}>
          <cylinderGeometry args={[1.2, 1.2, 0.12, 24]} />
        </mesh>
        <group rotation={[0, spin, 0]} position={[0, 1.7, 0]}>
          <mesh material={m.glass}>
            <boxGeometry args={[2.2, 3.2, 0.03]} />
          </mesh>
          <mesh material={m.glass}>
            <boxGeometry args={[0.03, 3.2, 2.2]} />
          </mesh>
          <mesh material={m.frame}>
            <cylinderGeometry args={[0.06, 0.06, 3.3, 8]} />
          </mesh>
        </group>
      </group>

      {/* meja resepsionis */}
      <mesh position={[xBack + 0.8, floorY + 0.5, z + 1.6]} material={m.concrete} castShadow receiveShadow>
        <boxGeometry args={[0.9, 1.0, 2.6]} />
      </mesh>
      <mesh position={[xBack + 0.8, floorY + 1.03, z + 1.6]} material={m.post}>
        <boxGeometry args={[1.0, 0.06, 2.7]} />
      </mesh>
      {/* tanaman */}
      <group position={[xBack + 0.9, floorY, z - 3.0]} rotation={[0, 0, sway]}>
        <mesh position={[0, 0.45, 0]} material={m.trunk}>
          <cylinderGeometry args={[0.12, 0.16, 0.9, 8]} />
        </mesh>
        <mesh position={[0, 1.2, 0]} material={m.leaf}>
          <sphereGeometry args={[0.6, 12, 10]} />
        </mesh>
      </group>
    </group>
  );
};
