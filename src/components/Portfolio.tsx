"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { Filters } from "@/components/Gallery";
import type { Group } from "@/lib/work";

/** All our work, grouped by type. Clicking a picture opens it large. */
export function Portfolio({ groups }: { groups: Group[] }) {
  const [type, setType] = useState("All");
  const [at, setAt] = useState(0);
  const box = useRef<HTMLDialogElement>(null);
  // Show every type again on the next visit, so links to one type always find it.
  useEffect(() => () => { setType("All"); setAt(0); }, []);
  const shown = groups.filter((g) => type === "All" || g.type === type);
  const list = shown.flatMap((g) => g.items.map((photo) => ({ photo, group: g })));
  const open = list[at] ?? list[0];
  const step = (by: number) => setAt((at + by + list.length) % list.length);

  return (
    <>
      <Filters types={groups.map((g) => g.type)} value={type} onChange={(t) => { setType(t); setAt(0); }} />
      {shown.map((g) => (
        <section key={g.type} id={g.id} className="folio" aria-label={g.title}>
          <header><h2>{g.title}</h2><Link href={g.path}>About {g.title.replace(/^(?!PVC|DTF)./, (c) => c.toLowerCase())}</Link></header>
          <ul>
            {g.items.map((p, i) => (
              <li key={p.src} className={p.cover ? "cover" : ""}>
                <button aria-label={`Enlarge: ${p.alt}`} onClick={() => { setAt(list.findIndex((x) => x.photo === p)); box.current?.showModal(); }}>
                  <Image src={p.src} alt={p.alt} width={p.w} height={p.h} {...(p === groups[0].items[0] && { preload: true, fetchPriority: "high" as const })}
                    sizes={i && !(i === 7 && g.items.length === 10) ? "(max-width: 760px) 46vw, 330px" : p.cover ? "(max-width: 760px) 92vw, 660px" : "(max-width: 760px) 72vw, 520px"} />
                </button>
                {p.sample && <small>Sample image</small>}
              </li>
            ))}
          </ul>
        </section>
      ))}

      <dialog ref={box} className="viewer" aria-label="Enlarged picture"
        onClick={(e) => e.target === e.currentTarget && box.current?.close()}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}>
        <div>
          <Image key={open.photo.src} src={open.photo.src} alt={open.photo.alt} width={open.photo.w} height={open.photo.h} sizes="(max-width: 760px) 92vw, 900px" />
          <p><b>{open.photo.alt}</b>{open.group.title}{open.photo.sample && " · Sample image"}</p>
          <div className="actions">
            <button className="btn light" onClick={() => step(-1)}>Previous</button>
            <button className="btn light" onClick={() => step(1)}>Next</button>
            <a className="btn" href="#quote" onClick={() => box.current?.close()}>Get a quote</a>
            <button className="btn light" onClick={() => box.current?.close()}>Close</button>
          </div>
        </div>
      </dialog>
    </>
  );
}
