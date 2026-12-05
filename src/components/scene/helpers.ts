import * as THREE from "three";

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const smooth = (t: number) => t * t * (3 - 2 * t);
export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

/** Piecewise-linear interpolation through [x, y] points. */
export function pw(x: number, pts: [number, number][]): number {
  if (x <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i];
    const [x1, y1] = pts[i + 1];
    if (x <= x1) return y0 + ((x - x0) / (x1 - x0)) * (y1 - y0);
  }
  return pts[pts.length - 1][1];
}

export function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ------------------------------------------------------------------ */
/* Time of day                                                         */
/* ------------------------------------------------------------------ */

export type SkyState = {
  top: THREE.Color;
  horizon: THREE.Color;
  sun: THREE.Color;
  ambient: THREE.Color;
  ground: THREE.Color;
  sunI: number;
  ambI: number;
  night: number;
};

export function createSkyState(): SkyState {
  return {
    top: new THREE.Color(),
    horizon: new THREE.Color(),
    sun: new THREE.Color(),
    ambient: new THREE.Color(),
    ground: new THREE.Color(),
    sunI: 0,
    ambI: 0,
    night: 0,
  };
}

const RAW_STOPS = [
  // dawn — brand navy-teal zenith, gold light on the horizon
  { t: 0.0, top: "#0b2b45", horizon: "#f2ddc6", sun: "#fff0dc", ambient: "#9fbcd4", ground: "#3a4a4e", sunI: 4.8, ambI: 1.3, night: 0.38 },
  // bright day
  { t: 0.33, top: "#3d8fbf", horizon: "#e8f1f4", sun: "#fff4de", ambient: "#c6dcec", ground: "#3f6449", sunI: 4.3, ambI: 1.35, night: 0 },
  // sunset
  { t: 0.66, top: "#123a55", horizon: "#f6c98d", sun: "#ffe6bd", ambient: "#b0aec2", ground: "#3d4b4e", sunI: 4.0, ambI: 1.0, night: 0.55 },
  // night
  { t: 1.0, top: "#02121c", horizon: "#0a2634", sun: "#8fb4e8", ambient: "#4a76a6", ground: "#16303a", sunI: 1.1, ambI: 1.2, night: 1 },
];

const STOPS = RAW_STOPS.map((s) => ({
  t: s.t,
  top: new THREE.Color(s.top),
  horizon: new THREE.Color(s.horizon),
  sun: new THREE.Color(s.sun),
  ambient: new THREE.Color(s.ambient),
  ground: new THREE.Color(s.ground),
  sunI: s.sunI,
  ambI: s.ambI,
  night: s.night,
}));

export function sampleSky(tod: number, out: SkyState) {
  let i = 0;
  while (i < STOPS.length - 2 && tod > STOPS[i + 1].t) i++;
  const a = STOPS[i];
  const b = STOPS[i + 1];
  const u = smooth(clamp01((tod - a.t) / (b.t - a.t)));
  out.top.copy(a.top).lerp(b.top, u);
  out.horizon.copy(a.horizon).lerp(b.horizon, u);
  out.sun.copy(a.sun).lerp(b.sun, u);
  out.ambient.copy(a.ambient).lerp(b.ambient, u);
  out.ground.copy(a.ground).lerp(b.ground, u);
  out.sunI = a.sunI + (b.sunI - a.sunI) * u;
  out.ambI = a.ambI + (b.ambI - a.ambI) * u;
  out.night = a.night + (b.night - a.night) * u;
}

/** scroll progress → time-of-day scalar (0 dawn · .33 day · .66 sunset · 1 night) */
export const TOD_KEYS: [number, number][] = [
  [0, 0],
  [0.15, 0.1],
  [0.3, 0.33],
  [0.46, 0.36],
  [0.62, 0.66],
  [0.78, 0.86],
  [1, 1],
];

/** scroll progress → exploded-view amount */
export const EXPLODE_KEYS: [number, number][] = [
  [0, 0],
  [0.17, 0],
  [0.28, 1],
  [0.4, 1],
  [0.5, 0],
  [1, 0],
];

/* ------------------------------------------------------------------ */
/* Camera path                                                         */
/* ------------------------------------------------------------------ */

type CamKey = {
  p: number;
  pos: [number, number, number];
  tgt: [number, number, number];
  /** +1 pushes the subject to the right of the frame, −1 to the left */
  shift: number;
};

export const CAM_KEYS: CamKey[] = [
  { p: 0.0, pos: [19.5, 6.2, 25], tgt: [0.5, 5.1, 0], shift: 1 },
  { p: 0.17, pos: [11, 6.4, 20.5], tgt: [0, 5.4, 0], shift: 0.9 },
  { p: 0.3, pos: [-17, 9.5, 17], tgt: [0, 7.6, 0], shift: -0.85 },
  { p: 0.45, pos: [-16.5, 9, 18], tgt: [0, 7.2, 0], shift: -0.85 },
  { p: 0.56, pos: [-27, 9.5, 22], tgt: [-9, 3.4, 5], shift: 1.1 },
  { p: 0.68, pos: [7.5, 2.9, 17], tgt: [-2.5, 1.7, 7], shift: 1.35 },
  { p: 0.82, pos: [28, 28, 42], tgt: [0, 2, -2], shift: 0 },
  { p: 1.0, pos: [6, 92, 26], tgt: [0, 0, 0], shift: 0 },
];

