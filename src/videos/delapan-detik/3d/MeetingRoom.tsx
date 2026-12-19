import React, {useMemo} from "react";
import * as THREE from "three";
import {random} from "remotion";
import {world} from "../theme";

// ---------------------------------------------------------------------------------------------
// Ruang rapat berjendela kota (konsep S2, bagian 6 + 11). Khusus S2.
// Sumbu: jendela di dinding z = -6 (menghadap -z, searah jalan di CityScene), pintu/kamera di sisi z = +5.
// Lantai y = 0. Kota di luar jendela digeser turun 26 unit oleh scene (kita seolah di lantai tinggi).
//
// Hidup (konsep): debu di sinar matahari (50 partikel), selembar kertas bergoyang tertiup AC,
// jarum jam bergerak. Jalan di dalam <ThreeCanvas>: context theme tidak tersedia, warna dari `world`.
// ---------------------------------------------------------------------------------------------

export const ROOM = {
  halfW: 5.5,
  zFront: -6,
  zBack: 5,
  height: 3.6,
  tableTop: 0.78,
  tableHalfW: 3.2,
  tableZ0: -1.1, // tepi meja sisi jauh (sisi CEO)
  tableZ1: 1.1, // tepi meja sisi dekat kamera
  ceoChair: [1.0, 0, -1.5] as [number, number, number], // posisi kursi CEO (menghadap kamera)
  ceoScale: 1.5, // CEO dan kursinya digambar lebih besar dari aslinya (gaya kartun) supaya terbaca
  guestChair: [-1.2, 0, 1.7] as [number, number, number], // kursi tamu, KOSONG, membelakangi kamera
  clock: [5.0, 2.3, -5.82] as [number, number, number],
};

const FLOOR = new THREE.Color(world.woodWarm).multiplyScalar(0.72); // turunan woodWarm (lebih gelap)

const Chair: React.FC<{
  position: [number, number, number];
  rotationY: number;
  scale?: number;
  high?: boolean;
  mat: THREE.Material;
}> = ({position, rotationY, scale = 1, high = false, mat}) => {
  const backH = high ? 0.95 : 0.62;
  return (
    // Lokal: orang duduk menghadap +z, sandaran di -z.
    <group position={position} rotation={[0, rotationY, 0]} scale={scale}>
      <mesh position={[0, 0.46, 0]} material={mat}>
        <boxGeometry args={[0.56, 0.09, 0.56]} />
      </mesh>
      <mesh position={[0, 0.51 + backH / 2, -0.27]} material={mat}>
        <boxGeometry args={[0.52, backH, 0.07]} />
      </mesh>
      <mesh position={[0, 0.24, 0]} material={mat}>
        <cylinderGeometry args={[0.04, 0.04, 0.4, 8]} />
      </mesh>
      <mesh position={[0, 0.04, 0]} material={mat}>
        <cylinderGeometry args={[0.3, 0.3, 0.05, 12]} />
      </mesh>
    </group>
  );
};

const Dust: React.FC<{frame: number}> = ({frame}) => {
  const positions = useMemo(() => {
    const base = Array.from({length: 50}, (_, i) => ({
      x: -3.6 + random(`dust-x-${i}`) * 7.2,
      y: 0.8 + random(`dust-y-${i}`) * 2.4,
      z: -5 + random(`dust-z-${i}`) * 4.5,
      ph: random(`dust-p-${i}`) * Math.PI * 2,
      fall: 0.002 + random(`dust-f-${i}`) * 0.004,
    }));
    return base;
  }, []);
  const arr = new Float32Array(positions.length * 3);
  positions.forEach((p, i) => {
    const y = 0.8 + ((((p.y - 0.8 - p.fall * frame) % 2.4) + 2.4) % 2.4);
    arr[i * 3] = p.x + Math.sin(frame / 24 + p.ph) * 0.12;
    arr[i * 3 + 1] = y;
    arr[i * 3 + 2] = p.z + Math.cos(frame / 31 + p.ph) * 0.1;
  });
  return (
    <points key={frame}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[arr, 3]} />
      </bufferGeometry>
      <pointsMaterial color={world.sun} size={0.045} sizeAttenuation transparent opacity={0.75} depthWrite={false} />
    </points>
  );
};

const Clock: React.FC<{frame: number}> = ({frame}) => {
  const [cx, cy, cz] = ROOM.clock;
  // jarum detik melompat tiap 5 frame (gaya tegang, dipercepat: 1 putaran = 6 detik)
  const sec = -Math.floor(frame / 5) * ((Math.PI * 2) / 36);
  const min = -(frame / 90) * 0.35;
  const hour = -1.1 - (frame / 90) * 0.03;
  const hand = (len: number, w: number, ang: number, color: string, z: number) => (
    <group rotation={[0, 0, ang]} position={[0, 0, z]}>
      <mesh position={[0, len / 2, 0]}>
        <boxGeometry args={[w, len, 0.015]} />
        <meshLambertMaterial color={color} />
      </mesh>
    </group>
  );
  return (
    <group position={[cx, cy, cz]}>
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.4, 0.4, 0.05, 28]} />
        <meshLambertMaterial color={world.paper} />
      </mesh>
      <mesh position={[0, 0, 0.01]}>
        <torusGeometry args={[0.4, 0.035, 8, 28]} />
        <meshLambertMaterial color={world.chair} />
      </mesh>
      {[0, 1, 2, 3].map((i) => (
        <mesh key={i} position={[Math.sin((i * Math.PI) / 2) * 0.32, Math.cos((i * Math.PI) / 2) * 0.32, 0.03]}>
          <boxGeometry args={[0.04, 0.07, 0.01]} />
          <meshLambertMaterial color={world.chair} />
        </mesh>
      ))}
      {hand(0.2, 0.04, hour, world.chair, 0.035)}
      {hand(0.3, 0.03, min, world.chair, 0.04)}
      {hand(0.33, 0.012, sec, world.busRed, 0.045)}
    </group>
  );
};

