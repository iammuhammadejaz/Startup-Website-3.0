import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Closing } from "@/components/Closing";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { artworkPages, patchPages, shareImage, type ServicePage } from "@/lib/pages";
import { address, contactPath, site } from "@/lib/site";

const title = "Contact Us: Free Patch Quotes and Help | Patch Makers";
const description = "Talk to Patch Makers by phone, WhatsApp or email, or send a message online. Ask a question or get a free quote and mockup for your custom patches.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: contactPath },
  openGraph: { title, description, url: contactPath, type: "website", images: [shareImage(contactPath, "Contact Patch Makers")] },
};

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

const ways = [
  { name: "Call us", detail: site.phone.label, href: site.phone.href, icon: <path d="M6.5 3.5h3l1.6 4.2-2 1.6a12.5 12.5 0 0 0 5.6 5.6l1.6-2 4.2 1.6v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z" /> },
  { name: "WhatsApp", detail: `${site.whatsapp.label} (${site.whatsapp.answeredBy})`, href: site.whatsapp.href, icon: <path fill="currentColor" stroke="none" d="M17.472 14.382c-.297-.149-1.758-.867-2.030-.967-.273-.099-.471-.148-.670.150-.197.297-.767.966-.940 1.164-.173.199-.347.223-.644.075-.297-.150-1.255-.463-2.390-1.475-.883-.788-1.480-1.761-1.653-2.059-.173-.297-.018-.458.130-.606.134-.133.298-.347.446-.520.149-.174.198-.298.298-.497.099-.198.050-.371-.025-.520-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.500-.669-.510-.173-.008-.371-.010-.570-.010-.198 0-.520.074-.792.372-.272.297-1.040 1.016-1.040 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.200 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.360.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.570-.347m-5.421 7.403h-.004a9.870 9.870 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.860 9.860 0 0 1-1.510-5.260c.001-5.450 4.436-9.884 9.888-9.884 2.640 0 5.122 1.030 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.450-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.050 0C5.495 0 .160 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 0 0-3.480-8.413z" /> },
  { name: "Email", detail: site.email, href: `mailto:${site.email}`, icon: <><rect x="3" y="5" width="18" height="14" rx="2.5" /><path d="M3.5 7l8.5 6.5L20.5 7" /></> },
  { name: "Office", detail: address, icon: <><path d="M12 21.5s7-6.5 7-11.5a7 7 0 0 0-14 0c0 5 7 11.5 7 11.5z" /><circle cx="12" cy="10" r="2.6" /></> },
];

/** A link, or plain text for the office address. */
function ContactCard({ href, children }: { href?: string; children: ReactNode }) {
  return href ? <a href={href}>{children}</a> : <div>{children}</div>;
}

export default function ContactUs() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={contactPath} />
      <main id="main">
        <section className="wide-pad contact-top">
          <h1>Contact us</h1>
          <p>Got a question, an idea or a tight deadline? Get in touch the way that suits you.<br /><b>Business hours:</b> {site.hours}. <b>Chat support:</b> {site.chat}.</p>
          <ul>
            {ways.map((w) => (
              <li key={w.name}>
                <ContactCard href={w.href}>
                  <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{w.icon}</svg>
                  <b>{w.name}</b>
                  <span>{w.detail}</span>
                </ContactCard>
              </li>
            ))}
          </ul>
        </section>
        <Closing title="Send us a message" intro="Ask a question or tell us about your patches. If you don’t know the details yet, leave them blank." general />
      </main>
      <Footer />
    </>
  );
}
