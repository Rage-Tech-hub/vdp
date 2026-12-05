"use client";

/*
 * react-hooks/immutability is disabled for this file: three.js objects are
 * mutable by design and are mutated in-place inside useFrame for performance
 * (materials, lights, fog, camera). Recreating them per frame would be a
 * serious regression, so this is deliberate rather than an oversight.
 */
/* eslint-disable react-hooks/immutability */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Bloom,
  ChromaticAberration,
  DepthOfField,
  EffectComposer,
  HueSaturation,
  N8AO,
  Noise,
  Sharpness,
  SMAA,
  ToneMapping,
  Vignette,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { sceneStore } from "@/lib/scene-store";
import {
  BLOCKS,
  EXPLODE_KEYS,
  TOD_KEYS,
  blockGeometry,
  buildCameraRig,
  clamp01,
  createSkyState,
  easeOutCubic,
  keyU,
  makeCourtTexture,
  makeWindowTextures,
  mulberry32,
  pw,
  sampleSky,
  shiftAt,
  smooth,
} from "./helpers";
import { drawSkyEquirect, makeContactShadow, makeWaterNormal } from "./textures";
import { drawClouds, loadPBR, type PBRKey, type PBRSet } from "./pbr";

type Anim = { p: number; sp: number; explode: number; intro: number; night: number };
type AnimRef = RefObject<Anim>;
type Vec3 = [number, number, number];

/* ------------------------------------------------------------------ */
/* Geometry: world-space UVs so photographic textures keep a constant  */
/* scale no matter the size of the face they land on.                  */
/* ------------------------------------------------------------------ */

/** Rebuilds UVs from world position using the dominant normal axis. */
function worldUV(geo: THREE.BufferGeometry, scale = 1 / 4) {
  const pos = geo.attributes.position;
  const nor = geo.attributes.normal!;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const nx = Math.abs(nor.getX(i));
    const ny = Math.abs(nor.getY(i));
    const nz = Math.abs(nor.getZ(i));
    let u: number;
    let v: number;
    if (ny >= nx && ny >= nz) {
      u = x;
      v = z;
    } else if (nx >= nz) {
      u = z;
      v = y;
    } else {
      u = x;
      v = y;
    }
    uv[i * 2] = u * scale;
    uv[i * 2 + 1] = v * scale;
  }
  geo.setAttribute("uv", new THREE.BufferAttribute(uv, 2));
  return geo;
}

function Box({
  size,
  pos,
  mat,
  radius = 0,
  uv = 1 / 4,
  cast = true,
  receive = true,
}: {
  size: Vec3;
  pos: Vec3;
  mat: THREE.Material;
  radius?: number;
  uv?: number;
  cast?: boolean;
  receive?: boolean;
}) {
  const [w, h, d] = size;
  const r = radius > 0 ? Math.min(radius, Math.min(w, h, d) / 2 - 0.001) : 0;
  const geometry = useMemo(() => {
    const g =
      r > 0
        ? new RoundedBoxGeometry(w, h, d, 2, r)
        : new THREE.BoxGeometry(w, h, d);
    return worldUV(g, uv);
  }, [w, h, d, r, uv]);
  return (
    <mesh
      geometry={geometry}
      position={pos}
      material={mat}
      castShadow={cast}
      receiveShadow={receive}
    />
  );
}

/* ------------------------------------------------------------------ */
/* Materials                                                           */
/* ------------------------------------------------------------------ */

function createMaterials() {
  const { map: winMap, emissiveMap: winEmissive } = makeWindowTextures();
  const waterNormal = makeWaterNormal(256);
  waterNormal.repeat.set(3, 3);
  const contact = makeContactShadow(256);

  const std = (
    color: string,
    opts: THREE.MeshStandardMaterialParameters = {},
  ) => new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0, ...opts });

  return {
    contactMat: new THREE.MeshBasicMaterial({
      map: contact,
      transparent: true,
      opacity: 0.68,
      depthWrite: false,
    }),
    waterNormal,
    // --- shell (photographic maps are attached once they arrive)
    stucco: std("#efece6", { roughness: 0.92, envMapIntensity: 0.35 }),
    slab: std("#f4f2ee", { roughness: 0.72, envMapIntensity: 0.5 }),
    charcoal: std("#191c1e", { roughness: 0.62, metalness: 0.1, envMapIntensity: 0.7 }),
    concrete: std("#8d8b87", { roughness: 0.9, envMapIntensity: 0.4 }),
    wood: std("#8a7a6a", { roughness: 0.6, envMapIntensity: 0.45 }),
    stone: std("#b9b5ad", { roughness: 0.8, envMapIntensity: 0.45 }),
    terracotta: std("#c0562f", { roughness: 0.86, envMapIntensity: 0.4 }),
    frame: std("#101314", { roughness: 0.35, metalness: 0.7, envMapIntensity: 1 }),
    metal: std("#2c3033", { roughness: 0.28, metalness: 0.9, envMapIntensity: 1.1 }),
    // --- glazing: reflective and see-through. (MeshPhysicalMaterial with
    // `transmission` was tried first, but it suppresses the emissive interior
    // glow that makes the house read as lived-in at night.)
    glass: new THREE.MeshPhysicalMaterial({
      color: "#0e1a20",
      roughness: 0.04,
      metalness: 0.3,
      clearcoat: 1,
      clearcoatRoughness: 0.03,
      envMapIntensity: 2.6,
      transparent: true,
      opacity: 0.3,
      depthWrite: false,
      emissive: new THREE.Color("#ffd9a0"),
      emissiveIntensity: 0.35,
      side: THREE.FrontSide,
    }),
    rail: new THREE.MeshPhysicalMaterial({
      color: "#dfe7ea",
      transparent: true,
      opacity: 0.18,
      roughness: 0.03,
      metalness: 0.1,
      envMapIntensity: 1.8,
      depthWrite: false,
    }),
    // --- water
    water: new THREE.MeshPhysicalMaterial({
      color: "#8fa6ad",
      roughness: 0.03,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      envMapIntensity: 2.2,
      normalMap: waterNormal,
      normalScale: new THREE.Vector2(0.5, 0.5),
      transparent: true,
      opacity: 0.93,
      emissive: new THREE.Color("#cfdde3"),
      emissiveIntensity: 0.06,
    }),
    coping: std("#d8d4cc", { roughness: 0.7 }),
    // --- ground
    deck: std("#a8a49c", { roughness: 0.88 }),
    lawn: std("#7d8a72", { roughness: 1 }),
    path: std("#c6c2ba", { roughness: 0.86 }),
    paving: std("#9a968f", { roughness: 0.9 }),
    road: std("#2a2d2e", { roughness: 1 }),
    // --- interior
    floor: std("#a4937f", { roughness: 0.5, envMapIntensity: 0.6 }),
    innerWall: std("#eae6de", { roughness: 0.92 }),
    fabric: std("#3f4347", { roughness: 1 }),
    rug: std("#8b8880", { roughness: 1 }),
    lamp: std("#f6f2ea", {
      emissive: new THREE.Color("#ffd9a0"),
      emissiveIntensity: 0.4,
      roughness: 0.4,
    }),
    lounger: std("#e8e5df", { roughness: 0.8 }),
    planter: std("#3a3e40", { roughness: 0.65, metalness: 0.35 }),
    foliage: std("#6f7d66", { roughness: 0.95, flatShading: true }),
    // --- surroundings
    trunk: std("#4a453f", { roughness: 1 }),
    leaf: std("#ffffff", { flatShading: true, roughness: 0.92 }),
    roofTop: std("#8e8b85", { roughness: 1 }),
    wall: std("#e6e2da", { roughness: 0.95 }),
    win: new THREE.MeshStandardMaterial({
      map: winMap,
      emissiveMap: winEmissive,
      emissive: new THREE.Color("#ffffff"),
      emissiveIntensity: 0,
      roughness: 0.75,
      envMapIntensity: 0.5,
    }),
    court: new THREE.MeshStandardMaterial({
      map: makeCourtTexture(),
      roughness: 0.85,
    }),
  };
}
type Mats = ReturnType<typeof createMaterials>;

