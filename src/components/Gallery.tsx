"use client";

import Image from "next/image";
import { useState } from "react";
import type { Photo } from "@/lib/pages";

export function Filters({ types, value, onChange }: { types: string[]; value: string; onChange: (type: string) => void }) {
  return (
    <div className="filters" role="group" aria-label="Filter our work">
      {["All", ...types].map((t) => <button key={t} aria-pressed={t === value} onClick={() => onChange(t)}>{t}</button>)}
    </div>
  );
}

/** Homepage gallery: a mix under "All", and five pictures for each type. */
export function Gallery({ all, groups }: { all: Photo[]; groups: { type: string; items: Photo[] }[] }) {
  const [type, setType] = useState("All");
  const shown = groups.find((g) => g.type === type)?.items.slice(0, 5) ?? all;
  return (
    <>
      <Filters types={groups.map((g) => g.type)} value={type} onChange={setType} />
      <ul className="gallery" data-five={shown.length === 5}>
        {shown.map((p) => (
          <li key={p.src} className={p.cover ? "cover" : ""}>
            <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(max-width: 760px) 92vw, (max-width: 1000px) 46vw, 270px" />
            {p.sample && <small>Sample image</small>}
          </li>
        ))}
      </ul>
    </>
  );
}
