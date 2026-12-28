import { patchPixels, type PatchJob } from "@/lib/patch-pixels";

// Runs in the background, so stitching a patch never holds up typing or clicks.
self.onmessage = ({ data }: MessageEvent<PatchJob>) => {
  const pixels = patchPixels(data);
  self.postMessage(pixels, { transfer: [pixels.buffer] });
};
