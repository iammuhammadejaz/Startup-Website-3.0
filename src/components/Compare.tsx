"use client";

import Image from "next/image";
import { useState } from "react";

const pairs = {
  vector: {
    before: ["/art/cobra-skull-low.jpg", "A blocky, low-resolution picture of a cobra and skull", "Low-resolution image"],
    after: ["/art/cobra-skull.webp", "The cobra and skull as crisp vector art", "Vector art"],
    label: "Compare the low-resolution image with the vector art",
  },
  digitizing: {
    before: ["/art/dragon-flat.webp", "A flat dragon head design", "Your artwork"],
    after: ["/art/dragon-stitched.webp", "The same dragon head stitched in thread", "Stitched"],
    label: "Compare the artwork with the stitched version",
  },
};

export function Compare({ pair = "vector", eager }: { pair?: keyof typeof pairs; eager?: boolean }) {
  const [at, setAt] = useState(50);
  const { before, after, label } = pairs[pair];
  const loading = eager ? "eager" : "lazy";
  return (
    <div className="compare" style={{ "--at": `${at}%` } as React.CSSProperties}>
      <Image src={after[0]} alt={after[1]} width={1000} height={1000} sizes="(max-width: 1000px) 92vw, 620px" loading={loading} />
      <Image className="before" src={before[0]} alt={before[1]} width={1000} height={1000} sizes="(max-width: 1000px) 92vw, 620px" loading={loading} />
      <span>{before[2]}</span>
      <span>{after[2]}</span>
      <input type="range" min="0" max="100" value={at} aria-label={label} onChange={(e) => setAt(Number(e.target.value))} />
    </div>
  );
}