/** material → photographic source → tiling density (tiles per world/4 units) */
const PBR_ASSIGNMENTS: [keyof Mats, PBRKey, number][] = [
  ["stucco", "stucco", 1.5],
  ["innerWall", "stucco", 2],
  ["wall", "stucco", 1.6],
  ["charcoal", "concrete", 1],
  ["roofTop", "concrete", 1],
  ["concrete", "concrete", 1],
  ["deck", "stone", 1.4],
  ["paving", "stone", 1.4],
  ["path", "stone", 2],
  ["coping", "stone", 2],
  ["stone", "stone", 1.6],
  ["floor", "wood", 2],
  ["wood", "wood", 2.5],
  ["lawn", "grass", 3],
];

function attachPBR(mats: Mats, pbr: Partial<Record<PBRKey, PBRSet>>) {
  for (const [matKey, srcKey, repeat] of PBR_ASSIGNMENTS) {
    const mat = mats[matKey] as THREE.MeshStandardMaterial | undefined;
    const set = pbr[srcKey];
    if (!mat || !set) continue;
    for (const [slot, tex] of Object.entries(set) as [string, THREE.Texture][]) {
      const t = tex.clone();
      t.wrapS = t.wrapT = THREE.RepeatWrapping;
      t.repeat.set(repeat, repeat);
      t.anisotropy = 8;
      t.needsUpdate = true;
      (mat as unknown as Record<string, THREE.Texture | null>)[slot] = t;
    }
    mat.bumpMap = null; // the derived normal map replaces it
    mat.needsUpdate = true;
  }
}

/* ------------------------------------------------------------------ */
/* Animation wrappers                                                  */
/* ------------------------------------------------------------------ */

function Rise({
  anim,
  delay = 0,
  from = -8,
  children,
}: {
  anim: AnimRef;
  delay?: number;
  from?: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const t = clamp01((anim.current.intro - delay) / 0.45);
    g.position.y = (1 - easeOutCubic(t)) * from;
    g.visible = t > 0;
  });
  return (
    <group ref={ref} position-y={from} visible={false}>
      {children}
    </group>
  );
}

function Explode({
  anim,
  lift,
  children,
}: {
  anim: AnimRef;
  lift: number;
  children: ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (ref.current) ref.current.position.y = anim.current.explode * lift;
  });
  return <group ref={ref}>{children}</group>;
}

/** Glazing bar grid in front of a pane — turns a flat sheet into a window. */
function Mullions({
  width,
  height,
  cols,
  rows,
  pos,
  mat,
  depth = 0.07,
}: {
  width: number;
  height: number;
  cols: number;
  rows: number;
  pos: Vec3;
  mat: THREE.Material;
  depth?: number;
}) {
  const bars: ReactNode[] = [];
  for (let i = 1; i < cols; i++) {
    bars.push(
      <Box
        key={`v${i}`}
        size={[0.06, height, depth]}
        pos={[-width / 2 + (width / cols) * i, 0, 0]}
        mat={mat}
        cast={false}
        uv={0.2}
      />,
    );
  }
  for (let j = 1; j < rows; j++) {
    bars.push(
      <Box
        key={`h${j}`}
        size={[width, 0.06, depth]}
        pos={[0, -height / 2 + (height / rows) * j, 0]}
        mat={mat}
        cast={false}
        uv={0.2}
      />,
    );
  }
  const t = 0.09; // frame member thickness
  return (
    <group position={pos}>
      {/* Perimeter reveal only — a filled plate here would black out the room. */}
      <Box size={[width, t, depth]} pos={[0, height / 2 - t / 2, 0]} mat={mat} cast={false} uv={0.2} />
      <Box size={[width, t, depth]} pos={[0, -height / 2 + t / 2, 0]} mat={mat} cast={false} uv={0.2} />
      <Box size={[t, height, depth]} pos={[-width / 2 + t / 2, 0, 0]} mat={mat} cast={false} uv={0.2} />
      <Box size={[t, height, depth]} pos={[width / 2 - t / 2, 0, 0]} mat={mat} cast={false} uv={0.2} />
      {bars}
    </group>
  );
}

