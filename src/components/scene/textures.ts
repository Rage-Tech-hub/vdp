import * as THREE from "three";
import { mulberry32 } from "./helpers";

/* ------------------------------------------------------------------ */
/* Small canvas helpers                                                */
/* ------------------------------------------------------------------ */

function canvas(size: number) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return c;
}

function texture(c: HTMLCanvasElement, srgb = false) {
  const t = new THREE.CanvasTexture(c);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}

/** Value noise written as greyscale — used for bump and roughness maps. */
export function makeNoiseMap(size = 256, scale = 6, seed = 7) {
  const c = canvas(size);
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const rnd = mulberry32(seed);
  const grid: number[] = [];
  const n = scale + 1;
  for (let i = 0; i < n * n; i++) grid.push(rnd());

  const sample = (x: number, y: number) => {
    const gx = x * scale;
    const gy = y * scale;
    const x0 = Math.floor(gx) % scale;
    const y0 = Math.floor(gy) % scale;
    const fx = gx - Math.floor(gx);
    const fy = gy - Math.floor(gy);
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);
    const at = (i: number, j: number) => grid[(j % scale) * n + (i % scale)];
    const a = at(x0, y0) * (1 - sx) + at(x0 + 1, y0) * sx;
    const b = at(x0, y0 + 1) * (1 - sx) + at(x0 + 1, y0 + 1) * sx;
    return a * (1 - sy) + b * sy;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = (y * size + x) * 4;
      let v = 0;
      let amp = 0.6;
      let freq = 1;
      for (let o = 0; o < 4; o++) {
        v += sample(((x / size) * freq) % 1, ((y / size) * freq) % 1) * amp;
        amp *= 0.5;
        freq *= 2;
      }
      const px = Math.max(0, Math.min(255, Math.round(v * 255)));
      img.data[i] = img.data[i + 1] = img.data[i + 2] = px;
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texture(c);
}

/** Fine speckle for render/plaster — high frequency, low contrast. */
export function makeSpeckleMap(size = 256, seed = 3) {
  const c = canvas(size);
  const ctx = c.getContext("2d")!;
  const rnd = mulberry32(seed);
  ctx.fillStyle = "#8a8a8a";
  ctx.fillRect(0, 0, size, size);
  const img = ctx.getImageData(0, 0, size, size);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = (rnd() - 0.5) * 46;
    img.data[i] = Math.max(0, Math.min(255, img.data[i] + v));
    img.data[i + 1] = img.data[i];
    img.data[i + 2] = img.data[i];
  }
  ctx.putImageData(img, 0, 0);
  // a few soft patches so it does not read as pure static
  for (let i = 0; i < 40; i++) {
    ctx.beginPath();
    ctx.fillStyle = `rgba(${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},${rnd() > 0.5 ? 255 : 0},0.05)`;
    ctx.arc(rnd() * size, rnd() * size, 4 + rnd() * 18, 0, Math.PI * 2);
    ctx.fill();
  }
  return texture(c);
}

