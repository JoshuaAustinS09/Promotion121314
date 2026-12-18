import React, {useLayoutEffect, useMemo, useRef} from "react";
import * as THREE from "three";
import {random, useCurrentFrame} from "remotion";
import {COLORS} from "./palette3d";

type Props = {
  at: [number, number, number];
  start: number; // frame LOKAL saat debu meledak
  seed: string;
  count?: number;
};

const LIFE = 40; // frame
const DRAG = 2.5;

// Semburan debu: bola low-poly menyebar ke depan dan atas, melambat (drag), membesar, lalu memudar.
export const DustBurst: React.FC<Props> = ({at, start, seed, count = 26}) => {
  const frame = useCurrentFrame();
  const ref = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(
    () =>
      Array.from({length: count}, (_, i) => ({
        vx: (random(`${seed}-vx-${i}`) - 0.5) * 3.6,
        vy: 0.6 + random(`${seed}-vy-${i}`) * 2.2,
        vz: 1.4 + random(`${seed}-vz-${i}`) * 3.6,
        s: 0.16 + random(`${seed}-s-${i}`) * 0.28,
      })),
    [count, seed]
  );

  const t = frame - start;
  const alive = t >= 0 && t < LIFE;
  const sec = Math.max(0, t) / 30;
  const travel = (1 - Math.exp(-DRAG * sec)) / DRAG; // jarak dengan gesekan
  const opacity = alive ? 0.9 * Math.pow(1 - t / LIFE, 1.5) : 0;

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    particles.forEach((p, i) => {
      dummy.position.set(at[0] + p.vx * travel, at[1] + p.vy * travel, at[2] + p.vz * travel);
      dummy.rotation.set(i, i * 0.7, 0);
      dummy.scale.setScalar(p.s * (1 + sec * 2.5));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={ref} args={[undefined, undefined, count]} visible={alive} frustumCulled={false}>
      <icosahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color={COLORS.dust} transparent opacity={opacity} depthWrite={false} />
    </instancedMesh>
  );
};