function Bollard({ pos, mat, glow }: { pos: Vec3; mat: THREE.Material; glow: THREE.Material }) {
  return (
    <group position={pos}>
      <mesh castShadow material={mat}>
        <cylinderGeometry args={[0.045, 0.055, 0.8, 10]} />
      </mesh>
      <mesh position={[0, 0.45, 0]} material={glow}>
        <cylinderGeometry args={[0.075, 0.075, 0.14, 12]} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* The villa                                                           */
/* ------------------------------------------------------------------ */

/**
 * The residence, built to the Villas De Paradis specification seen across
 * their own renders: three storeys on pilotis with open parking below, a
 * white rendered body with charcoal accent volumes, recessed balconies with
 * burnt terracotta back walls, frameless glass balustrades, tall dark-framed
 * glazing, horizontal louvre screens and a cantilevered flat roof.
 */
function Villa({ anim, mats }: { anim: AnimRef; mats: Mats }) {
  /* Levels: pilotis 0–3.5 · level 1 3.7–6.9 · level 2 6.9–10.3 · roof to 10.75 */
  const GF_T = 3.5;
  const L1_F = 3.7;
  const L1_T = 6.9;
  const L2_T = 10.3;
  const H1 = L1_T - L1_F;
  const H2 = L2_T - L1_T;

  const bollards: Vec3[] = [
    [6.6, 0.4, 11],
    [6.6, 0.4, 13.6],
    [9.4, 0.4, 11],
    [9.4, 0.4, 13.6],
  ];

  /** Horizontal louvre screen — the white slatted shading panels. */
  const louvreBay = (x: number, z: number, w: number, y0: number, h: number, n = 11) =>
    Array.from({ length: n }, (_, i) => (
      <Box
        key={`lv${i}`}
        size={[w, (h / n) * 0.42, 0.06]}
        pos={[x, y0 + (h / (n - 1)) * i, z]}
        mat={mats.slab}
        cast={false}
      />
    ));

  return (
    <group>
      {/* ---------------- Site: lawn, forecourt, driveway ---------------- */}
      <Rise anim={anim} delay={0} from={-1.2}>
        <mesh
          rotation-x={-Math.PI / 2}
          position={[0, 0.235, 1]}
          material={mats.contactMat}
          renderOrder={1}
        >
          <planeGeometry args={[46, 42]} />
        </mesh>
        <Box size={[34, 0.2, 30.8]} pos={[0, 0.1, 3.1]} mat={mats.lawn} cast={false} />
        {/* interlocked forecourt + driveway */}
        <Box size={[17, 0.07, 13]} pos={[-0.5, 0.2, 1.2]} mat={mats.paving} cast={false} />
        <Box size={[3.4, 0.05, 9.7]} pos={[6.8, 0.225, 13.9]} mat={mats.path} cast={false} />
        {/* clipped hedges along the street edge */}
        {[
          [-8.6, 8.4],
          [-8.6, 11.6],
          [7.6, 8.4],
          [7.6, 11.6],
        ].map(([x, z], i) => (
          <Box key={`h${i}`} size={[1.6, 0.7, 1.6]} pos={[x, 0.5, z]} mat={mats.foliage} radius={0.12} />
        ))}
        {/* street lamps */}
        {[
          [-9.6, 6.4],
          [9.6, 6.4],
        ].map(([x, z], i) => (
          <group key={`sl${i}`} position={[x, 0.3, z]}>
            <mesh castShadow material={mats.metal}>
              <cylinderGeometry args={[0.07, 0.1, 3.4, 8]} />
            </mesh>
            <mesh position={[0, 1.78, 0]} material={mats.lamp}>
              <boxGeometry args={[0.44, 0.16, 0.44]} />
            </mesh>
          </group>
        ))}
      </Rise>

      {/* ---------------- Compound wall + gate ---------------- */}
      <Rise anim={anim} delay={0.06} from={-3}>
        <Box size={[21.7, 1.4, 0.3]} pos={[-6.15, 0.9, 18.6]} mat={mats.wall} />
        <Box size={[8.7, 1.4, 0.3]} pos={[12.65, 0.9, 18.6]} mat={mats.wall} />
        <Box size={[0.3, 1.4, 30.9]} pos={[-17, 0.9, 3.15]} mat={mats.wall} />
        <Box size={[0.3, 1.4, 30.9]} pos={[17, 0.9, 3.15]} mat={mats.wall} />
        <Box size={[34.3, 1.4, 0.3]} pos={[0, 0.9, -12.2]} mat={mats.wall} />
        <Box size={[0.6, 2.3, 0.6]} pos={[4.9, 1.35, 18.6]} mat={mats.stone} radius={0.05} />
        <Box size={[0.6, 2.3, 0.6]} pos={[8.1, 1.35, 18.6]} mat={mats.stone} radius={0.05} />
        {[4.9, 8.1].map((x) => (
          <group key={x} position={[x, 2.6, 18.6]}>
            <mesh castShadow material={mats.metal}>
              <cylinderGeometry args={[0.16, 0.13, 0.14, 14]} />
            </mesh>
            <mesh position={[0, -0.1, 0]} material={mats.lamp}>
              <sphereGeometry args={[0.085, 14, 12]} />
            </mesh>
          </group>
        ))}
        {bollards.map((b, i) => (
          <Bollard key={i} pos={b} mat={mats.metal} glow={mats.lamp} />
        ))}
      </Rise>

      {/* ---------------- Ground: pilotis + open parking ---------------- */}
      <Rise anim={anim} delay={0.2} from={-6}>
        {/* structural columns */}
        {[
          [-6.6, 4.0],
          [-2.4, 4.0],
          [1.8, 4.0],
          [5.8, 4.0],
          [-6.6, -0.6],
          [5.8, -0.6],
          [-6.6, -3.6],
          [5.8, -3.6],
        ].map(([x, z], i) => (
          <Box
            key={`c${i}`}
            size={[0.55, GF_T, 0.55]}
            pos={[x, GF_T / 2, z]}
            mat={mats.slab}
            radius={0.05}
          />
        ))}
        {/* enclosed service core */}
        <Box size={[3.2, GF_T, 2.8]} pos={[-5.6, GF_T / 2, -2.8]} mat={mats.charcoal} radius={0.05} />
        {/* rear enclosure */}
        <Box size={[14.4, GF_T, 0.3]} pos={[-0.5, GF_T / 2, -4.35]} mat={mats.charcoal} />
        {/* level 1 floor slab */}
        <Box size={[14.4, 0.35, 9.2]} pos={[-0.5, L1_F - 0.175, -0.1]} mat={mats.slab} radius={0.05} />
        {/* paved carport under the building */}
        <Box size={[13.6, 0.05, 8.6]} pos={[-0.5, 0.16, -0.1]} mat={mats.paving} cast={false} />
      </Rise>

      {/* ---------------- Level 1 ---------------- */}
      <Rise anim={anim} delay={0.3} from={-8}>
        <Explode anim={anim} lift={2}>
          <Box size={[14.4, H1, 0.3]} pos={[-0.5, L1_F + H1 / 2, -4.35]} mat={mats.stucco} radius={0.04} />
          <Box size={[0.3, H1, 9.2]} pos={[-7.55, L1_F + H1 / 2, -0.1]} mat={mats.stucco} radius={0.04} />
          <Box size={[0.3, H1, 9.2]} pos={[6.55, L1_F + H1 / 2, -0.1]} mat={mats.stucco} radius={0.04} />

          {/* front: left pier */}
          <Box size={[0.9, H1, 0.3]} pos={[-7.1, L1_F + H1 / 2, 4.45]} mat={mats.stucco} radius={0.04} />

          {/* recessed balcony — burnt terracotta back wall */}
          <Box size={[5.4, H1, 0.25]} pos={[-3.9, L1_F + H1 / 2, 2.6]} mat={mats.terracotta} radius={0.03} />
          <Box size={[0.3, H1, 1.85]} pos={[-6.4, L1_F + H1 / 2, 3.5]} mat={mats.stucco} radius={0.03} />
          <Box size={[0.3, H1, 1.85]} pos={[-1.4, L1_F + H1 / 2, 3.5]} mat={mats.stucco} radius={0.03} />
          <Box size={[5.4, 0.1, 1.85]} pos={[-3.9, L1_F + 0.05, 3.5]} mat={mats.slab} cast={false} />
          <Box size={[5.4, 2.4, 0.1]} pos={[-3.9, L1_F + 1.6, 2.75]} mat={mats.glass} cast={false} />
          {/* frameless glass balustrade */}
          <Box size={[5.4, 1.0, 0.04]} pos={[-3.9, L1_F + 0.6, 4.4]} mat={mats.rail} cast={false} />
          <Box size={[5.4, 0.07, 0.1]} pos={[-3.9, L1_F + 1.12, 4.4]} mat={mats.metal} cast={false} />
          {/* balcony planter */}
          <Box size={[1.2, 0.5, 0.5]} pos={[-5.6, L1_F + 0.3, 4.15]} mat={mats.planter} radius={0.06} />
          <mesh position={[-5.6, L1_F + 0.72, 4.15]} castShadow material={mats.foliage}>
            <icosahedronGeometry args={[0.4, 1]} />
          </mesh>

          {/* interior */}
          <Box size={[14.2, 0.1, 8.6]} pos={[-0.5, L1_F + 0.06, -0.1]} mat={mats.floor} cast={false} />
          <Box size={[14.2, 2.9, 0.12]} pos={[-0.5, L1_F + 1.6, -4.1]} mat={mats.innerWall} cast={false} />
          <Box size={[3.6, 0.75, 1.3]} pos={[-4.4, L1_F + 0.5, 1.1]} mat={mats.fabric} cast={false} radius={0.12} />

          {/* pier between balcony and louvre bay */}
          <Box size={[1.4, H1, 0.3]} pos={[-0.5, L1_F + H1 / 2, 4.45]} mat={mats.stucco} radius={0.04} />

          {/* louvre screen bay */}
          <Box size={[2.4, H1, 0.3]} pos={[1.9, L1_F + H1 / 2, 4.45]} mat={mats.stucco} radius={0.04} />
          {louvreBay(1.9, 4.62, 2.2, L1_F + 0.4, 2.5, 11)}

          {/* glazed window opening */}
          <Box size={[3.9, 0.55, 0.3]} pos={[4.6, L1_T - 0.275, 4.45]} mat={mats.stucco} />
          <Box size={[3.9, 0.4, 0.3]} pos={[4.6, L1_F + 0.2, 4.45]} mat={mats.stucco} />
          <Box size={[3.9, 2.3, 0.1]} pos={[4.6, L1_F + 1.55, 4.45]} mat={mats.glass} cast={false} />
          <Mullions width={3.9} height={2.3} cols={3} rows={2} pos={[4.6, L1_F + 1.55, 4.5]} mat={mats.frame} />
        </Explode>
      </Rise>

      {/* ---------------- Level 2 ---------------- */}
      <Rise anim={anim} delay={0.4} from={-10}>
        <Explode anim={anim} lift={4.2}>
          <Box size={[14.4, H2, 0.3]} pos={[-0.5, L1_T + H2 / 2, -4.35]} mat={mats.stucco} radius={0.04} />
          <Box size={[0.3, H2, 9.0]} pos={[-7.55, L1_T + H2 / 2, -0.2]} mat={mats.stucco} radius={0.04} />
          <Box size={[0.3, H2, 9.0]} pos={[6.55, L1_T + H2 / 2, -0.2]} mat={mats.stucco} radius={0.04} />

          {/* signature charcoal accent volume */}
          <Box size={[2.2, H2, 0.7]} pos={[-6.4, L1_T + H2 / 2, 4.5]} mat={mats.charcoal} radius={0.05} />

          {/* front: glazed window opening on the left */}
          <Box size={[4.2, 0.55, 0.3]} pos={[-4.2, L2_T - 0.275, 4.15]} mat={mats.stucco} />
          <Box size={[4.2, 0.4, 0.3]} pos={[-4.2, L1_T + 0.2, 4.15]} mat={mats.stucco} />
          <Box size={[4.2, 2.45, 0.1]} pos={[-4.2, L1_T + 1.62, 4.15]} mat={mats.glass} cast={false} />
          <Mullions width={4.2} height={2.45} cols={3} rows={2} pos={[-4.2, L1_T + 1.62, 4.2]} mat={mats.frame} />

          {/* recessed balcony on the right — terracotta back wall */}
          <Box size={[4.6, H2, 0.25]} pos={[3.8, L1_T + H2 / 2, 2.4]} mat={mats.terracotta} radius={0.03} />
          <Box size={[0.3, H2, 1.75]} pos={[1.5, L1_T + H2 / 2, 3.3]} mat={mats.stucco} radius={0.03} />
          <Box size={[0.3, H2, 1.75]} pos={[6.1, L1_T + H2 / 2, 3.3]} mat={mats.stucco} radius={0.03} />
          <Box size={[4.6, 0.1, 1.75]} pos={[3.8, L1_T + 0.05, 3.3]} mat={mats.slab} cast={false} />
          <Box size={[4.6, 2.3, 0.1]} pos={[3.8, L1_T + 1.5, 2.55]} mat={mats.glass} cast={false} />
          <Box size={[4.6, 1.0, 0.04]} pos={[3.8, L1_T + 0.6, 4.1]} mat={mats.rail} cast={false} />
          <Box size={[4.6, 0.07, 0.1]} pos={[3.8, L1_T + 1.12, 4.1]} mat={mats.metal} cast={false} />
          <Box size={[1.2, 0.5, 0.5]} pos={[5.3, L1_T + 0.3, 3.85]} mat={mats.planter} radius={0.06} />
          <mesh position={[5.3, L1_T + 0.72, 3.85]} castShadow material={mats.foliage}>
            <icosahedronGeometry args={[0.4, 1]} />
          </mesh>

          {/* level 2 interior */}
          <Box size={[14.2, 0.1, 8.6]} pos={[-0.5, L1_T + 0.06, -0.2]} mat={mats.floor} cast={false} />
          <Box size={[14.2, 3.1, 0.12]} pos={[-0.5, L1_T + 1.7, -4.1]} mat={mats.innerWall} cast={false} />
          <Box size={[3.4, 0.7, 1.6]} pos={[-4.2, L1_T + 0.45, -1.2]} mat={mats.fabric} cast={false} radius={0.12} />
        </Explode>
      </Rise>

      {/* ---------------- Cantilevered flat roof ---------------- */}
      <Rise anim={anim} delay={0.52} from={-12}>
        <Explode anim={anim} lift={7.6}>
          <Box size={[16, 0.45, 11.2]} pos={[-0.5, L2_T + 0.225, -0.2]} mat={mats.slab} radius={0.06} />
          {/* thin fascia lip along the street edge */}
          <Box size={[16, 0.18, 0.35]} pos={[-0.5, L2_T - 0.06, 5.35]} mat={mats.slab} />
          {/* rear parapet */}
          <Box size={[16, 0.4, 0.25]} pos={[-0.5, L2_T + 0.6, -5.6]} mat={mats.slab} />
        </Explode>
      </Rise>
    </group>
  );
}

function makeTrees() {
  const rnd = mulberry32(42);
  const out: { x: number; z: number; s: number; c: number; y: number }[] = [];

  const rig = buildCameraRig();
  const flight: THREE.Vector3[] = [];
  for (const scale of [1, 1.3, 2, 2.7]) {
    for (let p = 0; p <= 0.8; p += 0.02) {
      const u = keyU(p);
      const pos = rig.pos.getPoint(u);
      const tgt = rig.tgt.getPoint(u);
      flight.push(pos.sub(tgt).multiplyScalar(scale).add(tgt));
    }
  }
  const nearCamera = (x: number, z: number) =>
    flight.some((c) => c.y < 16 && Math.hypot(c.x - x, c.z - z) < 10);

  const zones: [number, number, number, number][] = [
    [-16, -10.5, -11, 5],
    [9.5, 15.5, -11, 3],
    [-16, 16, -11.5, -6.8],
  ];
  let guard = 0;
  while (out.length < 22 && guard++ < 800) {
    const [x0, x1, z0, z1] = zones[Math.floor(rnd() * zones.length)];
    const x = x0 + rnd() * (x1 - x0);
    const z = z0 + rnd() * (z1 - z0);
    if (nearCamera(x, z)) continue;
    out.push({ x, z, s: 0.75 + rnd() * 0.55, c: rnd(), y: 0.2 });
  }
  guard = 0;
  let n = 0;
  while (n < 90 && guard++ < 3000) {
    const ang = rnd() * Math.PI * 2;
    const r = 22 + rnd() * 62;
    const x = Math.cos(ang) * r;
    const z = Math.sin(ang) * r;
    if (Math.abs(x) < 21 && z > -17 && z < 22) continue;
    if (z > 19 && z < 31) continue;
    if (x > -33 && x < -17 && z > -8 && z < 14) continue;
    if (nearCamera(x, z)) continue;
    if (
      BLOCKS.some(
        ([bx, bz, bw, , bd]) =>
          Math.abs(x - bx) < bw / 2 + 3 && Math.abs(z - bz) < bd / 2 + 3,
      )
    )
      continue;
    out.push({ x, z, s: 1 + rnd() * 1.1, c: rnd(), y: 0 });
    n++;
  }
  return out;
}

function Trees({ anim, mats }: { anim: AnimRef; mats: Mats }) {
  const trunks = useRef<THREE.InstancedMesh>(null);
  const leaves = useRef<THREE.InstancedMesh>(null);
  const data = useMemo(() => makeTrees(), []);
  useLayoutEffect(() => {
    const o = new THREE.Object3D();
    const col = new THREE.Color();
    const palette = ["#5f6b58", "#6c7a62", "#545f4d", "#74826a"];
    data.forEach((t, i) => {
      o.position.set(t.x, t.y + 0.8 * t.s, t.z);
      o.scale.set(t.s, t.s, t.s);
      o.rotation.set(0, 0, 0);
      o.updateMatrix();
      trunks.current?.setMatrixAt(i, o.matrix);
      const r = t.s * 1.7;
      o.position.set(t.x, t.y + 1.6 * t.s + r * 0.55, t.z);
      o.scale.set(r, r * (0.9 + t.c * 0.35), r);
      o.rotation.set(0, t.c * 6, 0);
      o.updateMatrix();
      leaves.current?.setMatrixAt(i, o.matrix);
      col.set(palette[Math.floor(t.c * palette.length) % palette.length]);
      col.offsetHSL(0, 0, (t.c - 0.5) * 0.06);
      leaves.current?.setColorAt(i, col);
    });
    if (trunks.current) trunks.current.instanceMatrix.needsUpdate = true;
    if (leaves.current) {
      leaves.current.instanceMatrix.needsUpdate = true;
      if (leaves.current.instanceColor) leaves.current.instanceColor.needsUpdate = true;
    }
  }, [data]);

  const sway = useRef<THREE.Group>(null);
  useFrame((st) => {
    if (!sway.current) return;
    const t = st.clock.elapsedTime;
    sway.current.rotation.z = Math.sin(t * 0.55) * 0.012;
    sway.current.rotation.x = Math.cos(t * 0.42) * 0.01;
  });

  return (
    <Rise anim={anim} delay={0.3} from={-6}>
      <group ref={sway}>
        <instancedMesh
          ref={trunks}
          args={[undefined, undefined, data.length]}
          castShadow
          material={mats.trunk}
        >
          <cylinderGeometry args={[0.14, 0.2, 1.6, 6]} />
        </instancedMesh>
        <instancedMesh
          ref={leaves}
          args={[undefined, undefined, data.length]}
          castShadow
          receiveShadow
          material={mats.leaf}
        >
          <icosahedronGeometry args={[1, 1]} />
        </instancedMesh>
      </group>
    </Rise>
  );
}

/* ------------------------------------------------------------------ */
/* Estate                                                              */
/* ------------------------------------------------------------------ */

function Estate({ anim, mats }: { anim: AnimRef; mats: Mats }) {
  const geos = useMemo(
    () => BLOCKS.map(([, , w, h, d], i) => blockGeometry(w, h, d, i + 3)),
    [],
  );
  const matArray = useMemo(
    () => [mats.win, mats.win, mats.roofTop, mats.roofTop, mats.win, mats.win],
    [mats],
  );
  return (
    <group>
      {BLOCKS.map(([x, z, , h], i) => (
        <Rise key={i} anim={anim} delay={0.05 + (i % 8) * 0.06} from={-(h + 3)}>
          <mesh geometry={geos[i]} material={matArray} position={[x, h / 2, z]} />
        </Rise>
      ))}
      <Rise anim={anim} delay={0.1} from={-1}>
        <Box size={[600, 0.04, 8]} pos={[0, 0.02, 25]} mat={mats.road} cast={false} />
        <Box size={[12.5, 0.03, 21.5]} pos={[-25, 0.02, 3]} mat={mats.paving} cast={false} />
        <mesh position={[-25, 0.06, 3]} rotation-x={-Math.PI / 2} material={mats.court} receiveShadow>
          <planeGeometry args={[11, 20]} />
        </mesh>
      </Rise>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Sky, environment and light rig                                      */
/* ------------------------------------------------------------------ */

const SKY_VERT = /* glsl */ `
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const SKY_FRAG = /* glsl */ `
  uniform vec3 uTop;
  uniform vec3 uHorizon;
  uniform vec3 uSunDir;
  uniform vec3 uSunColor;
  uniform float uGlow;
  uniform float uTime;
  varying vec3 vDir;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float vnoise(vec2 p) {
    vec2 i = floor(p); vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }
  float fbm(vec2 p) {
    float v = 0.0; float a = 0.5;
    for (int i = 0; i < 5; i++) { v += a * vnoise(p); p *= 2.03; a *= 0.5; }
    return v;
  }

  void main() {
    vec3 d = normalize(vDir);
    float h = clamp(d.y, 0.0, 1.0);
    float k = smoothstep(0.0, 0.16, h);
    vec3 col = mix(uHorizon, uTop, k);

    // Drifting cloud field, only above the horizon haze.
    vec2 cuv = vec2(atan(d.z, d.x) * 1.35, d.y * 3.4);
    float cl = fbm(cuv * 1.7 + vec2(uTime * 0.004, uTime * 0.0012));
    float cmask = smoothstep(0.10, 0.5, d.y) * smoothstep(0.44, 0.78, cl);
    vec3 cloudCol = mix(uHorizon, vec3(1.0), 0.72);
    col = mix(col, cloudCol, cmask * 0.72);

    float s = max(dot(d, uSunDir), 0.0);
    col += uSunColor * (pow(s, 5.0) * 0.26 + pow(s, 60.0) * 0.5 + pow(s, 1200.0) * 2.2) * uGlow;
    gl_FragColor = vec4(col, 1.0);
    #include <colorspace_fragment>
  }
`;

function Rig({ anim, mats }: { anim: AnimRef; mats: Mats }) {
  const { camera, scene, size, gl } = useThree();
  const hemi = useRef<THREE.HemisphereLight>(null);
  const sun = useRef<THREE.DirectionalLight>(null);
  const fill = useRef<THREE.DirectionalLight>(null);
  const rim = useRef<THREE.DirectionalLight>(null);
  const amb = useRef<THREE.AmbientLight>(null);
  const poolL = useRef<THREE.PointLight>(null);
  const lowerL = useRef<THREE.PointLight>(null);
  const upperL = useRef<THREE.PointLight>(null);
  const gateL = useRef<THREE.PointLight>(null);
  const skyGroup = useRef<THREE.Group>(null);
  const starsMat = useRef<THREE.PointsMaterial>(null);
  const groundMat = useRef<THREE.MeshStandardMaterial>(null);
  const mountedAt = useRef(0);
  const lastEnvTod = useRef(-1);

  const rig = useMemo(() => buildCameraRig(), []);
  const S = useMemo(
    () => ({
      sky: createSkyState(),
      pos: new THREE.Vector3(),
      tgt: new THREE.Vector3(),
      fwd: new THREE.Vector3(),
      right: new THREE.Vector3(),
      camUp: new THREE.Vector3(),
      up: new THREE.Vector3(0, 1, 0),
      sunDir: new THREE.Vector3(),
      px: 0,
      py: 0,
    }),
    [],
  );
  const uniforms = useMemo(
    () => ({
      uTop: { value: new THREE.Color() },
      uHorizon: { value: new THREE.Color() },
      uSunDir: { value: new THREE.Vector3(0, 1, 0) },
      uSunColor: { value: new THREE.Color() },
      uGlow: { value: 1 },
      uTime: { value: 0 },
    }),
    [],
  );

  const env = useMemo(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 256;
    const tex = new THREE.CanvasTexture(canvas);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return {
      canvas,
      tex,
      target: null as THREE.WebGLRenderTarget | null,
      pmrem: new THREE.PMREMGenerator(gl),
    };
  }, [gl]);

  useLayoutEffect(
    () => () => {
      env.target?.dispose();
      env.tex.dispose();
      env.pmrem.dispose();
    },
    [env],
  );

  const stars = useMemo(() => {
    const rnd = mulberry32(5);
    const arr = new Float32Array(900 * 3);
    for (let i = 0; i < 900; i++) {
      const th = rnd() * Math.PI * 2;
      const y = 0.06 + rnd() * 0.94;
      const r = Math.sqrt(1 - y * y);
      arr[i * 3] = Math.cos(th) * r * 450;
      arr[i * 3 + 1] = y * 450;
      arr[i * 3 + 2] = Math.sin(th) * r * 450;
    }
    return arr;
  }, []);

  useLayoutEffect(() => {
    mountedAt.current = performance.now();
  }, []);

  useLayoutEffect(() => {
    const onMove = (e: PointerEvent) => {
      S.px = (e.clientX / window.innerWidth) * 2 - 1;
      S.py = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [S]);

  useFrame((st, dtRaw) => {
    const dt = Math.min(dtRaw, 0.05);
    const a = anim.current;
    a.p = sceneStore.progress;
    a.sp = THREE.MathUtils.damp(a.sp, a.p, 4.5, dt);
    const p = a.sp;

    const tod = pw(p, TOD_KEYS);
    sampleSky(tod, S.sky);
    const n = S.sky.night;
    a.night = n;
    a.explode = smooth(clamp01(pw(p, EXPLODE_KEYS)));
    const introStart = Math.max(sceneStore.readyAt, mountedAt.current);
    a.intro = sceneStore.ready ? clamp01((performance.now() - introStart) / 3600) : 0;

    const aspect = size.width / size.height;
    const distScale =
      (aspect < 1.3 ? 1 + (1.3 - aspect) * 1.3 : 1) * (1 + (1 - easeOutCubic(a.intro)) * 0.3);
    const wide = clamp01((aspect - 0.9) / 0.7);
    const u = keyU(p);
    rig.pos.getPoint(u, S.pos);
    rig.tgt.getPoint(u, S.tgt);
    S.pos.sub(S.tgt).multiplyScalar(distScale).add(S.tgt);
    S.fwd.copy(S.tgt).sub(S.pos);
    const dist = S.fwd.length();
    S.fwd.normalize();
    S.right.crossVectors(S.fwd, S.up).normalize();
    S.camUp.crossVectors(S.right, S.fwd).normalize();
    const shiftW = shiftAt(p) * dist * 0.2 * wide;
    const liftW = (1 - wide) * dist * 0.13 * (1 - clamp01((p - 0.78) / 0.12));
    const par = dist * 0.018;
    const t = st.clock.elapsedTime;
    S.pos.addScaledVector(S.right, -shiftW + S.px * par + Math.sin(t * 0.2) * 0.25);
    S.tgt.addScaledVector(S.right, -shiftW);
    S.tgt.addScaledVector(S.camUp, -liftW);
    S.pos.y += S.py * par * 0.6 + Math.sin(t * 0.27) * 0.12;
    S.pos.y = Math.max(S.pos.y, 1.15);
    camera.position.copy(S.pos);
    camera.lookAt(S.tgt);

    const aSun = Math.PI * (0.06 + 0.88 * clamp01(tod / 0.7));
    S.sunDir.set(Math.cos(aSun) * 0.9, Math.sin(aSun) + 0.05, 0.4).normalize();
    if (sun.current) {
      sun.current.position.copy(S.sunDir).multiplyScalar(70);
      sun.current.color.copy(S.sky.sun);
      sun.current.intensity = S.sky.sunI;
    }
    if (fill.current) {
      fill.current.position.set(-S.sunDir.x * 60, 28, -S.sunDir.z * 40 - 30);
      fill.current.color.copy(S.sky.ambient);
      fill.current.intensity = S.sky.ambI * 0.85;
    }
    if (rim.current) {
      rim.current.position.set(-26, 18, -34);
      rim.current.intensity = S.sky.ambI * 0.5;
      rim.current.color.copy(S.sky.ambient);
    }
    if (amb.current) amb.current.intensity = 0.1 + n * 0.35;
    if (hemi.current) {
      hemi.current.color.copy(S.sky.ambient);
      hemi.current.groundColor.copy(S.sky.ground);
      hemi.current.intensity = S.sky.ambI * 0.68;
    }

    if (skyGroup.current) skyGroup.current.position.copy(camera.position);
    uniforms.uTop.value.copy(S.sky.top);
    uniforms.uHorizon.value.copy(S.sky.horizon);
    uniforms.uSunDir.value.copy(S.sunDir);
    uniforms.uSunColor.value.copy(S.sky.sun);
    uniforms.uGlow.value = 1 - n * 0.9;
    uniforms.uTime.value = t;
    if (starsMat.current) starsMat.current.opacity = clamp01((n - 0.55) * 2.2);

    if (Math.abs(tod - lastEnvTod.current) > 0.035 || !env.target) {
      lastEnvTod.current = tod;
      drawSkyEquirect(env.canvas, S.sky, S.sunDir, 1 - n * 0.85);
      drawClouds(env.canvas, 12, 0.5, 1);
      env.tex.needsUpdate = true;
      env.target?.dispose();
      env.target = env.pmrem.fromEquirectangular(env.tex);
      scene.environment = env.target.texture;
    }

    const fog = scene.fog as THREE.Fog | null;
    if (fog) {
      fog.color.copy(S.sky.horizon).lerp(S.sky.top, 0.55);
      fog.near = 45 * distScale;
      fog.far = 230 * distScale;
    }
    if (groundMat.current) {
      groundMat.current.color.copy(S.sky.ground).lerp(new THREE.Color("#7d8a72"), 0.45);
    }

    mats.glass.emissiveIntensity = 0.35 + n * 2.4;
    mats.water.emissiveIntensity = 0.14 + n * 2.4;
    mats.lamp.emissiveIntensity = 0.5 + n * 5.4;
    mats.win.emissiveIntensity = 0.06 + n * 2.2;
    mats.innerWall.emissiveIntensity = 0.16 + n * 0.6;
    if (poolL.current) poolL.current.intensity = n * 70;
    if (lowerL.current) lowerL.current.intensity = 14 + n * 70;
    if (upperL.current) upperL.current.intensity = 14 + n * 70;
    if (gateL.current) gateL.current.intensity = 5 + n * 45;

    const wm = mats.water;
    if (wm.normalMap) {
      wm.normalMap.offset.x = t * 0.014;
      wm.normalMap.offset.y = t * 0.009;
    }
  });

  return (
    <>
      <fog attach="fog" args={["#e8e6e2", 45, 230]} />
      <hemisphereLight ref={hemi} />
      <directionalLight
        ref={sun}
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-radius={6}
        shadow-camera-left={-30}
        shadow-camera-right={30}
        shadow-camera-top={30}
        shadow-camera-bottom={-30}
        shadow-camera-near={1}
        shadow-camera-far={160}
        shadow-bias={-0.0004}
        shadow-normalBias={0.045}
      />
      <directionalLight ref={fill} />
      <directionalLight ref={rim} />
      <ambientLight ref={amb} intensity={0.12} />
      <pointLight ref={poolL} position={[-3, 1.3, 7.4]} color="#dfeef2" distance={16} decay={2} />
      <pointLight ref={lowerL} position={[-1, 2.4, 1]} color="#ffd2a1" distance={14} decay={2} />
      <pointLight ref={upperL} position={[1.3, 5.3, 0.8]} color="#ffd2a1" distance={14} decay={2} />
      <pointLight ref={gateL} position={[6.5, 2.6, 18.4]} color="#ffe0b8" distance={12} decay={2} />

      <group ref={skyGroup}>
        <mesh renderOrder={-2} frustumCulled={false}>
          <sphereGeometry args={[500, 48, 24]} />
          <shaderMaterial
            side={THREE.BackSide}
            depthWrite={false}
            uniforms={uniforms}
            vertexShader={SKY_VERT}
            fragmentShader={SKY_FRAG}
          />
        </mesh>
        <points frustumCulled={false} renderOrder={-1}>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[stars, 3]} />
          </bufferGeometry>
          <pointsMaterial
            ref={starsMat}
            color="#ffffff"
            size={1.7}
            sizeAttenuation={false}
            transparent
            opacity={0}
            depthWrite={false}
            fog={false}
          />
        </points>
      </group>

      <mesh rotation-x={-Math.PI / 2} position-y={-0.01} receiveShadow>
        <circleGeometry args={[700, 48]} />
        <meshStandardMaterial ref={groundMat} color="#7d8a72" roughness={1} />
      </mesh>
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Cinematic grade                                                     */
/* ------------------------------------------------------------------ */

const CA_OFFSET = new THREE.Vector2(0.0008, 0.0005);

/**
 * Grade quality tier. N8AO + DoF are the expensive passes; on a device that
 * can't hold a reasonable frame rate we drop them and keep the colour science,
 * which still looks substantially better than no post-processing at all.
 */
function useQualityTier() {
  const [tier, setTier] = useState<"high" | "low" | null>(null);
  useEffect(() => {
    // Cheap a-priori signal: many cores + hardware concurrency suggests a
    // capable machine. We still verify with real frame timing below.
    const cores = navigator.hardwareConcurrency ?? 4;
    let frames = 0;
    let raf = 0;
    const t0 = performance.now();
    const tick = () => {
      frames++;
      if (performance.now() - t0 < 700) raf = requestAnimationFrame(tick);
      else {
        const fps = (frames / (performance.now() - t0)) * 1000;
        setTier(cores >= 6 && fps > 24 ? "high" : "low");
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return tier;
}

function Grade({ tier }: { tier: "high" | "low" | null }) {
  const heavy = tier === "high";
  return (
    /**
     * Cinematic grade. N8AO adds the contact darkening that makes geometry
     * read as physically present rather than floating; DoF gives a
     * photographic focal plane; the rest is colour science.
     */
    <EffectComposer multisampling={heavy ? 4 : 0} enableNormalPass={heavy}>
      {heavy && <N8AO aoRadius={1.8} intensity={1.5} distanceFalloff={1.2} halfRes />}
      {/* Very shallow DoF so the villa reads as the subject of a photograph.
          Kept subtle: heavy bokeh both looks wrong and costs a lot of GPU. */}
      {heavy && <DepthOfField focusDistance={0.02} focalLength={0.028} bokehScale={1.1} />}
      <Bloom
        intensity={0.5}
        luminanceThreshold={0.8}
        luminanceSmoothing={0.3}
        mipmapBlur
      />
      <HueSaturation hue={0} saturation={-0.42} />
      <ChromaticAberration offset={CA_OFFSET} radialModulation={false} modulationOffset={0} />
      <Vignette offset={0.32} darkness={0.5} />
      {/* Fine edge definition — reads as a high-end lens rather than a render. */}
      <Sharpness />
      <Noise premultiply blendFunction={BlendFunction.OVERLAY} opacity={0.04} />
      <SMAA />
    </EffectComposer>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

export default function VillaScene({ active }: { active: boolean }) {
  const tier = useQualityTier();
  const anim = useRef<Anim>({ p: 0, sp: 0, explode: 0, intro: 0, night: 0 });
  const mats = useMemo(() => createMaterials(), []);
  const [pbr, setPbr] = useState<Partial<Record<PBRKey, PBRSet>> | null>(null);

  useEffect(() => {
    let alive = true;
    loadPBR().then((r) => {
      if (alive) setPbr(r);
    });
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (pbr) attachPBR(mats, pbr);
  }, [pbr, mats]);

  return (
    <Canvas
      shadows="soft"
      dpr={[1, 2]}
      frameloop={active ? "always" : "never"}
      gl={{
        antialias: false,
        powerPreference: "high-performance",
        toneMapping: THREE.ACESFilmicToneMapping,
        toneMappingExposure: 1.62,
      }}
      camera={{ fov: 38, near: 0.5, far: 1200, position: [16, 3.4, 20] }}
    >
      <Rig anim={anim} mats={mats} />
      <Villa anim={anim} mats={mats} />
      <Trees anim={anim} mats={mats} />
      <Estate anim={anim} mats={mats} />
      <Grade tier={tier} />
    </Canvas>
  );
}
