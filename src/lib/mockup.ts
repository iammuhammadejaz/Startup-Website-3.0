// Products, colors and drawing for the mockup studio. The product pictures come from tools/garments.mjs.
export const S = 1200;

type Spot = { x: number; y: number; inches: number; turn?: number };
export type Product = {
  name: string; file: string; max: number;
  /** Picture units (out of 1000) in one inch, so sizes are close to real life. */
  inch: number;
  /** "Left" and "right" are the wearer's, as in the clothing trade. */
  spots: Record<string, Spot>;
};

export const products: Product[] = [
  { name: "T-shirt", file: "tshirt", inch: 24, max: 12, spots: {
    "Left chest": { x: 615, y: 345, inches: 4 }, "Right chest": { x: 385, y: 345, inches: 4 },
    "Center chest": { x: 500, y: 430, inches: 9 }, "Left sleeve": { x: 838, y: 372, inches: 3, turn: -22 } } },
  { name: "Hoodie", file: "hoodie", inch: 22, max: 12, spots: {
    "Left chest": { x: 632, y: 420, inches: 3.5 }, "Right chest": { x: 368, y: 420, inches: 3.5 },
    "Center chest": { x: 500, y: 530, inches: 7 }, "Left sleeve": { x: 806, y: 420, inches: 3, turn: -10 } } },
  { name: "Jacket", file: "jacket", inch: 22, max: 12, spots: {
    "Left chest": { x: 625, y: 420, inches: 5 }, "Right chest": { x: 385, y: 420, inches: 5 },
    "Center chest": { x: 500, y: 480, inches: 8 }, "Left sleeve": { x: 806, y: 400, inches: 3.5, turn: -10 } } },
  { name: "Uniform shirt", file: "uniform", inch: 24, max: 12, spots: {
    "Left chest": { x: 632, y: 352, inches: 3.5 }, "Right chest": { x: 368, y: 352, inches: 3.5 },
    "Left sleeve": { x: 838, y: 350, inches: 3.5, turn: -22 }, "Right sleeve": { x: 162, y: 350, inches: 3.5, turn: 22 } } },
  { name: "Cap", file: "cap", inch: 72, max: 5, spots: {
    "Front": { x: 500, y: 405, inches: 3 }, "Left side": { x: 660, y: 440, inches: 1.75, turn: 6 }, "Right side": { x: 340, y: 440, inches: 1.75, turn: -6 } } },
  { name: "Trucker hat", file: "trucker", inch: 72, max: 5, spots: {
    "Front": { x: 500, y: 400, inches: 3 }, "Left side": { x: 610, y: 450, inches: 1.75, turn: 4 }, "Right side": { x: 390, y: 450, inches: 1.75, turn: -4 } } },
  { name: "Beanie", file: "beanie", inch: 62, max: 5, spots: {
    "On the cuff": { x: 500, y: 724, inches: 2.75 }, "Above the cuff": { x: 500, y: 440, inches: 3.5 } } },
  { name: "Tote bag", file: "bag", inch: 38, max: 13, spots: {
    "Center": { x: 500, y: 620, inches: 8 }, "Top corner": { x: 660, y: 480, inches: 3.5 }, "Bottom corner": { x: 660, y: 790, inches: 3.5 } } },
];

export const colors: Record<string, string> = {
  Black: "#1b1d20", Charcoal: "#474c52", Gray: "#a3a9ae", White: "#f7f7f5", Sand: "#dccbac", Brown: "#6b4630",
  Burgundy: "#6d1427", Red: "#c4161f", Orange: "#ee6a1f", Yellow: "#f6c51f", Olive: "#5f6a3c", Forest: "#1c4f3a",
  Aqua: "#83d5dc", Royal: "#2453c4", Navy: "#1d2f5e", Purple: "#5a3a94", Lilac: "#cdbfe8", Pink: "#f39ab6",
};
export const backdrops: Record<string, string> = {
  Mist: "#e9f6f7", White: "#ffffff", Gray: "#d5dadd", Charcoal: "#33393d", Aqua: "#b7dfe3", Navy: "#26365a", Sand: "#efe4d0", Coral: "#f58a6f",
};

const files = new Map<string, Promise<HTMLImageElement>>();
export function picture(src: string) {
  let file = files.get(src);
  if (!file) {
    file = new Promise((done, fail) => {
      const img = new Image();
      img.onload = () => done(img);
      img.onerror = () => {
        files.delete(src);
        fail(new Error(`Could not load ${src}`));
      };
      img.src = src;
    });
    files.set(src, file);
  }
  return file;
}

export function layer(w: number, h: number) {
  const el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  return el.getContext("2d", { willReadFrequently: true })!;
}
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

export type Blank = { el: HTMLCanvasElement; shade: HTMLImageElement; solid: (x: number, y: number) => boolean };

