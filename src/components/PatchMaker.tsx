"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Choice } from "@/components/Choice";
import { sendDesign } from "@/lib/handoff";
import { openImage, saveImage } from "@/lib/save-image";
import { mockupPath } from "@/lib/site";
import { renderPatch, type BorderStyle, type Rgb } from "@/lib/stitch";

const S = 640;
const shapes = ["Shield", "Circle", "Square", "Hexagon", "Cut to shape"] as const;
const borderStyles: BorderStyle[] = ["Merrowed", "Satin stitch", "Laser cut", "Hot cut"];
const colors: Record<string, string> = {
  Black: "#15191b", White: "#f8f5ec", Red: "#c8161d", Gold: "#f4b41f",
  Navy: "#1d2f5e", Aqua: "#b7dfe3", Green: "#1f5a43", Pink: "#f58fae",
};
type Shape = (typeof shapes)[number];
type Area = { x: number; y: number; w: number; h: number };

const rgb = (name: string): Rgb => {
  const n = parseInt(colors[name].slice(1), 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

function trace(c: CanvasRenderingContext2D, shape: Shape) {
  c.beginPath();
  if (shape === "Circle") c.arc(320, 320, 300, 0, 7);
  if (shape === "Square") c.roundRect(30, 30, 580, 580, 54);
  if (shape === "Hexagon")
    for (let i = 0; i < 6; i++) c.lineTo(320 + 305 * Math.sin((i * Math.PI) / 3), 320 - 305 * Math.cos((i * Math.PI) / 3));
  if (shape === "Shield") {
    c.moveTo(320, 22);
    c.quadraticCurveTo(440, 84, 588, 78);
    c.bezierCurveTo(606, 330, 540, 520, 320, 622);
    c.bezierCurveTo(100, 520, 34, 330, 52, 78);
    c.quadraticCurveTo(200, 84, 320, 22);
  }
  c.closePath();
}

const areas: Record<Shape, Area> = {
  Shield: { x: 122, y: 118, w: 396, h: 300 },
  Circle: { x: 90, y: 140, w: 460, h: 360 },
  Square: { x: 78, y: 78, w: 484, h: 484 },
  Hexagon: { x: 96, y: 150, w: 448, h: 340 },
  "Cut to shape": { x: 70, y: 70, w: 500, h: 500 },
};

function layer() {
  const el = document.createElement("canvas");
  el.width = el.height = S;
  return el.getContext("2d", { willReadFrequently: true })!;
}
const alpha = (c: CanvasRenderingContext2D) => {
  const d = c.getImageData(0, 0, S, S).data;
  const out = new Uint8Array(S * S);
  for (let i = 0; i < out.length; i++) out[i] = d[i * 4 + 3];
  return out;
};

/** A real patch is one solid piece, so close any gaps inside the outline. */
function solid(mask: Uint8Array) {
  const outside = new Uint8Array(S * S);
  const queue = [0];
  outside[0] = 1;
  while (queue.length) {
    const i = queue.pop()!;
    const x = i % S;
    for (const j of [x ? i - 1 : -1, x < S - 1 ? i + 1 : -1, i - S, i + S])
      if (j >= 0 && j < S * S && !outside[j] && mask[j] < 255) {
        outside[j] = 1;
        queue.push(j);
      }
  }
  return mask.map((v, i) => (outside[i] ? v : 255));
}

function draw(target: CanvasRenderingContext2D, weight: string, font: string, o: {
  text: string; art: HTMLImageElement | null; shape: Shape; border: BorderStyle; fabric: string; thread: string; edge: string;
}) {
  const area = areas[o.shape];
  const lines = o.text.split("\n").map((l) => l.trim()).filter(Boolean);
  const cut = o.shape === "Cut to shape";
  const outline = layer();
  outline.lineJoin = "round";

  const artLayer = o.art ? layer() : null;
  let room = area;
  if (o.art && artLayer) {
    const h = lines.length ? area.h * 0.64 : area.h;
    const k = Math.min(area.w / o.art.naturalWidth, h / o.art.naturalHeight);
    const w = o.art.naturalWidth * k, ah = o.art.naturalHeight * k;
    const x = 320 - w / 2, y = area.y + (h - ah) / 2;
    artLayer.drawImage(o.art, x, y, w, ah);
    if (cut) for (let a = 0; a < 6.28; a += 0.2) outline.drawImage(o.art, x + 42 * Math.cos(a), y + 42 * Math.sin(a), w, ah);
    room = { ...area, y: area.y + h + 10, h: area.h - h - 10 };
  }

  const text = layer();
  if (lines.length) {
    text.textAlign = "center";
    text.textBaseline = "alphabetic";
    text.font = `${weight} 100px ${font}`;
    const widest = Math.max(...lines.map((l) => text.measureText(l).width));
    const size = Math.min((room.w / widest) * 100, room.h / lines.length / 0.98, 230);
    text.font = `${weight} ${size}px ${font}`;
    const cap = size * 0.74, step = size * 0.98;
    const first = room.y + (room.h - (cap + step * (lines.length - 1))) / 2 + cap;
    outline.font = text.font;
    outline.textAlign = "center";
    outline.lineWidth = 84;
    lines.forEach((l, i) => {
      text.fillText(l, 320, first + i * step);
      if (cut) {
        outline.strokeText(l, 320, first + i * step);
        outline.fillText(l, 320, first + i * step);
      }
    });
  }
  if (!cut || (!lines.length && !o.art)) {
    trace(outline, cut ? "Circle" : o.shape);
    outline.fill();
  }

  const pixels = renderPatch({
    w: S, h: S, shape: cut ? solid(alpha(outline)) : alpha(outline), text: alpha(text), art: artLayer?.getImageData(0, 0, S, S).data,
    fabric: rgb(o.fabric), thread: rgb(o.thread), border: rgb(o.edge), borderStyle: o.border,
  });
  target.putImageData(new ImageData(pixels, S, S), 0, 0);
}

type Start = { text?: string; shape?: Shape; fabric?: string; thread?: string; edge?: string };

export function PatchMaker({ start = {} }: { start?: Start }) {
  const router = useRouter();
  const canvas = useRef<HTMLCanvasElement>(null);
  const [text, setText] = useState(start.text ?? "YOUR\nNAME");
  const [art, setArt] = useState<HTMLImageElement | null>(null);
  const [error, setError] = useState("");
  const [shape, setShape] = useState<Shape>(start.shape ?? "Shield");
  const [border, setBorder] = useState<BorderStyle>("Merrowed");
  const [fabric, setFabric] = useState(start.fabric ?? "Navy");
  const [thread, setThread] = useState(start.thread ?? "White");
  const [edge, setEdge] = useState(start.edge ?? "Gold");

  useEffect(() => {
    let stale = false;
    const frame = requestAnimationFrame(async () => {
      const el = canvas.current;
      if (!el) return;
      const { fontFamily, fontWeight } = getComputedStyle(el);
      await document.fonts.load(`${fontWeight} 100px ${fontFamily}`).catch(() => {});
      if (!stale) draw(el.getContext("2d")!, fontWeight, fontFamily, { text, art, shape, border, fabric, thread, edge });
    });
    return () => {
      stale = true;
      cancelAnimationFrame(frame);
    };
  }, [text, art, shape, border, fabric, thread, edge]);

  const load = (file?: File) => {
    setError("");
    if (!file) return;
    openImage(file).then(setArt).catch(() => setError("We can preview PNG, JPG, WebP and SVG files. Send other formats with the quote form."));
  };

  const describe = () => `${shape}, text "${text.trim().replace(/\n/g, " / ")}"${art ? ", with my logo" : ""}, ${fabric} background, ${thread} thread, ${edge} ${border} border`;

  const quote = () =>
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const details = `My design: ${describe()}.`;
      const image = new File([blob], "my-patch-design.png", { type: "image/png" });
      window.dispatchEvent(new CustomEvent("quote-design", { detail: { image, details, product: "Embroidered patches" } }));
      document.getElementById("quote")?.scrollIntoView();
    });

  /** Saves the design as a PNG with a clear background, then opens it in the mockup studio. */
  const tryOn = () =>
    canvas.current?.toBlob((blob) => {
      const el = canvas.current;
      if (!blob || !el) return;
      saveImage(blob, "my-patch-design.png");
      const image = document.createElement("canvas");
      image.width = el.width;
      image.height = el.height;
      image.getContext("2d")!.drawImage(el, 0, 0);
      sendDesign({ image, details: describe() });
      router.push(mockupPath);
    }, "image/png");

  return (
    <div className="maker">
      <div className="stage">
        <canvas ref={canvas} width={S} height={S} role="img" aria-label={`Preview of your ${shape} patch reading ${text}`} />
      </div>
      <div className="controls">
        <div className="pair">
          <label>
            Your words
            <textarea rows={2} maxLength={30} value={text} onChange={(e) => setText(e.target.value)} />
          </label>
          <div>
            <label>
              Your logo
              <input type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(e) => load(e.target.files?.[0])} />
            </label>
            {art && <button className="plain" onClick={() => setArt(null)}>Remove logo</button>}
          </div>
        </div>
        <p className="error" role="alert">{error}</p>
        <Choice legend="Shape" name="shape" options={shapes} value={shape} onChange={setShape} />
        <Choice legend="Border" name="border" options={borderStyles} value={border} onChange={setBorder} />
        <div className="trio">
          <Choice swatches={colors} legend="Background" name="fabric" options={Object.keys(colors)} value={fabric} onChange={setFabric} />
          <Choice swatches={colors} legend="Lettering" name="thread" options={Object.keys(colors)} value={thread} onChange={setThread} />
          <Choice swatches={colors} legend="Edge" name="edge" options={Object.keys(colors)} value={edge} onChange={setEdge} />
        </div>
        <div className="maker-actions">
          <button className="btn" onClick={quote}>Get a quote for this patch</button>
          <button className="btn light" onClick={tryOn}>Try it in Mockup Studio</button>
        </div>
        <p className="note">This is a quick preview. We&rsquo;ll send a proper mockup for you to approve.</p>
      </div>
    </div>
  );
}
