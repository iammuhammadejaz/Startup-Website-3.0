"use client";

import { useEffect, useRef } from "react";

/** The black strip of key facts. Each one slides in when the strip comes into view. */
export function Facts({ facts }: { facts: [string, string][] }) {
  const strip = useRef<HTMLDListElement>(null);

  useEffect(() => {
    const el = strip.current!;
    let first = true;
    const seen = new IntersectionObserver(([entry]) => {
      // The slide already plays once on page load, so only replay it on later visits.
      if (entry.isIntersecting && !first) {
        const parts = el.querySelectorAll<HTMLElement>("dt, dd");
        parts.forEach((p) => { p.style.animation = "none"; });
        void el.offsetWidth; // makes the browser notice the reset, so the slide starts again
        parts.forEach((p) => { p.style.animation = ""; });
      }
      first = false;
    });
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  return (
    <dl className="wide-pad s-facts" ref={strip}>
      {facts.map(([title, detail]) => <div key={title}><dt>{title}</dt><dd>{detail}</dd></div>)}
    </dl>
  );
}