export function buildCameraRig() {
  return {
    pos: new THREE.CatmullRomCurve3(
      CAM_KEYS.map((k) => new THREE.Vector3(...k.pos)),
      false,
      "centripetal",
    ),
    tgt: new THREE.CatmullRomCurve3(
      CAM_KEYS.map((k) => new THREE.Vector3(...k.tgt)),
      false,
      "centripetal",
    ),
  };
}

/** Map scroll progress to the curve parameter, keeping key spacing uneven. */
export function keyU(p: number): number {
  const n = CAM_KEYS.length;
  if (p <= CAM_KEYS[0].p) return 0;
  for (let i = 0; i < n - 1; i++) {
    const a = CAM_KEYS[i].p;
    const b = CAM_KEYS[i + 1].p;
    if (p <= b) {
      // Linear within a segment keeps the camera gliding through each key
      // (the Catmull-Rom curve already provides C1 continuity).
      const f = clamp01((p - a) / (b - a));
      return (i + f) / (n - 1);
    }
  }
  return 1;
}

export function shiftAt(p: number): number {
  return pw(
    p,
    CAM_KEYS.map((k) => [k.p, k.shift] as [number, number]),
  );
}

/* ------------------------------------------------------------------ */
/* Procedural textures & geometry                                      */
/* ------------------------------------------------------------------ */

export function makeWindowTextures() {
  const size = 512;
  const cells = 8;
  const cs = size / cells;
  const wall = document.createElement("canvas");
  const emi = document.createElement("canvas");
  wall.width = wall.height = emi.width = emi.height = size;
  const w = wall.getContext("2d")!;
  const e = emi.getContext("2d")!;
  w.fillStyle = "#d9d2c3";
  w.fillRect(0, 0, size, size);
  e.fillStyle = "#000";
  e.fillRect(0, 0, size, size);
  const rnd = mulberry32(11);
  for (let cy = 0; cy < cells; cy++) {
    for (let cx = 0; cx < cells; cx++) {
      const x = cx * cs + cs * 0.18;
      const y = cy * cs + cs * 0.2;
      const ww = cs * 0.64;
      const hh = cs * 0.5;
      w.fillStyle = "#1b252a";
      w.fillRect(x, y, ww, hh);
      w.fillStyle = "#b9b1a0";
      w.fillRect(cx * cs, cy * cs + cs * 0.9, cs, cs * 0.1);
      if (rnd() > 0.42) {
        e.fillStyle = rnd() > 0.25 ? "#ffd49a" : "#c4e6ff";
        e.fillRect(x, y, ww, hh);
      }
    }
  }
  const map = new THREE.CanvasTexture(wall);
  const emissiveMap = new THREE.CanvasTexture(emi);
  for (const t of [map, emissiveMap]) {
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
  }
  return { map, emissiveMap };
}

export function makeCourtTexture() {
  const c = document.createElement("canvas");
  c.width = 280;
  c.height = 520;
  const g = c.getContext("2d")!;
  g.fillStyle = "#a8452f";
  g.fillRect(0, 0, 280, 520);
  g.fillStyle = "#7c3a2a";
  g.fillRect(80, 14, 120, 150);
  g.fillRect(80, 356, 120, 150);
  g.strokeStyle = "#f2ece0";
  g.lineWidth = 5;
  g.strokeRect(14, 14, 252, 492);
  g.beginPath();
  g.moveTo(14, 260);
  g.lineTo(266, 260);
  g.stroke();
  g.beginPath();
  g.arc(140, 260, 48, 0, Math.PI * 2);
  g.stroke();
  g.strokeRect(80, 14, 120, 150);
  g.strokeRect(80, 356, 120, 150);
  g.beginPath();
  g.arc(140, 164, 48, 0, Math.PI);
  g.stroke();
  g.beginPath();
  g.arc(140, 356, 48, Math.PI, Math.PI * 2);
  g.stroke();
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

/** Box whose side UVs are in world units, so windows keep a constant size. */
export function blockGeometry(w: number, h: number, d: number, seed: number) {
  const g = new THREE.BoxGeometry(w, h, d);
  const uv = g.attributes.uv as THREE.BufferAttribute;
  const faceW = [d, d, w, w, w, w];
  const rnd = mulberry32(seed);
  const ox = rnd();
  const oy = rnd();
  for (let f = 0; f < 6; f++) {
    for (let v = 0; v < 4; v++) {
      const i = f * 4 + v;
      if (f === 2 || f === 3) {
        uv.setXY(i, 0.5, 0.5);
      } else {
        uv.setXY(i, uv.getX(i) * (faceW[f] / 24) + ox, uv.getY(i) * (h / 25.6) + oy);
      }
    }
  }
  uv.needsUpdate = true;
  return g;
}

/** x, z, width, height, depth */
export const BLOCKS: [number, number, number, number, number][] = [
  [-46, -34, 9, 22, 9],
  [-28, -48, 11, 32, 10],
  [-8, -54, 10, 18, 10],
  [14, -50, 12, 27, 11],
  [36, -42, 9, 21, 9],
  [54, -26, 10, 15, 10],
  [-56, -12, 8, 17, 8],
  [-62, 16, 9, 25, 9],
  [52, 6, 9, 19, 9],
  [60, 34, 10, 27, 10],
  [-74, 40, 9, 21, 9],
  [-24, 70, 9, 14, 9],
  [-2, 58, 10, 19, 10],
  [-34, -22, 8, 12, 8],
  [34, -22, 8, 10, 8],
];
