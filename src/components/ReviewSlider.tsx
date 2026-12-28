import Image from "next/image";
import { reviews, site } from "@/lib/site";

const initials = (name: string) => name.split(" ").map((w) => w[0]).join("").slice(0, 2);
// The row is repeated so the loop has no gap, even on very wide screens.
const copies = [0, 1, 2, 3];

export function ReviewSlider() {
  return (
    <>
      <div className="slider" tabIndex={0} role="group" aria-label="Customer reviews">
        <div className="track">
          {copies.map((copy) => (
            <ul key={copy} aria-hidden={copy > 0 || undefined}>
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
          ))}
        </div>
      </div>
      <a className="more-reviews" href={site.reviewsUrl} target="_blank" rel="noopener">Read more customer stories</a>
    </>
  );
}
