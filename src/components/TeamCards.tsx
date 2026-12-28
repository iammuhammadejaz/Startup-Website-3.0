"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { team } from "@/lib/site";

/** Team photos. The cards rise in one after another when they come into view. */
export function TeamCards() {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const el = list.current!;
    // Only hides cards that are still below the screen, so nothing visible blinks out.
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.waiting = "true";
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      delete el.dataset.waiting;
      seen.disconnect();
    }, { threshold: 0.15 });
    seen.observe(el);
    return () => {
      seen.disconnect();
      delete el.dataset.waiting;
    };
  }, []);

  return (
    <ul ref={list}>
      {team.map((p) => (
        <li key={p.name}>
          <Image src={p.photo} alt={p.name} width={p.size[0]} height={p.size[1]} sizes="(max-width: 760px) 44vw, 270px" />
          <div><h3>{p.name}</h3><p>{p.role}</p></div>
        </li>
      ))}
    </ul>
  );
}
