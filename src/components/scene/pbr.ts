import * as THREE from "three";
import { mulberry32 } from "./helpers";

/**
 * Photographic PBR loading.
 *
 * Each source image gives three maps: the albedo itself, a normal map derived
 * from its luminance (Sobel), and a roughness map derived from the same. That
 * is what turns flat colour into a surface that catches light — the single
 * biggest step from "3D" to "looks photographed".
 *
 * Loading is best-effort: any image that fails simply falls back to the
 * material's base colour rather than taking the scene down with it.
 */

export type PBRSet = {
  map: THREE.Texture;
  normalMap: THREE.Texture;
  roughnessMap: THREE.Texture;
};

export type PBRKey = "stucco" | "wood" | "grass" | "concrete" | "stone";

const SOURCES: Record<PBRKey, string> = {
  stucco: "/tex/stucco.jpg",
  wood: "/tex/wood.jpg",
  grass: "/tex/grass.jpg",
  concrete: "/tex/concrete.jpg",
  stone: "/tex/stone.jpg",
};

const SIZE = 512;

function makeCanvas(size = SIZE) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  return c;
}

function toTexture(canvas: HTMLCanvasElement, srgb: boolean, repeat: number) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 8;
  t.needsUpdate = true;
  return t;
}

/** Sobel the luminance field into a tangent-space normal map. */
function normalFrom(src: HTMLCanvasElement, strength: number) {
  const size = src.width;
  const ctx = src.getContext("2d")!;
  const data = ctx.getImageData(0, 0, size, size).data;
  const out = makeCanvas(size);
  const octx = out.getContext("2d")!;
  const img = octx.createImageData(size, size);

  const lum = (x: number, y: number) => {
    const px = ((y + size) % size) * size + ((x + size) % size);
    const i = px * 4;
    return (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = (lum(x + 1, y) - lum(x - 1, y)) * strength;
      const dy = (lum(x, y + 1) - lum(x, y - 1)) * strength;
      let nx = -dx;
      let ny = -dy;
      const nz = 1;
      const len = Math.hypot(nx, ny, nz);
      nx /= len;
      ny /= len;
      const i = (y * size + x) * 4;
      img.data[i] = Math.round((nx * 0.5 + 0.5) * 255);
      img.data[i + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      img.data[i + 2] = Math.round((nz / len) * 0.5 * 255 + 127.5);
      img.data[i + 3] = 255;
    }
  }
  octx.putImageData(img, 0, 0);
  return out;
}

/** Darker albedo tends to read as rougher; compress the range for sanity. */
function roughnessFrom(src: HTMLCanvasElement, base: number, spread: number) {
  const size = src.width;
  const data = src.getContext("2d")!.getImageData(0, 0, size, size).data;
  const out = makeCanvas(size);
  const octx = out.getContext("2d")!;
  const img = octx.createImageData(size, size);
  for (let i = 0; i < data.length; i += 4) {
    const l = (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2]) / 255;
    const r = Math.max(0, Math.min(1, base + (0.5 - l) * spread));
    const v = Math.round(r * 255);
    img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
    img.data[i + 3] = 255;
  }
  octx.putImageData(img, 0, 0);
  return out;
}

function drawCover(img: HTMLImageElement, size: number) {
  const c = makeCanvas(size);
  const ctx = c.getContext("2d")!;
  const scale = Math.max(size / img.width, size / img.height);
  const w = img.width * scale;
  const h = img.height * scale;
  ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
  return c;
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement | null>((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function loadPBR(): Promise<Partial<Record<PBRKey, PBRSet>>> {
  const keys = Object.keys(SOURCES) as PBRKey[];
  const images = await Promise.all(keys.map((k) => loadImage(SOURCES[k])));
  const out: Partial<Record<PBRKey, PBRSet>> = {};

  keys.forEach((key, i) => {
    const img = images[i];
    if (!img) return;
    try {
      const base = drawCover(img, SIZE);
      const albedo = makeCanvas(SIZE);
      albedo.getContext("2d")!.drawImage(base, 0, 0);

      const strength =
        key === "stucco" ? 1.6 : key === "wood" ? 2.2 : key === "grass" ? 2.6 : 1.9;
      const roughBase = key === "stone" ? 0.62 : key === "wood" ? 0.55 : 0.8;
      const roughSpread = key === "stone" ? 0.4 : 0.34;

      out[key] = {
        map: toTexture(albedo, true, 1),
        normalMap: toTexture(normalFrom(base, strength), false, 1),
        roughnessMap: toTexture(roughnessFrom(base, roughBase, roughSpread), false, 1),
      };
    } catch {
      /* fall back to the material's own colour */
    }
  });

  return out;
}

/**
 * Procedural cloud field drawn into a canvas — used both by the visible sky
 * and by the environment map, so reflections contain the same clouds.
 */
export function drawClouds(
  canvas: HTMLCanvasElement,
  seed = 12,
  coverage = 0.55,
  softness = 1,
) {
  const w = canvas.width;
  const h = canvas.height;
  const ctx = canvas.getContext("2d")!;
  const rnd = mulberry32(seed);
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  for (let i = 0; i < 26; i++) {
    const cx = rnd() * w;
    const cy = h * (0.08 + rnd() * 0.42);
    const r = (h * 0.06 + rnd() * h * 0.16) * softness;
    const alpha = coverage * (0.05 + rnd() * 0.12);
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
    g.addColorStop(0, `rgba(255,255,255,${alpha})`);
    g.addColorStop(0.5, `rgba(255,255,255,${alpha * 0.45})`);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.6, r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
