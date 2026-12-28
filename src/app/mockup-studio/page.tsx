import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { MockupStudio } from "@/components/MockupStudio";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { artworkPages, patchPages, shareImage, type ServicePage } from "@/lib/pages";
import { mockupPath } from "@/lib/site";

const title = "Free Mockup Studio: T-Shirts, Hoodies, Hats | Patch Makers";
const description = "See your logo on a t-shirt, hoodie, jacket, cap, beanie or tote bag. Upload it, choose the size and position, then download your free mockup.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: mockupPath },
  openGraph: { title, description, url: mockupPath, type: "website", images: [shareImage(mockupPath, "Patch mockups on a t-shirt, hoodie and cap")] },
};

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

export default function MockupStudioPage() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={mockupPath} />
      <main id="main">
        <section className="wide-pad studio-top">
          <h1>Mockup studio</h1>
          <p>See your logo on a t-shirt, hoodie or hat before you order. Upload it, move it where you want it, and save the picture for free.</p>
          <MockupStudio />
        </section>
        <Closing title="Get your free quote" />
      </main>
      <Footer />
    </>
  );
}
