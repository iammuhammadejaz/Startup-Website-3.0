import Image from "next/image";
import Link from "next/link";
import { workPath } from "@/lib/pages";

// Real customer patches only. Positions are in globals.css, in this order.
const patches = [
  ["emb-fiveteeen", "Embroidered flaming heart patches", 853, 631],
  ["sub-six", "Sublimation patch of a horned mask", 819, 1068],
  ["chen-six", "Yellow and pink bird chenille patch", 896, 840],
  ["chen-two", "Saint Bernard chenille patch", 866, 746],
  ["lea-two", "Round black leather patch with a coffee cup", 862, 865],
  ["emb-eight", "Embroidered pink and blue cowboy boots", 819, 805],
] as const;

export function Banner() {
  return (
    <section className="banner">
      {patches.map(([file, alt, w, h]) => (
        <Image key={file} src={`/cut/${file}.webp`} alt={alt} width={w} height={h} sizes="(max-width: 1000px) 48vw, 24vw" // Phones hide the last patch, so they never need to download it.
          loading={file === "emb-eight" ? "lazy" : "eager"}
          // Only the largest picture is fetched first. "low" stops React from preloading the others.
          fetchPriority={file === "chen-two" ? "high" : "low"} />
      ))}
      <div>
        <h1>Custom patches made from your artwork</h1>
        <p>Embroidered, PVC, chenille, leather, woven and more, for teams, brands, clubs and businesses. Send your design and get a free quote and mockup.</p>
        <div className="actions">
          <a className="btn" href="#quote">Get a free quote</a>
          <Link className="btn light" href={workPath}>See our work</Link>
        </div>
      </div>
    </section>
  );
}
