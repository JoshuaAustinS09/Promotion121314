import React, {useLayoutEffect, useMemo, useRef} from "react";
import * as THREE from "three";
import {useThree} from "@react-three/fiber";
import {random} from "remotion";
import {world} from "../theme";

// ---------------------------------------------------------------------------------------------
// Kota pagi (konsep bagian 6 + 11). Dipakai ulang di S1, S3, S5, P1-CTA: yang berbeda hanya KAMERA.
//
// Isi dunia: jalan 2 lajur, trotoar, gedung kaca (satu CanvasTexture jendela), pohon yang bergoyang,
// 10 kendaraan (InstancedMesh), 5 awan yang bergeser, matahari yang sudutnya bergeser pelan.
// Semua gerak dihitung dari `worldFrame` (frame GLOBAL), jadi dunia terasa nyambung antar scene.
//
// CATATAN: komponen di folder 3d/ berjalan di dalam <ThreeCanvas>. Context React biasa (mis. useTheme)
// TIDAK ikut masuk ke sana, jadi warna diambil dari `world` dan semua data lewat props.
// ---------------------------------------------------------------------------------------------

// ---- Ukuran dunia (satuan three.js, 1 unit ~ 1 meter) ----
const ROAD_W = 10; // lebar jalan (2 lajur x 5)
const SIDEWALK_W = 3.5;
const FACADE_X = ROAD_W / 2 + SIDEWALK_W; // 8.5: dinding gedung menghadap jalan
const Z_START = 62; // ujung dekat (di belakang kamera S1)
const Z_END = -175; // ujung jauh (disembunyikan kabut)
const STREET_LEN = Z_START - Z_END;
const STREET_MID = (Z_START + Z_END) / 2;

// ---- Kamera: satu komponen kecil yang menggerakkan kamera dari data "pose" ----
export type CameraPose = {
  position: [number, number, number];
  target: [number, number, number];
  roll?: number; // radian, miring ke kiri/kanan
  fov?: number;
};

export const CityCamera: React.FC<{pose: CameraPose}> = ({pose}) => {
  const camera = useThree((s) => s.camera);
  const invalidate = useThree((s) => s.invalidate);
  // Tanpa deps: jalan di setiap render (= setiap frame Remotion).
  useLayoutEffect(() => {
    const cam = camera as THREE.PerspectiveCamera;
    const r = pose.roll ?? 0;
    cam.position.set(pose.position[0], pose.position[1], pose.position[2]);
    cam.up.set(Math.sin(r), Math.cos(r), 0);
    cam.lookAt(pose.target[0], pose.target[1], pose.target[2]);
    if (pose.fov !== undefined && cam.fov !== pose.fov) {
      cam.fov = pose.fov;
      cam.updateProjectionMatrix();
    }
    cam.updateMatrixWorld();
    invalidate();
  });
  return null;
};

// Sumbu kamera (kanan, atas, depan) untuk menaruh benda "di depan lensa" (mis. kontrak yang melesat).
export const cameraBasis = (pose: CameraPose) => {
  const [px, py, pz] = pose.position;
  const [tx, ty, tz] = pose.target;
  const norm = (v: number[]) => {
    const l = Math.hypot(v[0], v[1], v[2]) || 1;
    return [v[0] / l, v[1] / l, v[2] / l];
  };
  const cross = (a: number[], b: number[]) => [
    a[1] * b[2] - a[2] * b[1],
    a[2] * b[0] - a[0] * b[2],
    a[0] * b[1] - a[1] * b[0],
  ];
  const r = pose.roll ?? 0;
  const fwd = norm([tx - px, ty - py, tz - pz]);
  const right = norm(cross(fwd, [Math.sin(r), Math.cos(r), 0]));
  const up = cross(right, fwd);
  return {fwd, right, up};
};

// ---- Tekstur (dibuat sekali, dipakai bersama) ----
let windowTex: THREE.CanvasTexture | null = null;
const getWindowTexture = () => {
  if (windowTex) return windowTex;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const g = c.getContext("2d")!;
  g.fillStyle = world.glass;
  g.fillRect(0, 0, 256, 256);
  const cell = 64; // 4 x 4 jendela per modul
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      const r = random(`win-${row}-${col}`);
      const x = col * cell;
      const y = row * cell;
      g.fillStyle = "rgba(16,31,56,0.30)"; // kusen (navy transparan)
      g.fillRect(x, y, cell, cell);
      g.fillStyle = world.glass;
      g.fillRect(x + 5, y + 6, cell - 10, cell - 12);
      g.fillStyle =
        r < 0.22 ? "rgba(255,217,160,0.42)" : r < 0.55 ? "rgba(255,255,255,0.30)" : "rgba(255,255,255,0.10)";
      g.fillRect(x + 5, y + 6, cell - 10, cell - 12);
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  windowTex = t;
  return t;
};
const MOD_W = 9.6; // lebar 1 modul jendela di dunia
const MOD_H = 13.6; // tinggi 1 modul

