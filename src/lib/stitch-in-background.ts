import { patchPixels, type PatchJob } from "@/lib/patch-pixels";

let worker: Worker | null = null;
let broken = false;

/** Stitches a patch in a background worker. Send one job at a time. Falls back to the page if workers aren't available. */
export async function stitchInBackground(job: PatchJob): Promise<Uint8ClampedArray<ArrayBuffer>> {
  if (!broken)
    try {
      worker ??= new Worker(new URL("./patch-worker.ts", import.meta.url), { type: "module" });
      const w = worker;
      return await new Promise((done, fail) => {
        w.onmessage = ({ data }) => done(data);
        w.onerror = fail;
        w.postMessage(job);
      });
    } catch {
      broken = true;
      worker?.terminate();
      worker = null;
    }
  return patchPixels(job);
}
