// Draws embroidery: takes flat shapes and shades every pixel as thread.
// Pure maths with no browser APIs, so it runs in the page and in build scripts.
export type Rgb = [number, number, number];
export type BorderStyle = "Merrowed" | "Satin stitch" | "Laser cut" | "Hot cut";

export type PatchInput = {
  w: number;
  h: number;
  /** Patch outline, 0-255 per pixel. */
  shape: Uint8Array;
  /** Lettering, 0-255 per pixel. */
  text?: Uint8Array;
  /** Picture as RGBA. */
  art?: Uint8ClampedArray;
  fabric: Rgb;
  thread: Rgb;
  border: Rgb;
  borderStyle: BorderStyle;
  /** 1 suits a 640px patch. */
  scale?: number;
};

const hash = (n: number) => {
  const s = Math.sin(n * 127.1) * 43758.5453;
  return s - Math.floor(s);
};

/** For each inside pixel, finds the nearest edge pixel and the distance to it. */
function edges(mask: Uint8Array, w: number, h: number) {
  const src = new Int32Array(w * h).fill(-1);
  const dist = new Float32Array(w * h).fill(1e6);
  const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < w && y < h && mask[y * w + x] > 127;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (inside(x, y)) {
        if (!inside(x - 1, y) || !inside(x + 1, y) || !inside(x, y - 1) || !inside(x, y + 1)) {
          src[i] = i;
          dist[i] = 0;
        }
      }
    }
  const test = (x: number, y: number, i: number, nx: number, ny: number) => {
    if (nx < 0 || ny < 0 || nx >= w || ny >= h) return;
    const s = src[ny * w + nx];
    if (s < 0) return;
    const d = Math.hypot(x - (s % w), y - Math.floor(s / w));
    if (d < dist[i]) {
      dist[i] = d;
      src[i] = s;
    }
  };
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (mask[i] <= 127) continue;
      test(x, y, i, x - 1, y); test(x, y, i, x, y - 1); test(x, y, i, x - 1, y - 1); test(x, y, i, x + 1, y - 1);
    }
  for (let y = h - 1; y >= 0; y--)
    for (let x = w - 1; x >= 0; x--) {
      const i = y * w + x;
      if (mask[i] <= 127) continue;
      test(x, y, i, x + 1, y); test(x, y, i, x, y + 1); test(x, y, i, x + 1, y + 1); test(x, y, i, x - 1, y + 1);
    }
  return { src, dist };
}

/** Walks the outline so border stitches can be spaced evenly along it. */
function outline({ src }: { src: Int32Array }, w: number, h: number) {
  const arc = new Float32Array(w * h).fill(-1);
  const steps = [[1, 0], [0, 1], [-1, 0], [0, -1], [1, 1], [-1, 1], [-1, -1], [1, -1]];
  for (let start = 0; start < w * h; start++) {
    if (src[start] !== start || arc[start] >= 0) continue;
    let i = start;
    let length = 0;
    for (const [dx, dy] of steps) {
      const j = start + dx + dy * w;
      if (arc[j] >= 0) length = arc[j];
    }
    for (;;) {
      arc[i] = length;
      let next = -1;
      for (const [dx, dy] of steps) {
        const j = i + dx + dy * w;
        if (j >= 0 && j < w * h && src[j] === j && arc[j] < 0) {
          next = j;
          length += dx && dy ? 1.414 : 1;
          break;
        }
      }
      if (next < 0) break;
      i = next;
    }
  }
  return arc;
}

/** Brightness of one point on a field of parallel stitches. */
function stitch(along: number, across: number, width: number, length: number) {
  const row = Math.floor(across / width);
  const round = Math.sin(Math.PI * (across / width - row));
  const pos = along / length + hash(row) * 3;
  const cell = Math.floor(pos);
  const end = length > 500 ? 1 : Math.min(pos - cell, 1 - pos + cell) * length < width * 0.4 ? 0.74 : 1;
  return (0.6 + 0.46 * round) * end * (0.93 + 0.14 * hash(row * 7.3 + cell));
}

const LX = -0.55, LY = -0.83;

export function renderPatch(p: PatchInput): Uint8ClampedArray<ArrayBuffer> {
  const { w, h, shape, text, art } = p;
  const k = p.scale ?? 1;
  const out = new Uint8ClampedArray(w * h * 4);
  const body = edges(shape, w, h);
  const arc = outline(body, w, h);
  const letters = text && edges(text, w, h);
  const [ring, gauge] = { Merrowed: [19, 5.4], "Satin stitch": [12, 3], "Laser cut": [3, 0], "Hot cut": [5, 0] }[p.borderStyle];
  const band = ring * k;
  const lift = Math.round(4 * k);

  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      const i = y * w + x;
      if (!shape[i]) continue;
      const o = i * 4;
      const d = shape[i] > 127 ? body.dist[i] : 0;
      const s = body.src[i];
      let color = p.fabric;
      let light: number;

      if (d < band) {
        color = p.border;
        const t = d / band;
        let slope = Math.cos(Math.PI * t);
        const gx = s >= 0 && d > 0 ? (x - (s % w)) / d : 0;
        const gy = s >= 0 && d > 0 ? (y - Math.floor(s / w)) / d : 0;
        light = gauge ? stitch(d, (s >= 0 ? arc[s] : 0) + d * 0.45, gauge * k, 900) : 0.82;
        if (!gauge) slope *= 0.4;
        light *= 1 - 0.42 * slope * (gx * LX + gy * LY);
      } else {
        light = stitch(x, y + x * 0.04, 3.2 * k, 24 * k);
        if (d < band + 5 * k) light *= 0.72 + (0.28 * (d - band)) / (5 * k);
        if (art && art[o + 3] > 90) {
          color = [art[o], art[o + 1], art[o + 2]];
          light = stitch(x * 0.94 + y * 0.34, y * 0.94 - x * 0.34, 3 * k, 20 * k) * 1.04;
        }
        if (text && letters) {
          if (text[i] > 127) {
            const td = letters.dist[i];
            const ts = letters.src[i];
            color = p.thread;
            const rise = Math.min(td / (9 * k), 1);
            const slope = 1 - rise;
            light = stitch(y, x + y * 0.28, 3 * k, 900) * 1.04;
            if (td > 0) light *= 1 - 0.4 * slope * (((x - (ts % w)) / td) * LX + ((y - Math.floor(ts / w)) / td) * LY);
          } else {
            const near = x >= lift && y >= lift && text[(y - lift) * w + x - lift] > 127;
            if (near) light *= 0.62;
          }
        }
      }
      // Lift very dark thread slightly so its stitches stay visible.
      out[o] = (color[0] * 0.93 + 14) * light;
      out[o + 1] = (color[1] * 0.93 + 14) * light;
      out[o + 2] = (color[2] * 0.93 + 14) * light;
      out[o + 3] = shape[i];
    }
  return out;
}