/** Dyes a product. Buttons, cords and white panels keep their own color. */
export async function dye(file: string, hex: string): Promise<Blank> {
  const [shade, tint] = await Promise.all([picture(`/mockup/${file}.webp`), picture(`/mockup/${file}-tint.webp`)]);
  const c = layer(S, S), t = layer(S, S);
  c.drawImage(shade, 0, 0, S, S);
  t.drawImage(tint, 0, 0, S, S);
  const image = c.getImageData(0, 0, S, S), d = image.data, m = t.getImageData(0, 0, S, S).data;
  const base = rgb(hex), plain = [244, 240, 230];
  const mask = new Uint8Array(S * S);
  for (let i = 0; i < d.length; i += 4) {
    mask[i / 4] = d[i + 3];
    if (!d[i + 3]) continue;
    const light = d[i] / 204, own = m[i] / 255;
    for (let k = 0; k < 3; k++) {
      const v = base[k] * own + plain[k] * (1 - own);
      d[i + k] = light < 1 ? v * light : v + (255 - v) * (light - 1) * 0.9;
    }
  }
  c.putImageData(image, 0, 0);
  return { el: c.canvas, shade, solid: (x, y) => mask[Math.round((y * S) / 1000) * S + Math.round((x * S) / 1000)] > 128 };
}

export type Art = { full: HTMLCanvasElement; cutOut: HTMLCanvasElement | null };

function trim(c: CanvasRenderingContext2D) {
  const { width: w, height: h } = c.canvas;
  const d = c.getImageData(0, 0, w, h).data;
  let x0 = w, y0 = h, x1 = -1, y1 = -1;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++)
      if (d[(y * w + x) * 4 + 3] > 12) {
        x0 = Math.min(x0, x); x1 = Math.max(x1, x);
        y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
  if (x1 < 0) return null;
  const out = layer(x1 - x0 + 1, y1 - y0 + 1);
  out.drawImage(c.canvas, -x0, -y0);
  return out.canvas;
}

/** Trims empty edges and, for a logo on a white background, also makes a version without the white. */
export function prepare(img: HTMLImageElement | HTMLCanvasElement): Art | null {
  const [iw, ih] = img instanceof HTMLCanvasElement ? [img.width, img.height] : [img.naturalWidth, img.naturalHeight];
  const k = Math.min(1, 1000 / Math.max(iw, ih));
  const w = Math.max(1, Math.round(iw * k)), h = Math.max(1, Math.round(ih * k));
  const c = layer(w, h);
  c.drawImage(img, 0, 0, w, h);
  const full = trim(c);
  if (!full) return null;

  const image = c.getImageData(0, 0, w, h), d = image.data;
  const white = (i: number) => d[i * 4 + 3] > 250 && Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) > 232;
  if (![0, w - 1, (h - 1) * w, h * w - 1].every(white)) return { full, cutOut: null };
  // Spreads in from the edges, so white inside the logo stays.
  const seen = new Uint8Array(w * h), queue: number[] = [];
  const visit = (i: number) => {
    if (!seen[i] && white(i)) {
      seen[i] = 1;
      queue.push(i);
    }
  };
  for (let x = 0; x < w; x++) { visit(x); visit((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { visit(y * w); visit(y * w + w - 1); }
  while (queue.length) {
    const i = queue.pop()!, x = i % w;
    if (x) visit(i - 1);
    if (x < w - 1) visit(i + 1);
    if (i >= w) visit(i - w);
    if (i < w * (h - 1)) visit(i + w);
  }
  for (let i = 0; i < seen.length; i++) if (seen[i]) d[i * 4 + 3] = 0;
  // Softens the pale rim left around the cut.
  for (let i = 0; i < seen.length; i++) {
    const x = i % w;
    if (seen[i] || !((x && seen[i - 1]) || (x < w - 1 && seen[i + 1]) || seen[i - w] || seen[i + w])) continue;
    d[i * 4 + 3] = Math.min(255, (255 - Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2])) * 1.6);
  }
  c.putImageData(image, 0, 0);
  return { full, cutOut: trim(c) };
}

export type Place = { x: number; y: number; inches: number; turn: number };

/** Width and height of the logo in picture units. Its longest side is the chosen size. */
export function measure(art: HTMLCanvasElement, product: Product, inches: number) {
  const k = (inches * product.inch) / Math.max(art.width, art.height);
  return { w: art.width * k, h: art.height * k };
}

export function drawMockup(c: CanvasRenderingContext2D, o: { blank: Blank; backdrop: string; art: HTMLCanvasElement | null; product: Product; place: Place }) {
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = o.backdrop;
  c.fillRect(0, 0, S, S);
  c.save();
  c.shadowColor = "rgb(6 30 36 / .3)";
  c.shadowBlur = 34;
  c.shadowOffsetY = 20;
  c.drawImage(o.blank.el, 0, 0);
  c.restore();
  if (!o.art) return;

  const { w, h } = measure(o.art, o.product, o.place.inches);
  const u = S / 1000;
  const put = (t: CanvasRenderingContext2D) => {
    t.save();
    t.translate(o.place.x * u, o.place.y * u);
    t.rotate((o.place.turn * Math.PI) / 180);
    t.imageSmoothingQuality = "high";
    t.drawImage(o.art!, (-w * u) / 2, (-h * u) / 2, w * u, h * u);
    t.restore();
  };
  // The logo picks up the light and folds of the fabric under it.
  const lit = layer(S, S);
  put(lit);
  lit.globalCompositeOperation = "multiply";
  lit.globalAlpha = 0.32;
  lit.drawImage(o.blank.shade, 0, 0, S, S);
  lit.globalAlpha = 1;
  lit.globalCompositeOperation = "destination-in";
  put(lit);
  c.save();
  c.shadowColor = "rgb(0 0 0 / .5)";
  c.shadowBlur = 7;
  c.shadowOffsetY = 4;
  c.drawImage(lit.canvas, 0, 0);
  c.restore();
}