let roadTex: THREE.CanvasTexture | null = null;
const getRoadTexture = () => {
  if (roadTex) return roadTex;
  const c = document.createElement("canvas");
  c.width = 128;
  c.height = 256; // 256 px = 10 unit jalan: garis putus 5 unit nyala, 5 unit mati
  const g = c.getContext("2d")!;
  g.fillStyle = world.asphalt;
  g.fillRect(0, 0, 128, 256);
  g.fillStyle = world.roadMark;
  g.fillRect(10, 0, 4, 256); // garis tepi kiri
  g.fillRect(114, 0, 4, 256); // garis tepi kanan
  g.fillRect(62, 0, 4, 128); // garis tengah putus-putus
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.ClampToEdgeWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  t.repeat.set(1, STREET_LEN / 10);
  roadTex = t;
  return t;
};

let cloudTex: THREE.CanvasTexture | null = null;
const getCloudTexture = () => {
  if (cloudTex) return cloudTex;
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 128;
  const g = c.getContext("2d")!;
  const blobs: [number, number, number][] = [
    [70, 72, 44],
    [120, 56, 52],
    [172, 70, 44],
    [100, 88, 36],
    [150, 90, 38],
  ];
  for (const [cx, cy, r] of blobs) {
    const grad = g.createRadialGradient(cx, cy, 0, cx, cy, r);
    grad.addColorStop(0, "rgba(255,255,255,0.95)");
    grad.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = grad;
    g.fillRect(0, 0, 256, 128);
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  cloudTex = t;
  return t;
};

// ---- Data gedung (deterministik) ----
type BuildingData = {x: number; z: number; w: number; d: number; h: number};
const buildCity = (): BuildingData[] => {
  const out: BuildingData[] = [];
  for (const side of [-1, 1]) {
    let cursor = Z_START;
    for (let i = 0; cursor > Z_END; i++) {
      const d = 9 + random(`bd-${side}-${i}`) * 5;
      const w = 9 + random(`bw-${side}-${i}`) * 5;
      const h = 14 + random(`bh-${side}-${i}`) * 28;
      out.push({x: side * (FACADE_X + w / 2), z: cursor - d / 2, w, d, h});
      cursor -= d + 0.8;
    }
  }
  return out;
};

// Kotak yang UV-nya diskalakan, jadi satu tekstur jendela cukup untuk semua gedung.
const makeBuildingGeometry = (b: BuildingData) => {
  const g = new THREE.BoxGeometry(b.w, b.h, b.d);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  // urutan sisi BoxGeometry: +x, -x, +y, -y, +z, -z (masing-masing 4 titik)
  const faceWidth = [b.d, b.d, 0, 0, b.w, b.w];
  for (let face = 0; face < 6; face++) {
    if (faceWidth[face] === 0) continue;
    for (let v = 0; v < 4; v++) {
      const i = face * 4 + v;
      uv.setXY(i, (uv.getX(i) * faceWidth[face]) / MOD_W, (uv.getY(i) * b.h) / MOD_H);
    }
  }
  uv.needsUpdate = true;
  return g;
};

// ---- Bagian-bagian dunia ----
const Buildings: React.FC = () => {
  const items = useMemo(() => buildCity().map((b) => ({b, geo: makeBuildingGeometry(b)})), []);
  const mats = useMemo(() => {
    const side = new THREE.MeshLambertMaterial({map: getWindowTexture()});
    const top = new THREE.MeshLambertMaterial({color: world.concrete});
    return [side, side, top, top, side, side];
  }, []);
  return (
    <>
      {items.map(({b, geo}, i) => (
        <mesh key={i} geometry={geo} material={mats} position={[b.x, b.h / 2, b.z]} castShadow receiveShadow />
      ))}
    </>
  );
};

const Ground: React.FC = () => {
  const road = useMemo(() => getRoadTexture(), []);
  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, STREET_MID]} receiveShadow>
        <planeGeometry args={[140, STREET_LEN]} />
        <meshLambertMaterial color={world.concrete} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, STREET_MID]} receiveShadow>
        <planeGeometry args={[ROAD_W, STREET_LEN]} />
        <meshLambertMaterial map={road} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} position={[s * (ROAD_W / 2 + SIDEWALK_W / 2), 0.15, STREET_MID]} receiveShadow>
          <boxGeometry args={[SIDEWALK_W, 0.3, STREET_LEN]} />
          <meshLambertMaterial color={world.concrete} />
        </mesh>
      ))}
    </>
  );
};

