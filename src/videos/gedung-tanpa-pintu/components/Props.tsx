import React, {useLayoutEffect, useMemo, useRef} from "react";
import * as THREE from "three";
import {random, useCurrentFrame} from "remotion";
import {COLORS} from "./palette3d";

// Dunia di sekitar gedung. Semua gerak dari useCurrentFrame(); posisi "acak" dari random(seed) Remotion.

export const SceneLights: React.FC = () => (
  <>
    <ambientLight intensity={0.85} />
    <directionalLight
      position={[-8, 14, 12]}
      intensity={1.3}
      castShadow
      shadow-mapSize-width={1024}
      shadow-mapSize-height={1024}
      shadow-camera-left={-30}
      shadow-camera-right={30}
      shadow-camera-top={30}
      shadow-camera-bottom={-30}
      shadow-camera-near={1}
      shadow-camera-far={60}
      shadow-bias={-0.0005}
    />
  </>
);

// Tanah, trotoar, jalan, marka putus-putus.
export const Ground: React.FC = () => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
      <planeGeometry args={[400, 400]} />
      <meshStandardMaterial color={COLORS.ground} />
    </mesh>
    <mesh position={[0, 0.02, 4]} receiveShadow>
      <boxGeometry args={[400, 0.04, 3.2]} />
      <meshStandardMaterial color={COLORS.sidewalk} />
    </mesh>
    <mesh position={[0, 0.015, 8.5]} receiveShadow>
      <boxGeometry args={[400, 0.03, 5.8]} />
      <meshStandardMaterial color={COLORS.road} />
    </mesh>
    <mesh position={[0, 0.02, 12.7]} receiveShadow>
      <boxGeometry args={[400, 0.04, 2.6]} />
      <meshStandardMaterial color={COLORS.sidewalk} />
    </mesh>
    {Array.from({length: 15}, (_, i) => (
      <mesh key={i} position={[-42 + i * 6, 0.04, 8.5]}>
        <boxGeometry args={[2.4, 0.02, 0.18]} />
        <meshStandardMaterial color={COLORS.white} />
      </mesh>
    ))}
  </group>
);

// Pohon low-poly bergoyang (instancedMesh: satu draw call untuk batang, satu untuk tajuk).
export const Trees: React.FC<{count?: number; frameOffset?: number}> = ({count = 26, frameOffset = 0}) => {
  const frame = useCurrentFrame() + frameOffset;
  const trunks = useRef<THREE.InstancedMesh>(null);
  const crowns = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const trees = useMemo(
    () =>
      Array.from({length: count}, (_, i) => ({
        x: (i % 2 === 0 ? -1 : 1) * (11.5 + random(`tree-x-${i}`) * 13),
        z: -12 + random(`tree-z-${i}`) * 17.5, // di belakang trotoar, tidak menutupi jalan
        h: 2.4 + random(`tree-h-${i}`) * 1.6,
        phase: random(`tree-p-${i}`) * Math.PI * 2,
        tone: random(`tree-c-${i}`) > 0.5,
      })),
    [count]
  );

  // Warna per pohon: cukup sekali.
  useLayoutEffect(() => {
    const c = crowns.current;
    if (!c) return;
    const a = new THREE.Color(COLORS.foliageA);
    const b = new THREE.Color(COLORS.foliageB);
    trees.forEach((t, i) => c.setColorAt(i, t.tone ? a : b));
    if (c.instanceColor) c.instanceColor.needsUpdate = true;
  }, [trees]);

  // Goyangan: berubah tiap frame.
  useLayoutEffect(() => {
    const tr = trunks.current;
    const cr = crowns.current;
    if (!tr || !cr) return;
    trees.forEach((t, i) => {
      const rz = Math.sin((frame / 30) * 1.6 + t.phase) * 0.035;
      const ux = -Math.sin(rz);
      const uy = Math.cos(rz);
      const trunkH = t.h * 0.55;
      const crownR = t.h * 0.38;
      dummy.rotation.set(0, 0, rz);
      dummy.position.set(t.x + (ux * trunkH) / 2, (uy * trunkH) / 2, t.z);
      dummy.scale.set(1, trunkH, 1);
      dummy.updateMatrix();
      tr.setMatrixAt(i, dummy.matrix);
      const lift = trunkH + crownR * 0.6;
      dummy.position.set(t.x + ux * lift, uy * lift, t.z);
      dummy.scale.set(crownR * 1.1, crownR, crownR * 1.1);
      dummy.updateMatrix();
      cr.setMatrixAt(i, dummy.matrix);
    });
    tr.instanceMatrix.needsUpdate = true;
    cr.instanceMatrix.needsUpdate = true;
  });

  return (
    <group>
      <instancedMesh ref={trunks} args={[undefined, undefined, count]} castShadow frustumCulled={false}>
        <cylinderGeometry args={[0.12, 0.17, 1, 6]} />
        <meshStandardMaterial color={COLORS.navy} />
      </instancedMesh>
      <instancedMesh ref={crowns} args={[undefined, undefined, count]} castShadow frustumCulled={false}>
        <icosahedronGeometry args={[1, 0]} />
        <meshStandardMaterial flatShading />
      </instancedMesh>
    </group>
  );
};

