"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Choice } from "@/components/Choice";
import { takeDesign } from "@/lib/handoff";
import { backdrops, colors, drawMockup, dye, measure, picture, prepare, products, S, type Art, type Blank, type Place } from "@/lib/mockup";
import { openImage, saveImage } from "@/lib/save-image";

const ours = [
  ["/cut/chen-two.webp", "Saint Bernard patch"], ["/cut/chen-six.webp", "Yellow and pink bird patch"], ["/cut/emb-one.webp", "Framed tiger patch"],
  ["/cut/lea-two.webp", "Round coffee cup patch"], ["/cut/sub-six.webp", "Horned mask patch"], ["/cut/chen-four.webp", "Avocado toast patch"],
] as const;
const names = products.map((p) => p.name);
const firstSpot = (i: number): [string, Place] => {
  const [name, s] = Object.entries(products[i].spots)[0];
  return [name, { x: s.x, y: s.y, inches: s.inches, turn: s.turn ?? 0 }];
};
const nice = (n: number) => `${n} ${n === 1 ? "inch" : "inches"}`;

export function MockupStudio() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const area = useRef<HTMLDivElement>(null);
  const file = useRef<HTMLInputElement>(null);
  const grab = useRef<{ mode: "move" | "size"; x: number; y: number; from: Place } | null>(null);
  const [index, setIndex] = useState(0);
  const [color, setColor] = useState("Navy");
  const [backdrop, setBackdrop] = useState("Mist");
  const [chosen, setChosen] = useState<string>(ours[0][0]);
  // Kept apart, so a sample that loads late can never replace the visitor's own picture.
  const [own, setOwn] = useState<Art | null>(null);
  const [sampleArt, setSampleArt] = useState<Art | null>(null);
  const art = chosen ? sampleArt : own;
  /** Describes the patch when it came from the patch designer. */
  const [designed, setDesigned] = useState("");
  const [noWhite, setNoWhite] = useState(true);
  const [spot, setSpot] = useState(() => firstSpot(0)[0]);
  const [place, setPlace] = useState(() => firstSpot(0)[1]);
  const [blank, setBlank] = useState<{ index: number; made: Blank } | null>(null);
  const [error, setError] = useState("");

  const product = products[index];
  const logo = art && ((noWhite && art.cutOut) || art.full);
  const box = logo && measure(logo, product, place.inches);
  const ready = blank?.index === index;
  const uploaded = !chosen && !designed && !!art;

  useEffect(() => {
    // Waits a frame so the design replaces the sample after the page is ready.
    const frame = requestAnimationFrame(() => {
      const design = takeDesign();
      const made = design && prepare(design.image);
      if (!made) return;
      setChosen("");
      setDesigned(design.details);
      setOwn(made);
      if (file.current) file.current.value = "";
    });
    return () => cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    let stale = false;
    dye(products[index].file, colors[color])
      .then((made) => !stale && setBlank({ index, made }))
      .catch(() => !stale && setError("The product picture didn't load. Check your connection and refresh the page."));
    return () => { stale = true; };
  }, [index, color]);

  useEffect(() => {
    if (!chosen) return;
    let stale = false;
    picture(chosen)
      .then((img) => !stale && setSampleArt(prepare(img)))
      .catch(() => !stale && setError("That design didn't load. Please try another one."));
    return () => { stale = true; };
  }, [chosen]);

  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c || !blank || blank.index !== index) return;
    const frame = requestAnimationFrame(() => drawMockup(c, { blank: blank.made, backdrop: backdrops[backdrop], art: logo, product, place }));
    return () => cancelAnimationFrame(frame);
  }, [blank, index, backdrop, logo, product, place]);

  const pick = (name: string) => {
    const i = names.indexOf(name);
    const [s, p] = firstSpot(i);
    setIndex(i);
    setSpot(s);
    setPlace(p);
  };
  const goTo = (name: string) => {
    const s = product.spots[name];
    setSpot(name);
    setPlace({ x: s.x, y: s.y, inches: s.inches, turn: s.turn ?? 0 });
  };
  const resize = (inches: number) => setPlace((p) => ({ ...p, inches: Math.min(product.max, Math.max(1, Math.round(inches * 4) / 4)) }));
  /** Moves the logo, as long as its middle stays on the product. */
  const moveTo = (x: number, y: number) => {
    if (x < 0 || y < 0 || x > 999 || y > 999 || !blank?.made.solid(x, y)) return;
    setSpot("");
    setPlace((p) => ({ ...p, x, y }));
  };

  const upload = async (file?: File) => {
    if (!file) return;
    setError("");
    try {
      const made = prepare(await openImage(file));
      if (!made) return setError("That picture looks empty. Please try another file.");
      setChosen("");
      setDesigned("");
      setNoWhite(true);
      setOwn(made);
    } catch {
      setError("We can preview PNG, JPG, WebP and SVG files. Send other formats with the quote form.");
    }
  };

  const sample = (src: string) => {
    setError("");
    setDesigned("");
    setChosen(src);
    if (file.current) file.current.value = "";
  };

  const start = (mode: "move" | "size", e: React.PointerEvent) => {
    if (e.button) return;
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { mode, x: e.clientX, y: e.clientY, from: place };
  };
  const drag = (e: React.PointerEvent) => {
    const g = grab.current, room = area.current?.getBoundingClientRect();
    if (!g || !room) return;
    const k = 1000 / room.width;
    if (g.mode === "move") return moveTo(g.from.x + (e.clientX - g.x) * k, g.from.y + (e.clientY - g.y) * k);
    const cx = room.left + g.from.x / k, cy = room.top + g.from.y / k;
    const before = Math.hypot(g.x - cx, g.y - cy);
    resize((g.from.inches * Math.hypot(e.clientX - cx, e.clientY - cy)) / Math.max(before, 1));
  };
  const drop = () => { grab.current = null; };
  const nudge = (e: React.KeyboardEvent) => {
    const step = { ArrowLeft: [-6, 0], ArrowRight: [6, 0], ArrowUp: [0, -6], ArrowDown: [0, 6] }[e.key];
    if (!step) return;
    e.preventDefault();
    moveTo(place.x + step[0], place.y + step[1]);
  };

  const where = spot ? spot.toLowerCase() : "custom position";
  const quote = () =>
    canvas.current?.toBlob((blob) => {
      if (!blob) return;
      const image = new File([blob], "my-mockup.jpg", { type: "image/jpeg" });
      const whose = designed ? `the patch I made (${designed})` : uploaded ? "my own logo" : "one of your sample designs";
      const details = `My design: ${whose} on a ${color.toLowerCase()} ${product.name.toLowerCase()}, ${where}, about ${nice(place.inches)}.`;
      window.dispatchEvent(new CustomEvent("quote-design", { detail: { image, details, product: designed ? "Embroidered patches" : "Not sure yet" } }));
      document.getElementById("quote")?.scrollIntoView();
    }, "image/jpeg", 0.92);
  const download = () => canvas.current?.toBlob((blob) => blob && saveImage(blob, `my-${product.file}-mockup.png`), "image/png");

  return (
    <div className="studio">
      <div className="studio-view" style={{ background: backdrops[backdrop] }}>
        <div className="studio-area" ref={area}>
          <canvas ref={canvas} width={S} height={S} role="img" aria-label={`Your logo on a ${color.toLowerCase()} ${product.name.toLowerCase()}, ${where}`} />
          {ready && box && (
            <div className="studio-logo" style={{ left: `${place.x / 10}%`, top: `${place.y / 10}%`, width: `${box.w / 10}%`, height: `${box.h / 10}%`, rotate: `${place.turn}deg` }}>
              <button aria-label="Move the logo. Drag it, or use the arrow keys." onKeyDown={nudge} onPointerDown={(e) => start("move", e)} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} />
              <i aria-hidden="true" onPointerDown={(e) => start("size", e)} onPointerMove={drag} onPointerUp={drop} onPointerCancel={drop} />
            </div>
          )}
        </div>
        <p>Drag the logo to move it. Pull the corner to resize it.</p>
      </div>

      <div className="controls">
        <Choice legend="Product" name="product-type" options={names} value={product.name} onChange={pick} />
        <div>
          <label className="studio-file">
            Your logo
            <input ref={file} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" onChange={(e) => upload(e.target.files?.[0])} />
          </label>
          {uploaded && art.cutOut && (
            <label className="tick"><input type="checkbox" checked={noWhite} onChange={(e) => setNoWhite(e.target.checked)} /> Remove white background</label>
          )}
          <p className="error" role="alert">{error}</p>
        </div>
        <fieldset className="studio-ours">
          <legend>Or try one of ours</legend>
          {ours.map(([src, name]) => (
            <label key={src} title={name}>
              <input type="radio" name="sample" checked={chosen === src} onChange={() => sample(src)} aria-label={name} />
              <span><Image src={src} alt="" width={64} height={64} /></span>
            </label>
          ))}
        </fieldset>
        <Choice legend="Position" name="spot" options={Object.keys(product.spots)} value={spot} onChange={goTo} />
        <label className="studio-size">
          <span>Size <output>about {nice(place.inches)}</output></span>
          <input type="range" aria-label="Patch size" min={1} max={product.max} step={0.25} value={place.inches} aria-valuetext={`about ${nice(place.inches)}`} onChange={(e) => resize(+e.target.value)} />
        </label>
        <Choice legend="Product color" name="product-color" options={Object.keys(colors)} value={color} onChange={setColor} swatches={colors} />
        <Choice legend="Background" name="backdrop" options={Object.keys(backdrops)} value={backdrop} onChange={setBackdrop} swatches={backdrops} />
        <div className="maker-actions">
          <button className="btn" disabled={!ready} onClick={quote}>Get a quote with this mockup</button>
          <button className="btn light" disabled={!ready} onClick={download}>Download mockup</button>
        </div>
        <p className="note">Left and right are the wearer&rsquo;s. Sizes and colors are close, not exact. We&rsquo;ll send a proper mockup for you to approve.</p>
      </div>
    </div>
  );
}
