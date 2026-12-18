import React, {useLayoutEffect, useMemo, useRef} from "react";
import * as THREE from "three";
import {Easing, interpolate, useCurrentFrame} from "remotion";
import {COLORS, mixHex} from "./palette3d";
import {DOOR_HITS, DOOR_X} from "./world";

// Gedung lembaga pelatihan: blok tengah (3 pintu, kanopi, pilar), dua sayap, tangga.
// Pintu hilang satu per satu: pintu "tenggelam" rata ke tembok sambil berubah jadi warna tembok,
// bingkainya tetap tinggal sebagai garis pintu yang sudah ditembok. Semua gerak dari useCurrentFrame().

const DOOR_W = 1.9;
const DOOR_H = 3.6;
const DOOR_Y = 0.3 + DOOR_H / 2; // pusat pintu (di atas tangga setinggi 0.3)

type DoorProps = {x: number; hit: number};

const Door: React.FC<DoorProps> = ({x, hit}) => {
  const frame = useCurrentFrame();
  const sealed = interpolate(frame, [hit, hit + 6], [0, 1], {
    easing: Easing.in(Easing.quad),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  // Hentakan kecil pada bingkai saat tertutup
  const pulse = interpolate(frame, [hit, hit + 3, hit + 10], [1, 1.05, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const slabColor = mixHex(COLORS.doorSlab, COLORS.facade, sealed);

  return (
    <group position={[x, DOOR_Y, 0]} scale={[pulse, pulse, 1]}>
      {/* bingkai */}
      <mesh position={[0, 0, 0.05]} castShadow receiveShadow>
        <boxGeometry args={[DOOR_W + 0.4, DOOR_H + 0.3, 0.12]} />
        <meshStandardMaterial color={COLORS.trim} />
      </mesh>
      {/* daun pintu: tenggelam rata ke tembok */}
      <mesh position={[0, -0.05, 0.1 - 0.1 * sealed]} castShadow>
        <boxGeometry args={[DOOR_W, DOOR_H - 0.1, 0.12]} />
        <meshStandardMaterial color={slabColor} />
      </mesh>
      {/* gagang biru, mengecil saat pintu tertutup */}
      <mesh position={[0.6, -0.1, 0.2]} scale={Math.max(0.0001, 1 - sealed)}>
        <boxGeometry args={[0.12, 0.45, 0.1]} />
        <meshStandardMaterial color={COLORS.blue} />
      </mesh>
    </group>
  );
};

// Posisi jendela [x, y]
const WINDOWS: [number, number][] = (() => {
  const w: [number, number][] = [];
  for (const x of [-3.2, -1.6, 0, 1.6, 3.2]) for (const y of [4.9, 6.3]) w.push([x, y]); // blok tengah
  for (const side of [-1, 1]) for (const x of [5.2, 6.5, 7.8]) for (const y of [1.6, 3.2]) w.push([side * x, y]); // sayap
  return w;
})();

const Windows: React.FC<{lit?: number}> = ({lit = 0}) => {
  const frame = useCurrentFrame();
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const colorObj = useMemo(() => new THREE.Color(), []);

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    WINDOWS.forEach(([x, y], i) => {
      dummy.position.set(x, y, 0.03);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      if (lit > 0) {
        // Jendela menyala bergantian
        const wave = Math.max(0, Math.min(1, lit * 1.6 - (i % 7) * 0.1));
        const glow = wave * (0.85 + 0.15 * Math.sin(frame / 10 + i));
        colorObj.set(mixHex(COLORS.windowDark, COLORS.white, glow * 0.85));
      } else {
        colorObj.set(COLORS.windowDark);
      }
      mesh.setColorAt(i, colorObj);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [dummy, colorObj, lit, frame]);

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, WINDOWS.length]} frustumCulled={false}>
      <boxGeometry args={[0.9, 1.0, 0.06]} />
      <meshStandardMaterial color={lit > 0 ? "#FFFFFF" : COLORS.windowDark} emissive={lit > 0 ? COLORS.blue : "#000000"} emissiveIntensity={lit * 0.25} />
    </instancedMesh>
  );
};

type BuildingProps = {doorHits?: readonly number[]; split?: number; windowsLit?: number};

export const Building: React.FC<BuildingProps> = ({doorHits = DOOR_HITS, split = 0, windowsLit = 0}) => {
  const slide = split * 4.2;
  return (
    <group>
      {/* Sayap kiri + separuh tengah (geser ke kiri saat split > 0) */}
      <group position={[-slide, 0, 0]}>
        <mesh position={[-2, 3.6, -4]} castShadow receiveShadow>
          <boxGeometry args={[4, 7.2, 8]} />
          <meshStandardMaterial color={COLORS.facade} />
        </mesh>
        <mesh position={[-6.5, 2.5, -3.5]} castShadow receiveShadow>
          <boxGeometry args={[5, 5, 7]} />
          <meshStandardMaterial color={COLORS.facade} />
        </mesh>
        <mesh position={[-2.15, 7.35, -3.7]} castShadow>
          <boxGeometry args={[4.3, 0.3, 8.6]} />
          <meshStandardMaterial color={COLORS.trim} />
        </mesh>
        <mesh position={[-6.5, 5.125, -3.4]} castShadow>
          <boxGeometry args={[5.4, 0.25, 7.4]} />
          <meshStandardMaterial color={COLORS.trim} />
        </mesh>
        <mesh position={[-2.2, 4.1, 0.9]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.25, 2.0]} />
          <meshStandardMaterial color={COLORS.trim} />
        </mesh>
        {[-4, -1.3].map((x) => (
          <mesh key={x} position={[x, 2.2, 1.4]} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 3.7, 8]} />
            <meshStandardMaterial color={COLORS.trim} />
          </mesh>
        ))}
        <Door x={DOOR_X[0]} hit={doorHits[0] ?? 0} />
      </group>

      {/* Sayap kanan + separuh tengah (geser ke kanan saat split > 0) */}
      <group position={[slide, 0, 0]}>
        <mesh position={[2, 3.6, -4]} castShadow receiveShadow>
          <boxGeometry args={[4, 7.2, 8]} />
          <meshStandardMaterial color={COLORS.facade} />
        </mesh>
        <mesh position={[6.5, 2.5, -3.5]} castShadow receiveShadow>
          <boxGeometry args={[5, 5, 7]} />
          <meshStandardMaterial color={COLORS.facade} />
        </mesh>
        <mesh position={[2.15, 7.35, -3.7]} castShadow>
          <boxGeometry args={[4.3, 0.3, 8.6]} />
          <meshStandardMaterial color={COLORS.trim} />
        </mesh>
        <mesh position={[6.5, 5.125, -3.4]} castShadow>
          <boxGeometry args={[5.4, 0.25, 7.4]} />
          <meshStandardMaterial color={COLORS.trim} />
        </mesh>
        <mesh position={[2.2, 4.1, 0.9]} castShadow receiveShadow>
          <boxGeometry args={[4.4, 0.25, 2.0]} />
          <meshStandardMaterial color={COLORS.trim} />
        </mesh>
        {[1.3, 4].map((x) => (
          <mesh key={x} position={[x, 2.2, 1.4]} castShadow>
            <cylinderGeometry args={[0.13, 0.13, 3.7, 8]} />
            <meshStandardMaterial color={COLORS.trim} />
          </mesh>
        ))}
        <Door x={DOOR_X[2]} hit={doorHits[2] ?? 0} />
      </group>

      {/* Pintu tengah ikut bergeser ke kiri saat terbelah */}
      <group position={[-slide, 0, 0]}>
        <Door x={DOOR_X[1]} hit={doorHits[1] ?? 0} />
      </group>

      {/* Tangga tetap di tempat sebagai lantai jalan masuk */}
      <mesh position={[0, 0.15, 1.2]} castShadow receiveShadow>
        <boxGeometry args={[9.5, 0.3, 2.4]} />
        <meshStandardMaterial color={COLORS.trim} />
      </mesh>
      <mesh position={[0, 0.075, 1.5]} receiveShadow>
        <boxGeometry args={[10.5, 0.15, 3.0]} />
        <meshStandardMaterial color={COLORS.trim} />
      </mesh>

      {/* Jendela: tetap statis di S1-S4 (split=0), ikut terbelah saat split>0 */}
      {split === 0 ? <Windows lit={windowsLit} /> : null}
    </group>
  );
};