// Awan melayang pelan dari kiri ke kanan (tanpa kabut supaya tidak lenyap di kejauhan).
export const Clouds: React.FC<{count?: number; frameOffset?: number}> = ({count = 8, frameOffset = 0}) => {
  const frame = useCurrentFrame() + frameOffset;
  const clouds = useMemo(
    () =>
      Array.from({length: count}, (_, i) => ({
        x0: -70 + random(`cloud-x-${i}`) * 140,
        y: 22 + random(`cloud-y-${i}`) * 16,
        z: -35 - random(`cloud-z-${i}`) * 35,
        s: 0.8 + random(`cloud-s-${i}`) * 0.7,
      })),
    [count]
  );
  return (
    <group>
      {clouds.map((c, i) => {
        const x = ((((c.x0 + frame * 0.03 + 80) % 160) + 160) % 160) - 80;
        return (
          <group key={i} position={[x, c.y, c.z]} scale={c.s}>
            {(
              [
                [0, 0, 0, 3.2],
                [3, -0.4, 0.4, 2.4],
                [-3, -0.6, 0, 2.6],
              ] as const
            ).map(([px, py, pz, r], j) => (
              <mesh key={j} position={[px, py, pz]}>
                <icosahedronGeometry args={[r, 1]} />
                <meshStandardMaterial color={COLORS.white} flatShading fog={false} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
};

// Burung kecil (dua sayap bentuk V) melintas sambil mengepak.
export const Birds: React.FC<{count?: number; frameOffset?: number}> = ({count = 4, frameOffset = 0}) => {
  const frame = useCurrentFrame() + frameOffset;
  const birds = useMemo(
    () =>
      Array.from({length: count}, (_, i) => ({
        x0: -60 + random(`bird-x-${i}`) * 90,
        y: 10 + random(`bird-y-${i}`) * 3,
        z: -8 - random(`bird-z-${i}`) * 10,
        phase: random(`bird-p-${i}`) * Math.PI * 2,
      })),
    [count]
  );
  return (
    <group>
      {birds.map((b, i) => {
        const x = ((((b.x0 + frame * 0.22 + 45) % 90) + 90) % 90) - 45;
        const flap = Math.sin(frame * 0.5 + b.phase) * 0.6;
        return (
          <group key={i} position={[x, b.y + Math.sin(frame * 0.08 + b.phase) * 0.3, b.z]}>
            <group rotation={[0, 0, flap]}>
              <mesh position={[0.45, 0, 0]}>
                <boxGeometry args={[0.9, 0.05, 0.35]} />
                <meshBasicMaterial color={COLORS.navy} />
              </mesh>
            </group>
            <group rotation={[0, 0, -flap]}>
              <mesh position={[-0.45, 0, 0]}>
                <boxGeometry args={[0.9, 0.05, 0.35]} />
                <meshBasicMaterial color={COLORS.navy} />
              </mesh>
            </group>
          </group>
        );
      })}
    </group>
  );
};

type CarProps = {z: number; dir: 1 | -1; speed: number; x0: number; color: string; frameOffset?: number};

const Car: React.FC<CarProps> = ({z, dir, speed, x0, color, frameOffset = 0}) => {
  const frame = useCurrentFrame() + frameOffset;
  const x = ((((x0 + dir * speed * frame + 45) % 90) + 90) % 90) - 45;
  return (
    <group position={[x, 0, z]} rotation={[0, dir === 1 ? 0 : Math.PI, 0]}>
      <mesh position={[0, 0.55, 0]} castShadow>
        <boxGeometry args={[2.2, 0.55, 1.0]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[-0.1, 1.0, 0]} castShadow>
        <boxGeometry args={[1.1, 0.45, 0.9]} />
        <meshStandardMaterial color={color} />
      </mesh>
      {([-0.7, 0.7] as const).flatMap((wx) =>
        ([-0.52, 0.52] as const).map((wz) => (
          <mesh key={`${wx}${wz}`} position={[wx, 0.28, wz]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.28, 0.28, 0.2, 8]} />
            <meshStandardMaterial color={COLORS.navy} />
          </mesh>
        ))
      )}
    </group>
  );
};

// Dua mobil kotak lewat di jalan (satu tiap arah).
export const Cars: React.FC<{frameOffset?: number}> = ({frameOffset = 0}) => (
  <group>
    <Car z={6.8} dir={1} speed={0.16} x0={-8} color={COLORS.blue} frameOffset={frameOffset} />
    <Car z={9.2} dir={-1} speed={0.13} x0={8} color={COLORS.white} frameOffset={frameOffset} />
  </group>
);
