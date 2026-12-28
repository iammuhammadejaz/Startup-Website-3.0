import type { Metadata } from "next";
import { Closing } from "@/components/Closing";
import { Footer } from "@/components/Footer";
import { SiteHeader } from "@/components/SiteHeader";
import { artworkPages, patchPages, type ServicePage } from "@/lib/pages";
import { address, privacyPath, site } from "@/lib/site";

const title = "Privacy Policy | Patch Makers";
const description = "What Patch Makers collects when you ask for a quote, how we use it, who we share it with, and how to ask us to correct or delete it.";

export const metadata: Metadata = {
  title, description, alternates: { canonical: privacyPath },
  openGraph: { title, description, url: privacyPath, type: "website", images: ["/opengraph-image.png"] },
};

const links = (list: ServicePage[]) => list.map(({ menu, path }) => ({ menu, path }));

// Keep this page true. Update it, and the date, if you add analytics, ads, cookies, online payment or accounts.
export default function PrivacyPolicy() {
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <SiteHeader patches={links(patchPages)} artwork={links(artworkPages)} current={privacyPath} />
      <main id="main">
        <section className="wide-pad folio-top">
          <h1>Privacy policy</h1>
          <p>What we collect, why we need it and the choices you have. Last updated December 24, 2026.</p>
        </section>
        <article className="wide-pad legal">
          <h2>The short version</h2>
          <ul>
            <li>We collect what you send us so we can quote for and make your order.</li>
            <li>We don&rsquo;t sell your personal information.</li>
            <li>This website doesn&rsquo;t use advertising or analytics trackers.</li>
            <li>You can ask us to show, correct or delete your information at any time.</li>
          </ul>

          <h2>Who we are</h2>
          <p>{site.name} makes custom patches and provides digitizing, vector art and graphic design. Our office is at {address}, USA. In this policy, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {site.name}.</p>

          <h2>What we collect</h2>
          <h3>When you ask for a quote</h3>
          <p>We ask for your name, email address and phone number, and what you need. You can also give us the quantity, size, backing, notes and an artwork file or a link to one.</p>
          <h3>When you contact us another way</h3>
          <p>If you call, email or message us on WhatsApp or social media, we receive your contact details and whatever you choose to tell us.</p>
          <h3>When you place an order</h3>
          <p>We also need a delivery address and a record of your order and payment. There is no checkout on this website, so please don&rsquo;t send card numbers through the quote form.</p>
          <h3>When you visit the website</h3>
          <p>The company that hosts our website may automatically record technical details, such as your IP address, browser type and the time of your visit, to keep the site running and secure.</p>
          <h3>When you use the patch designer or mockup studio</h3>
          <p>Your words and logo stay on your own device while you design. They reach us only if you attach the design or mockup to a quote request and send it.</p>

          <h2>How we use it</h2>
          <ul>
            <li>To reply to you and prepare your quote and mockup</li>
            <li>To make, deliver and support your order</li>
            <li>To help with reorders</li>
            <li>To keep business, tax and accounting records</li>
            <li>To protect the website from spam and misuse</li>
          </ul>

          <h2>Your artwork</h2>
          <p>We use the artwork you send to prepare your quote, mockup and order. If you don&rsquo;t want your finished patches shown in our portfolio, tell us and we&rsquo;ll leave them out.</p>

          <h2>Who we share it with</h2>
          <p>We share only what each of these needs to do its job:</p>
          <ul>
            <li><b>Our production houses</b> in Pakistan and China, which need your design and order details to make your patches</li>
            <li><b>Delivery companies</b>, which need your name, address and contact details</li>
            <li><b>Payment providers</b>, such as PayPal, which process your payment under their own policies</li>
            <li><b>Website and email providers</b>, which host this site and deliver your quote request to us</li>
            <li><b>Authorities or advisers</b>, when the law requires it or to protect our legal rights</li>
          </ul>

          <h2>Where it goes</h2>
          <p>We work with customers and partners around the world, so your information may be handled in the United States, Pakistan, China and other countries where our providers operate. Privacy laws there may differ from those where you live.</p>

          <h2>How long we keep it</h2>
          <p>We keep your information for as long as we need it to answer you, complete your order, help with reorders and meet our legal and accounting duties. You can ask us to delete it sooner, and we&rsquo;ll do so unless we have to keep it by law.</p>

          <h2>Cookies and tracking</h2>
          <p>This website doesn&rsquo;t set advertising or analytics cookies. Links to Facebook, Instagram, Threads, LinkedIn, YouTube, TikTok and WhatsApp take you to those services, which have their own privacy policies.</p>

          <h2>Your choices</h2>
          <p>You can ask us for a copy of the information we hold about you, or ask us to correct it, delete it or stop using it. Depending on where you live, you may have other legal rights too, including the right to complain to your local privacy regulator. Email <a href={`mailto:${site.email}`}>{site.email}</a> and we&rsquo;ll help. We may need to confirm who you are first.</p>

          <h2>Keeping it safe</h2>
          <p>We take reasonable care to protect your information. No website or email is completely secure, so please don&rsquo;t send us passwords, card numbers or other sensitive details.</p>

          <h2>Children</h2>
          <p>This website isn&rsquo;t meant for children under 13, and we don&rsquo;t knowingly collect their information. If you think a child has sent us their details, tell us and we&rsquo;ll delete them.</p>

          <h2>Changes and questions</h2>
          <p>If we change this policy, we&rsquo;ll update this page and the date at the top. For any question, email <a href={`mailto:${site.email}`}>{site.email}</a>, call <a href={site.phone.href}>{site.phone.label}</a> or write to us at {address}.</p>
        </article>
        <Closing title="Get your free quote" />
      </main>
      <Footer />
    </>
  );
}
