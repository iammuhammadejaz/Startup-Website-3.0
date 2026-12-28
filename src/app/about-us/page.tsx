import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Closing } from "@/components/Closing";
import { Facts } from "@/components/Facts";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { TeamCards } from "@/components/TeamCards";
import { artworkPages, patchPages, shareImage, work, workPath, type ServicePage } from "@/lib/pages";
import { aboutPath, company, definition, reasons, site } from "@/lib/site";

const title = `About Us: Custom Patches Since ${company.since} | Patch Makers`;
const description = `Patch Makers has made custom patches and artwork since ${company.since}. Read our story, see how we work and meet the team behind your order.`;

export const metadata: Metadata = {
  title, description, alternates: { canonical: aboutPath },
  openGraph: { title, description, url: aboutPath, type: "website", images: [shareImage(aboutPath, "Patches made by Patch Makers")] },
};

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

function Patch({ name, alt, sizes }: { name: Parameters<typeof work>[0]; alt: string; sizes: string }) {
  const { src, w, h } = work(name, alt);
  return <Image src={src} alt={alt} width={w} height={h} sizes={sizes} loading="eager" />;
}

export default function AboutUs() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={aboutPath} />
      <main id="main">
        <section className="wide-pad about-top">
          <div>
            <h1>Making patches since {company.since}</h1>
            <p>{definition} We turn logos, sketches and ideas into patches people are proud to wear.</p>
          </div>
          <div className="about-patches">
            <Patch name="embroidery/parrot" alt="Embroidered parrot in a striped shirt and bow tie" sizes="(max-width: 1000px) 40vw, 300px" />
            <Patch name="chenille/tiger" alt="Roaring tiger chenille patch" sizes="(max-width: 1000px) 40vw, 300px" />
            <Patch name="leather/northern-coast" alt="Round leather patch with an anchor and compass" sizes="(max-width: 1000px) 34vw, 240px" />
          </div>
        </section>
        <Facts facts={[["Founded", company.since], ["Team members", company.people], ["Happy customers", company.customers], ["Finished projects", company.projects]]} />

        <section className="band about-story">
          <div>
            <h2>Our story</h2>
            <Image src="/photo/embroidery-machines.webp" alt="Row of embroidery machines stitching a design onto dark fabric" width={1024} height={1535} sizes="(max-width: 1000px) 92vw, 520px" />
          </div>
          <div>
            <p className="lead">Patch Makers began in {company.since}. The job has stayed the same ever since: take somebody&rsquo;s idea and turn it into something they can wear.</p>
            <p>Since then we&rsquo;ve finished more than 1,000 projects for over 550 customers. Some people arrive with a finished logo. Others send a photo, a rough sketch or just a few words, and we work out the rest together.</p>
            <p>Today we&rsquo;re a team of more than 55 people. Our office is in {site.city}, Wyoming, and our production houses are in Pakistan and China. We make embroidered, PVC, chenille, leather, woven and sublimation patches, along with DTF sheets.</p>
            <p>We look after the artwork too. Our digitizers and designers work in {company.software.slice(0, -1).join(", ")} and {company.software.at(-1)} to get every file ready before a single stitch is made.</p>
            <p>However big or small your order is, you&rsquo;ll deal with our team from the first quote to delivery. You see a mockup first, and we only start once you&rsquo;re happy with it.</p>
            <Link className="more" href={workPath}>See our work</Link>
          </div>
        </section>

        <section className="band process about-why">
          <h2>Why people choose us</h2>
          <dl>{reasons.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>
        </section>

        <section className="band about-team">
          <h2>Our expert team would like to hear from you!</h2>
          <TeamCards />
          <div className="actions">
            <a className="btn" href="#quote">Get a free quote</a>
            <a className="btn light" href={site.whatsapp.href}>Chat on WhatsApp</a>
          </div>
        </section>
        <Closing title="Tell us your idea" />
      </main>
      <Footer />
    </>
  );
}