export const MeetingRoom: React.FC<{frame: number}> = ({frame}) => {
  const mats = useMemo(
    () => ({
      wall: new THREE.MeshLambertMaterial({color: world.wallBone, side: THREE.DoubleSide}),
      floor: new THREE.MeshLambertMaterial({color: FLOOR, side: THREE.DoubleSide}),
      wood: new THREE.MeshLambertMaterial({color: world.woodWarm}),
      chair: new THREE.MeshLambertMaterial({color: world.chair}),
      paper: new THREE.MeshLambertMaterial({color: world.paper}),
      cover: new THREE.MeshLambertMaterial({color: world.concrete}),
    }),
    [],
  );

  const {halfW, zFront, zBack, height} = ROOM;
  const depth = zBack - zFront;
  const midZ = (zBack + zFront) / 2;
  const sway = Math.sin(frame / 9) * 0.035; // kertas tertiup AC

  return (
    <group>
      {/* cangkang ruangan */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, midZ]} material={mats.floor}>
        <planeGeometry args={[halfW * 2, depth]} />
      </mesh>
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, height, midZ]} material={mats.wall}>
        <planeGeometry args={[halfW * 2, depth]} />
      </mesh>
      <mesh position={[0, height / 2, zBack]} material={mats.wall}>
        <planeGeometry args={[halfW * 2, height]} />
      </mesh>
      <mesh rotation={[0, Math.PI / 2, 0]} position={[-halfW, height / 2, midZ]} material={mats.wall}>
        <planeGeometry args={[depth, height]} />
      </mesh>
      <mesh rotation={[0, -Math.PI / 2, 0]} position={[halfW, height / 2, midZ]} material={mats.wall}>
        <planeGeometry args={[depth, height]} />
      </mesh>

      {/* dinding jendela: 2 tiang, balok atas, ambang bawah, 3 sekat kaca */}
      <mesh position={[-5.05, height / 2, zFront]} material={mats.wall}>
        <boxGeometry args={[0.9, height, 0.3]} />
      </mesh>
      <mesh position={[5.05, height / 2, zFront]} material={mats.wall}>
        <boxGeometry args={[0.9, height, 0.3]} />
      </mesh>
      <mesh position={[0, 3.3, zFront]} material={mats.wall}>
        <boxGeometry args={[9.2, 0.6, 0.3]} />
      </mesh>
      <mesh position={[0, 0.45, zFront]} material={mats.wall}>
        <boxGeometry args={[9.2, 0.9, 0.3]} />
      </mesh>
      {[-2.3, 0, 2.3].map((x) => (
        <mesh key={x} position={[x, 1.95, zFront + 0.02]} material={mats.wall}>
          <boxGeometry args={[0.08, 2.1, 0.12]} />
        </mesh>
      ))}

      {/* meja rapat */}
      <mesh position={[0, ROOM.tableTop - 0.05, (ROOM.tableZ0 + ROOM.tableZ1) / 2]} material={mats.wood}>
        <boxGeometry args={[ROOM.tableHalfW * 2, 0.1, ROOM.tableZ1 - ROOM.tableZ0]} />
      </mesh>
      {[-2.5, 2.5].map((x) => (
        <mesh key={x} position={[x, 0.34, 0]} material={mats.wood}>
          <boxGeometry args={[0.2, 0.68, 1.6]} />
        </mesh>
      ))}

      {/* kursi CEO (besar, menghadap kamera) dan kursi tamu (KOSONG, membelakangi kamera) */}
      <Chair position={ROOM.ceoChair} rotationY={0} scale={ROOM.ceoScale} high mat={mats.chair} />
      <Chair position={ROOM.guestChair} rotationY={Math.PI} mat={mats.chair} />

      {/* tumpukan kertas di depan CEO + selembar lepas yang bergoyang */}
      <group position={[1.0, ROOM.tableTop, -0.55]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[(i % 2) * 0.01, 0.006 + i * 0.012, 0]} rotation={[0, (i - 1.5) * 0.02, 0]} material={mats.paper}>
            <boxGeometry args={[0.46, 0.01, 0.62]} />
          </mesh>
        ))}
        <mesh position={[0, 0.062, 0]} material={mats.cover}>
          <boxGeometry args={[0.48, 0.02, 0.64]} />
        </mesh>
      </group>
      <group position={[-0.4, ROOM.tableTop + 0.012, -0.3]} rotation={[sway, 0.25 + sway, sway * 0.6]}>
        <mesh material={mats.paper}>
          <boxGeometry args={[0.42, 0.004, 0.58]} />
        </mesh>
      </group>

      <Clock frame={frame} />
      <Dust frame={frame} />
    </group>
  );
};
