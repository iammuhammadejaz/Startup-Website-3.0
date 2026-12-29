"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { reviews, site } from "@/lib/site";

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);

/** A row of reviews that only moves when the visitor swipes, scrolls or presses the arrows. */
export function ReviewSlider() {
  const row = useRef<HTMLUListElement>(null);
  const [ends, setEnds] = useState({ start: true, end: false });

  useEffect(() => {
    const el = row.current!;
    const check = () => setEnds({ start: el.scrollLeft < 4, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 4 });
    // Also runs once right away.
    const resized = new ResizeObserver(check);
    resized.observe(el);
    el.addEventListener("scroll", check, { passive: true });
    return () => {
      resized.disconnect();
      el.removeEventListener("scroll", check);
    };
  }, []);

  const move = (way: 1 | -1) => {
    const el = row.current!;
    const [first, second] = el.children as HTMLCollectionOf<HTMLElement>;
    el.scrollBy({ left: way * (second.offsetLeft - first.offsetLeft) });
  };

  return (
    <>
      <ul className="slider" ref={row} tabIndex={0} aria-label="Customer reviews">
        {reviews.map((r) => (
          <li key={r.name}>
            <figure>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                {r.photo
                  ? <Image src={r.photo} alt="" width={144} height={144} sizes="72px" />
                  : <i aria-hidden="true">{initials(r.name)}</i>}
                {r.name}
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
      <div className="slider-foot">
        <a className="more-reviews" href={site.reviewsUrl} target="_blank" rel="noopener">Read more customer stories</a>
        {!(ends.start && ends.end) && (
          <div>
            {/* aria-disabled keeps keyboard focus on the button at either end. */}
            <button type="button" aria-label="Previous review" aria-disabled={ends.start} onClick={() => move(-1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" /></svg></button>
            <button type="button" aria-label="Next review" aria-disabled={ends.end} onClick={() => move(1)}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" /></svg></button>
          </div>
        )}
      </div>
    </>
  );
}
