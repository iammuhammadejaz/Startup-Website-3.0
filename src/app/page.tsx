import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Banner } from "@/components/Banner";
import { Closing } from "@/components/Closing";
import { Compare } from "@/components/Compare";
import { Facts } from "@/components/Facts";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { ReviewSlider } from "@/components/ReviewSlider";
import { SiteHeader } from "@/components/SiteHeader";
import { PatchMaker } from "@/components/PatchMaker";
import { Pricing } from "@/components/Pricing";
import { QuoteLink } from "@/components/QuoteLink";
import { artworkPages, pageFor, patchPages, workPath, type ServicePage } from "@/lib/pages";
import { aboutPath, backings, company, companyId, definition, faqs, mockupPath, patchTypes, services, site, steps, team } from "@/lib/site";
import { featured, groups } from "@/lib/work";

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

export const metadata: Metadata = { alternates: { canonical: "/" } };

// Tells Google who runs the site.
const business = [{ "@context": "https://schema.org", "@type": "WebSite", name: site.name, url: site.url, publisher: { "@id": companyId } }, {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": companyId,
  name: site.name,
  description: definition,
  foundingDate: company.since,
  numberOfEmployees: { "@type": "QuantitativeValue", minValue: parseInt(company.people) },
  founder: { "@type": "Person", name: team[0].name, jobTitle: team[0].role },
  url: site.url,
  logo: `${site.url}/logo.png`,
  email: site.email,
  telephone: site.phone.href.replace("tel:", ""),
  contactPoint: [site.phone, site.whatsapp].map(({ href }) => ({
    "@type": "ContactPoint", contactType: "sales", telephone: href.replace(/^\D+/, "+"), email: site.email,
  })),
  address: {
    "@type": "PostalAddress",
    streetAddress: site.street,
    addressLocality: site.city,
    addressRegion: site.region,
    postalCode: site.zip,
    addressCountry: "US",
  },
  sameAs: [...site.social.map(([, url]) => url), site.trustpilotUrl],
}];

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} />
      <main id="main">
        <Banner />
        <Facts facts={[["Minimum order", site.minimum], ["Delivery", `${site.turnaround}, shipping included`], ["Quote and mockup", "Free"], ["Shipping", "Worldwide"]]} />
        <p className="wide-pad who">{definition} <Link href={aboutPath}>About us</Link></p>

        <section className="band design" id="make">
          <div>
            <h2>Design your custom patch</h2>
            <p>Type a name or drop in your logo. When it looks right, send it to us for a free quote.</p>
          </div>
          <PatchMaker start={{ text: "YOUR\nNAME", shape: "Cut to shape", fabric: "Aqua", thread: "Black", edge: "Black" }} />
        </section>

        <section className="band wear" aria-labelledby="wear">
          <div>
            <h2 id="wear">See it on a shirt, hoodie or hat?</h2>
            <p>Add your logo, choose the size and drag it into place. It&rsquo;s free, and you can download the picture.</p>
            <Link className="btn" href={mockupPath}>Open the mockup studio</Link>
          </div>
          <ul>
            <li><Image src="/mockup/scene-tshirt.webp" alt="Mockup of a bird patch on a navy t-shirt" width={760} height={732} sizes="(max-width: 760px) 45vw, 300px" /></li>
            <li><Image src="/mockup/scene-hoodie.webp" alt="Mockup of a dog patch on a red hoodie" width={716} height={798} sizes="(max-width: 760px) 45vw, 300px" /></li>
            <li><Image src="/mockup/scene-cap.webp" alt="Mockup of a coffee cup patch on a black cap" width={628} height={482} sizes="(max-width: 760px) 45vw, 300px" /></li>
          </ul>
        </section>

        <section className="band" id="patches">
          <h2>Choose your material</h2>
          <ul className="bento">
            {patchTypes.map(({ id, text }) => {
              const { path, hero } = pageFor(id);
              return (
                <li key={id}>
                  <div><h3>{id}</h3><p>{text}</p><Link className="more" href={path}>See {id.replace(/^(?!PVC|DTF)./, (c) => c.toLowerCase())}</Link></div>
                  {hero && <Image src={hero.src} alt={hero.alt} width={hero.w} height={hero.h} sizes="(max-width: 700px) 80vw, 460px" />}
                </li>
              );
            })}
            <li className="ask">
              <div><h3>Not sure?</h3><p>Send your design and tell us where it&rsquo;s going. We&rsquo;ll recommend a material.</p><QuoteLink product="Not sure yet">Ask for advice</QuoteLink></div>
            </li>
          </ul>
        </section>

        <section className="band work" id="work">
          <h2>Patches we&rsquo;ve made</h2>
          <Gallery all={featured} groups={groups} />
          <div className="more-work">
            <p>Like what you see? There&rsquo;s much more where this came from.</p>
            <Link href={workPath}>Browse our full portfolio <span aria-hidden="true">&rarr;</span></Link>
          </div>
        </section>

        <section className="band services" id="services">
          <div>
            <h2>We&rsquo;ll get your artwork ready</h2>
            {services.map((s) => (
              <article key={s.id}><h3>{s.id}</h3><p>{s.text}</p><Link href={pageFor(s.id).path}>See {s.id.toLowerCase()}</Link></article>
            ))}
          </div>
          <div className="s-pic"><Compare /></div>
        </section>

        <section className="band process">
          <h2>Four steps to finished patches</h2>
          <ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol>
          <div className="backing">
            <h3>Pick a backing</h3>
            <dl>{backings.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
          </div>
        </section>

        <Pricing />

        <section className="band reviews" aria-labelledby="r">
          <h2 id="r">Happy customers</h2>
          <ReviewSlider />
        </section>
        <Closing title="Get your free quote" questions={faqs} />
      </main>
      <Footer faq />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business).replace(/</g, "\\u003c") }} />
    </>
  );
}
