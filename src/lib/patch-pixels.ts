import { renderPatch, type BorderStyle, type Rgb } from "@/lib/stitch";

/** The flat layers of a design, as RGBA pixels, and how to stitch them. */
export type PatchJob = {
  size: number;
  outline: Uint8ClampedArray<ArrayBuffer>;
  text: Uint8ClampedArray<ArrayBuffer>;
  art?: Uint8ClampedArray<ArrayBuffer>;
  /** The outline follows the design, so gaps inside it need closing. */
  cut: boolean;
  fabric: Rgb;
  thread: Rgb;
  edge: Rgb;
  border: BorderStyle;
};

const alpha = (rgba: Uint8ClampedArray) => {
  const out = new Uint8Array(rgba.length / 4);
  for (let i = 0; i < out.length; i++) out[i] = rgba[i * 4 + 3];
  return out;
};

/** A real patch is one solid piece, so close any gaps inside the outline. */
function solid(mask: Uint8Array, size: number) {
  const outside = new Uint8Array(size * size);
  const queue = [0];
  outside[0] = 1;
  while (queue.length) {
    const i = queue.pop()!;
    const x = i % size;
    for (const j of [x ? i - 1 : -1, x < size - 1 ? i + 1 : -1, i - size, i + size])
      if (j >= 0 && j < size * size && !outside[j] && mask[j] < 255) {
        outside[j] = 1;
        queue.push(j);
      }
  }
  return mask.map((v, i) => (outside[i] ? v : 255));
}

export function patchPixels({ size, outline, text, art, cut, fabric, thread, edge, border }: PatchJob) {
  const shape = alpha(outline);
  return renderPatch({
    w: size, h: size, shape: cut ? solid(shape, size) : shape, text: alpha(text), art,
    fabric, thread, border: edge, borderStyle: border,
  });
}