const Trees: React.FC<{worldFrame: number}> = ({worldFrame}) => {
  const trees = useMemo(() => {
    const out: {x: number; z: number; s: number; ph: number}[] = [];
    for (const side of [-1, 1]) {
      for (let i = 0; i < 15; i++) {
        out.push({
          x: side * 6.9,
          z: 52 - i * 16 - (side > 0 ? 8 : 0),
          s: 0.85 + random(`ts-${side}-${i}`) * 0.4,
          ph: random(`tp-${side}-${i}`) * Math.PI * 2,
        });
      }
    }
    return out;
  }, []);
  const mats = useMemo(
    () => ({
      trunk: new THREE.MeshLambertMaterial({color: world.woodWarm}),
      leaf: new THREE.MeshLambertMaterial({color: world.foliage}),
    }),
    [],
  );
  return (
    <>
      {trees.map((t, i) => {
        const sway = Math.sin(worldFrame / 22 + t.ph) * 0.03; // batang miring halus
        const pulse = 1 + Math.sin(worldFrame / 9 + t.ph) * 0.035; // daun "bernapas"
        return (
          <group key={i} position={[t.x, 0.3, t.z]} rotation={[0, 0, sway]} scale={t.s}>
            <mesh position={[0, 1.5, 0]} material={mats.trunk} castShadow>
              <cylinderGeometry args={[0.2, 0.28, 3, 6]} />
            </mesh>
            <mesh position={[0, 4.2, 0]} scale={[pulse, 1, pulse]} material={mats.leaf} castShadow>
              <icosahedronGeometry args={[1.7, 1]} />
            </mesh>
          </group>
        );
      })}
    </>
  );
};

const CAR_COUNT = 10;
const CAR_ZMIN = -130;
const CAR_LEN = 190; // jalur putar mobil: z -130 ... +60
const CAR_COLORS = [
  world.taxi,
  world.busRed,
  world.wallBone,
  world.busRed, // index 3 dijadikan bus (diperbesar)
  world.chair,
  world.taxi,
  world.busRed,
  world.wallBone,
  world.taxi,
  world.chair,
];

// 10 kendaraan memakai InstancedMesh (2 draw call: badan + kabin) dan berputar di dua lajur.
const Cars: React.FC<{worldFrame: number}> = ({worldFrame}) => {
  const bodyRef = useRef<THREE.InstancedMesh>(null);
  const cabinRef = useRef<THREE.InstancedMesh>(null);
  const invalidate = useThree((s) => s.invalidate);

  const cars = useMemo(
    () =>
      Array.from({length: CAR_COUNT}, (_, i) => {
        const lane = i % 2; // 0: lajur kanan (menuju -z), 1: lajur kiri (menuju +z)
        const bus = i === 3;
        return {
          x: lane === 0 ? 2.5 : -2.5,
          dir: lane === 0 ? -1 : 1,
          z0: CAR_ZMIN + random(`car-z-${i}`) * CAR_LEN,
          speed: 0.22 + random(`car-v-${i}`) * 0.2,
          sx: bus ? 1.15 : 1,
          sy: bus ? 1.5 : 1,
          sz: bus ? 2.3 : 1,
          color: new THREE.Color(CAR_COLORS[i % CAR_COLORS.length]),
        };
      }),
    [],
  );
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const geos = useMemo(
    () => ({
      body: new THREE.BoxGeometry(1.9, 0.8, 4.2).translate(0, 0.65, 0),
      cabin: new THREE.BoxGeometry(1.6, 0.6, 2.3).translate(0, 1.35, -0.2),
    }),
    [],
  );
  const mats = useMemo(
    () => ({
      body: new THREE.MeshLambertMaterial({color: "#FFFFFF"}), // putih supaya warna per-instance tampil apa adanya
      cabin: new THREE.MeshLambertMaterial({color: world.glass}),
    }),
    [],
  );

  useLayoutEffect(() => {
    const body = bodyRef.current;
    const cabin = cabinRef.current;
    if (!body || !cabin) return;
    cars.forEach((car, i) => {
      const travelled = car.dir * car.speed * worldFrame;
      const z = CAR_ZMIN + ((((car.z0 - CAR_ZMIN + travelled) % CAR_LEN) + CAR_LEN) % CAR_LEN);
      dummy.position.set(car.x, 0, z);
      dummy.rotation.set(0, car.dir > 0 ? Math.PI : 0, 0);
      dummy.scale.set(car.sx, car.sy, car.sz);
      dummy.updateMatrix();
      body.setMatrixAt(i, dummy.matrix);
      cabin.setMatrixAt(i, dummy.matrix);
      body.setColorAt(i, car.color);
    });
    body.instanceMatrix.needsUpdate = true;
    cabin.instanceMatrix.needsUpdate = true;
    if (body.instanceColor) body.instanceColor.needsUpdate = true;
    invalidate();
  });

  return (
    <>
      <instancedMesh ref={bodyRef} args={[geos.body, mats.body, CAR_COUNT]} frustumCulled={false} />
      <instancedMesh ref={cabinRef} args={[geos.cabin, mats.cabin, CAR_COUNT]} frustumCulled={false} />
    </>
  );
};

