import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { Portfolio } from "@/components/Portfolio";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { artworkPages, patchPages, shareImage, workPath, type ServicePage } from "@/lib/pages";
import { groups } from "@/lib/work";

const title = "See Our Work: Custom Patch Portfolio | Patch Makers";
const description = "Browse custom embroidered, chenille, sublimation, leather, PVC and woven patches, plus DTF sheets, digitizing and vector art.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: workPath },
  openGraph: { title, description, url: workPath, type: "website", images: [shareImage(workPath, "Patches made by Patch Makers")] },
};

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

export default function OurWork() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={workPath} />
      <main id="main">
        <section className="wide-pad folio-top">
          <h1>See our work</h1>
          <p>Patches, transfers and artwork in every style we offer. Pick a type, or click any picture to see it larger.</p>
        </section>
        <div className="wide-pad folio-body"><Portfolio groups={groups} /></div>
        <Closing title="Get your free quote" />
      </main>
      <Footer />
    </>
  );
}
