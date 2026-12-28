/** Carries a finished patch from the patch designer to the mockup studio. */
export type Design = { image: HTMLCanvasElement; details: string };

let waiting: Design | null = null;

export function sendDesign(design: Design) {
  waiting = design;
}

/** Gives the design to the studio once. */
export function takeDesign() {
  const design = waiting;
  waiting = null;
  return design;
}