const CLOUDS = Array.from({length: 5}, (_, i) => ({
  x0: -90 + i * 42,
  y: 46 + (i % 3) * 9,
  z: -118 - i * 3,
  w: 44 + ((i * 7) % 12),
  h: 15,
  speed: 0.035 + i * 0.01,
}));

// Awan menempel ke kamera (anchorZ) supaya terasa jauh seperti langit, tapi tetap bergeser pelan di sumbu x.
const Clouds: React.FC<{worldFrame: number; anchorZ: number}> = ({worldFrame, anchorZ}) => {
  const tex = useMemo(() => getCloudTexture(), []);
  return (
    <>
      {CLOUDS.map((c, i) => {
        const x = ((((c.x0 + c.speed * worldFrame + 120) % 240) + 240) % 240) - 120;
        return (
          <mesh key={i} position={[x, c.y, anchorZ + c.z]}>
            <planeGeometry args={[c.w, c.h]} />
            <meshBasicMaterial map={tex} transparent opacity={0.9} depthWrite={false} fog={false} />
          </mesh>
        );
      })}
    </>
  );
};

// Satu directional light + shadow map 1024. Ikut kamera di sumbu z, dan sudutnya bergeser pelan
// sepanjang video sehingga bayangan gedung ikut merayap.
const Sun: React.FC<{worldFrame: number; anchorZ: number}> = ({worldFrame, anchorZ}) => {
  const light = useRef<THREE.DirectionalLight>(null);
  const scene = useThree((s) => s.scene);

  useLayoutEffect(() => {
    const l = light.current;
    if (!l) return;
    scene.add(l.target);
    return () => {
      scene.remove(l.target);
    };
  }, [scene]);

  useLayoutEffect(() => {
    const l = light.current;
    if (!l) return;
    l.target.position.set(0, 0, anchorZ - 12);
    l.target.updateMatrixWorld();
  });

  const sunX = 60 + worldFrame * 0.01; // 60 -> 69 selama 900 frame
  return (
    <directionalLight
      ref={light}
      color={world.sun}
      intensity={Math.PI * 1.1}
      position={[sunX, 46, anchorZ - 4]}
      castShadow
      shadow-mapSize={[1024, 1024]}
      shadow-camera-left={-70}
      shadow-camera-right={70}
      shadow-camera-top={70}
      shadow-camera-bottom={-70}
      shadow-camera-near={1}
      shadow-camera-far={260}
      shadow-bias={-0.0004}
      shadow-normalBias={0.05}
    />
  );
};

type CitySceneProps = {
  worldFrame: number; // frame GLOBAL (scene yang memanggil: scenes.sX.from + frame lokal)
  anchorZ: number; // posisi z kamera saat ini (untuk cahaya + awan)
};

export const CityScene: React.FC<CitySceneProps> = ({worldFrame, anchorZ}) => (
  <>
    <fog attach="fog" args={[world.skyHorizon, 45, 150]} />
    <hemisphereLight args={[world.skyTop, world.concrete, Math.PI * 0.6]} />
    <Sun worldFrame={worldFrame} anchorZ={anchorZ} />
    <Ground />
    <Buildings />
    <Trees worldFrame={worldFrame} />
    <Cars worldFrame={worldFrame} />
    <Clouds worldFrame={worldFrame} anchorZ={anchorZ} />
  </>
);