/** Timber grain: long directional streaks with knots. */
export function makeWoodMap(size = 512) {
  const c = canvas(size);
  const ctx = c.getContext("2d")!;
  const rnd = mulberry32(21);
  ctx.fillStyle = "#9a6740";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 190; i++) {
    const y = rnd() * size;
    const dark = rnd() > 0.5;
    ctx.strokeStyle = dark ? `rgba(70,40,20,${0.1 + rnd() * 0.25})` : `rgba(226,190,150,${0.06 + rnd() * 0.16})`;
    ctx.lineWidth = 0.5 + rnd() * 2.4;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= size; x += 32) {
      ctx.lineTo(x, y + Math.sin((x / size) * Math.PI * 2 + i) * (2 + rnd() * 5));
    }
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    for (let r = 1; r < 9; r++) {
      ctx.strokeStyle = `rgba(60,34,16,${0.22 - r * 0.02})`;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.ellipse(x, y, r * 2.6, r * 1.5, rnd(), 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  return texture(c, true);
}

/** Analytic ripple normal map for the pool surface. */
export function makeWaterNormal(size = 256) {
  const c = canvas(size);
  const ctx = c.getContext("2d")!;
  const img = ctx.createImageData(size, size);
  const wave = (x: number, y: number) =>
    Math.sin(x * 0.14) * 0.5 +
    Math.sin(y * 0.11 + 1.7) * 0.4 +
    Math.sin((x + y) * 0.07 + 0.6) * 0.35 +
    Math.sin((x - y) * 0.19 + 2.4) * 0.18;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dzdx = (wave(x + 1, y) - wave(x - 1, y)) * 0.5;
      const dzdy = (wave(x, y + 1) - wave(x, y - 1)) * 0.5;
      const nx = -dzdx;
      const ny = -dzdy;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz);
      const i = (y * size + x) * 4;
      img.data[i] = Math.round((nx / len) * 0.5 * 255 + 127.5);
      img.data[i + 1] = Math.round((ny / len) * 0.5 * 255 + 127.5);
      img.data[i + 2] = Math.round((nz / len) * 0.5 * 255 + 127.5);
      img.data[i + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return texture(c);
}

/** Soft blob used to ground objects that have no real contact shadow. */
export function makeContactShadow(size = 256) {
  const c = canvas(size);
  const ctx = c.getContext("2d")!;
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(0,0,0,0.55)");
  g.addColorStop(0.45, "rgba(0,0,0,0.28)");
  g.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return texture(c);
}

/** Driveway pavers / stone joints. */
export function makePaverMap(size = 256) {
  const c = canvas(size);
  const ctx = c.getContext("2d")!;
  const rnd = mulberry32(9);
  ctx.fillStyle = "#8e887c";
  ctx.fillRect(0, 0, size, size);
  const cell = size / 4;
  for (let y = 0; y < 4; y++) {
    for (let x = 0; x < 4; x++) {
      const off = y % 2 ? cell / 2 : 0;
      const px = x * cell - off;
      const v = 130 + rnd() * 40;
      ctx.fillStyle = `rgb(${v},${v - 4},${v - 12})`;
      ctx.fillRect(px + 2, y * cell + 2, cell - 4, cell - 4);
    }
  }
  ctx.strokeStyle = "rgba(30,30,30,0.5)";
  ctx.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath();
    ctx.moveTo(0, i * cell);
    ctx.lineTo(size, i * cell);
    ctx.stroke();
  }
  return texture(c, true);
}

/* ------------------------------------------------------------------ */
/* Environment: an equirectangular gradient that matches the sky       */
/* ------------------------------------------------------------------ */

/**
 * Draws the sky as a 2:1 equirectangular image so it can be fed to
 * PMREMGenerator and become the scene's reflections (glass, water, metal).
 * Keeps the IBL in sync with the visible sky instead of using a grey studio.
 */
export function drawSkyEquirect(
  c: HTMLCanvasElement,
  sky: { top: THREE.Color; horizon: THREE.Color; sun: THREE.Color; ground: THREE.Color; night: number },
  sunDir: THREE.Vector3,
  glow: number,
) {
  const w = 512;
  const h = 256;
  c.width = w;
  c.height = h;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  const hex = (col: THREE.Color) => `#${col.getHexString()}`;
  grad.addColorStop(0, hex(sky.top));
  grad.addColorStop(0.46, hex(sky.horizon));
  grad.addColorStop(0.52, hex(sky.ground));
  grad.addColorStop(1, hex(sky.ground));
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  // sun disc, placed by longitude/latitude so the reflection follows it
  const lon = (Math.atan2(sunDir.z, sunDir.x) / (Math.PI * 2) + 0.5) * w;
  const lat = (0.5 - Math.asin(Math.max(-1, Math.min(1, sunDir.y))) / Math.PI) * h;
  const r = 26 + 40 * glow;
  const sg = ctx.createRadialGradient(lon, lat, 0, lon, lat, r);
  const sc = sky.sun;
  sg.addColorStop(0, `rgba(${Math.round(sc.r * 255)},${Math.round(sc.g * 255)},${Math.round(sc.b * 255)},${0.95 * glow})`);
  sg.addColorStop(0.25, `rgba(${Math.round(sc.r * 255)},${Math.round(sc.g * 255)},${Math.round(sc.b * 255)},${0.45 * glow})`);
  sg.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sg;
  ctx.fillRect(lon - r, lat - r, r * 2, r * 2);

  // a faint horizon band keeps reflections from looking banded
  const band = ctx.createLinearGradient(0, h * 0.4, 0, h * 0.6);
  band.addColorStop(0, "rgba(255,255,255,0)");
  band.addColorStop(0.5, `rgba(255,255,255,${0.1 * glow})`);
  band.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = band;
  ctx.fillRect(0, h * 0.4, w, h * 0.2);
}
