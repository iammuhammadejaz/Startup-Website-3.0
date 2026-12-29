import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { Compare } from "@/components/Compare";
import { Facts } from "@/components/Facts";
import { Footer } from "@/components/Footer";
import { Pricing } from "@/components/Pricing";
import { SiteHeader } from "@/components/SiteHeader";
import { artworkPages, artworkSteps, home, pages, patchPages, workPath, type ServicePage } from "@/lib/pages";
import { backings, companyId, popularBacking, site, steps } from "@/lib/site";
import { groups } from "@/lib/work";

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

export function ServiceView({ page }: { page: ServicePage }) {
  const isPatch = page.kind === "patch";
  // Full brand boards need more room than a single patch.
  const wide = page.product === "Graphic design";
  const folio = groups.find((g) => g.path === page.path);
  const related = (isPatch ? patchPages : artworkPages).filter((p) => p !== page);
  const section = isPatch ? { name: "Patches", path: `${home}#patches` } : { name: "Artwork services", path: `${home}#services` };
  const schema = [{
    "@context": "https://schema.org", "@type": "Service", name: page.title, description: page.description,
    url: site.url + page.path, provider: { "@type": "Organization", "@id": companyId, name: site.name, url: site.url },
  }, {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [["Home", site.url], [section.name, site.url + section.path], [page.menu, site.url + page.path]].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
  }];
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={page.path} />
      <main id="main" style={{ "--tint": page.tint } as React.CSSProperties}>
        <section className="wide-pad s-hero">
          <div>
            <nav aria-label="Breadcrumb"><Link href={home}>Home</Link> / <Link href={section.path}>{section.name}</Link></nav>
            <h1>{page.h1}</h1>
            <p>{page.intro}</p>
            <a className="btn" href="#quote">Get a free quote</a>
          </div>
          {page.tool ? (
            <div className="s-pic"><Compare pair={page.tool} eager /></div>
          ) : page.hero && (
            <div className="s-pic">
              <Image className={page.hero.cover ? "cover" : ""} src={page.hero.src} alt={page.hero.alt} width={page.hero.w} height={page.hero.h}
              sizes="(max-width: 900px) 90vw, 620px" preload fetchPriority="high" />
              {page.hero.sample && <small>Sample image</small>}
            </div>
          )}
        </section>
        <Facts facts={page.facts} />

        <section className="band">
          <h2>{page.choicesTitle}</h2>
          <ul className="s-choices" data-count={page.choices.length}>{page.choices.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ul>
        </section>

        <section className="band s-fit">
          <div>
            <h2>Best for</h2>
            <ul>{page.goodFor.map((g) => <li key={g}>{g}</li>)}</ul>
          </div>
          <div>
            <h2>Consider instead</h2>
            {page.instead.map(([path, why]) => {
              const other = pages.find((p) => p.path === path)!;
              return <Link key={path} href={path}><span>{why}</span><b>See {other.menu.replace(/^(?!PVC|DTF)./, (c) => c.toLowerCase())}</b></Link>;
            })}
          </div>
        </section>

        {page.photos.length > 1 && (
          <section className="band s-work">
            <h2>{page.photosTitle ?? (isPatch ? "Patches we’ve made" : "Work we’ve done")}</h2>
            <ul data-count={page.photos.length} data-wide={wide}>
              {page.photos.map((p) => (
                <li key={p.src} className={p.cover ? "cover" : ""}><Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes={wide ? "(max-width: 760px) 92vw, 640px" : "(max-width: 700px) 45vw, 330px"} />{p.sample && <small>Sample image</small>}</li>
              ))}
            </ul>
            <Link className="btn" href={folio ? `${workPath}#${folio.id}` : workPath}>Browse our portfolio</Link>
          </section>
        )}
        <section className="band process">
          <h2>How it works</h2>
          <ol>{(isPatch ? steps : artworkSteps).map(([t, d]) => (
            <li key={t}><h3>{page.product === "DTF sheets" ? t.replace("patches", "sheets") : t}</h3>
              <p>{page.product === "DTF sheets" && d.includes(site.turnaround) ? `DTF sheets arrive in ${site.dtf.turnaround} after you approve the design, production and shipping included.` : d}</p></li>
          ))}</ol>
          {isPatch && page.product !== "DTF sheets" && (
            <div className="backing">
              <h3>Pick a backing</h3>
              <dl>{backings.map(([t, d]) => <div key={t}><dt>{t}{t === popularBacking && <> <span>Most popular</span></>}</dt><dd>{d}</dd></div>)}</dl>
            </div>
          )}
        </section>

        {isPatch && page.product !== "DTF sheets" && <Pricing />}

        <Closing title={`Get a quote for ${page.menu.replace(/^(?!PVC|DTF)./, (c) => c.toLowerCase())}`}
          product={page.product} questions={page.faqs}>
          <section className="band s-related">
            <h2>{isPatch ? "Other patch types" : "Other artwork services"}</h2>
            <ul>
              {related.map((p) => (
                <li key={p.path} style={{ background: p.tint }}>
                  <Link href={p.path}>
                    <Image src={p.hero?.src ?? "/work/vector/koi.webp"} alt="" width={p.hero?.w ?? 1000} height={p.hero?.h ?? 1000} sizes="220px" />
                    {p.menu}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </Closing>
      </main>
      <Footer faq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    </>
  );
}
