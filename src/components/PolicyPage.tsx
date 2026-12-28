import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { artworkPages, patchPages, type ServicePage } from "@/lib/pages";
import { site } from "@/lib/site";

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

export function policyMetadata(name: string, description: string, path: string): Metadata {
  const title = `${name} | ${site.name}`;
  return {
    title, description, alternates: { canonical: path },
    openGraph: { title, description, url: path, type: "website", images: ["/opengraph-image.png"] },
  };
}

export const Email = () => <a href={`mailto:${site.email}`}>{site.email}</a>;

/** The frame around every store policy: header, title, text and quote form. */
export function PolicyPage({ title, intro, updated, path, children }: { title: string; intro: string; updated: string; path: string; children: React.ReactNode }) {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={path} />
      <main id="main">
        <section className="wide-pad folio-top">
          <h1>{title}</h1>
          <p>{intro} Last updated {updated}.</p>
        </section>
        <article className="wide-pad legal">{children}</article>
        <Closing title="Get your free quote" />
      </main>
      <Footer />
    </>
  );
}
