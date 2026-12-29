import Image from "next/image";
import Link from "next/link";
import { HomeLink } from "@/components/HomeLink";
import { Mascot } from "@/components/Mascot";
import { artworkPages, patchPages, workPath } from "@/lib/pages";
import { aboutPath, contactPath, mockupPath, policies, site } from "@/lib/site";

const icons: Record<string, React.ReactNode> = {
  Facebook: <path fill="currentColor" d="M13.6 21v-8.2h2.8l.4-3.2h-3.2V7.5c0-.9.3-1.6 1.6-1.6h1.7V3.1C16.6 3 15.6 3 14.5 3 12 3 10.3 4.5 10.3 7.2v2.4H7.5v3.2h2.8V21z" />,
  Instagram: <g fill="none" stroke="currentColor" strokeWidth="2"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="16.9" cy="7.1" r=".6" fill="currentColor" strokeWidth="1" /></g>,
  Threads: <path fill="currentColor" transform="translate(2.4 2.4) scale(.8)" d="M12.186 24h-.007c-3.581-.024-6.334-1.205-8.184-3.509C2.35 18.44 1.5 15.586 1.472 12.01v-.017c.03-3.579.879-6.43 2.525-8.482C5.845 1.205 8.6.024 12.18 0h.014c2.746.02 5.043.725 6.826 2.098 1.677 1.29 2.858 3.13 3.509 5.467l-2.04.569c-1.104-3.96-3.898-5.984-8.304-6.015-2.91.022-5.11.936-6.54 2.717C4.307 6.504 3.616 8.914 3.589 12c.027 3.086.718 5.496 2.057 7.164 1.43 1.783 3.631 2.698 6.54 2.717 2.623-.02 4.358-.631 5.8-2.045 1.647-1.613 1.618-3.593 1.09-4.798-.31-.71-.873-1.3-1.634-1.75-.192 1.352-.622 2.446-1.284 3.272-.886 1.102-2.14 1.704-3.73 1.79-1.202.065-2.361-.218-3.259-.801-1.063-.689-1.685-1.74-1.752-2.964-.065-1.19.408-2.285 1.33-3.082.88-.76 2.119-1.207 3.583-1.291a13.853 13.853 0 0 1 3.02.142c-.126-.742-.375-1.332-.75-1.757-.513-.586-1.308-.883-2.359-.89h-.029c-.844 0-1.992.232-2.721 1.32L7.734 7.847c.98-1.454 2.568-2.256 4.478-2.256h.044c3.194.02 5.097 1.975 5.287 5.388.108.046.216.094.321.142 1.49.7 2.58 1.761 3.154 3.07.797 1.82.871 4.79-1.548 7.158-1.85 1.81-4.094 2.628-7.277 2.65Zm1.003-11.69c-.242 0-.487.007-.739.021-1.836.103-2.98.946-2.916 2.143.067 1.256 1.452 1.839 2.784 1.767 1.224-.065 2.818-.543 3.086-3.71a10.5 10.5 0 0 0-2.215-.221z" />,
  LinkedIn: <path fill="currentColor" d="M4 9h3.6v11.5H4zM5.8 3.3a2.1 2.1 0 1 1 0 4.2 2.1 2.1 0 0 1 0-4.2zM10 9h3.4v1.6c.5-.9 1.7-1.9 3.5-1.9 3.7 0 4.4 2.4 4.4 5.6v6.2h-3.6V15c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.6H10z" />,
  YouTube: <path fill="currentColor" fillRule="evenodd" d="M5 5h14a3.5 3.5 0 0 1 3.5 3.5v7A3.5 3.5 0 0 1 19 19H5a3.5 3.5 0 0 1-3.5-3.5v-7A3.5 3.5 0 0 1 5 5zm5 3.7v6.6l5.7-3.3z" />,
  TikTok: <path fill="currentColor" d="M12.8 3h3.1c.2 2.2 1.6 3.9 3.9 4.1v3.1c-1.5 0-2.8-.5-3.9-1.3v6.3a5.7 5.7 0 1 1-5.7-5.7l.8.1v3.2a2.6 2.6 0 1 0 1.8 2.4z" />,
};

/** Quote card, links and contact details, at the end of every page. "faq" says whether the page has its own questions. */
export function Footer({ faq = false }: { faq?: boolean }) {
  return (
    <footer className="foot">
      <div className="foot-card">
        <div>
          <h2>Got a patch in mind?</h2>
          <p>Send us a logo, a photo or a rough sketch. We&rsquo;ll reply with a free quote and mockup.</p>
          <div className="actions">
            <a className="btn" href="#quote">Get a free quote</a>
            <a className="btn light" href={site.whatsapp.href}>Chat on WhatsApp</a>
          </div>
        </div>
        <Mascot />
      </div>

      <div className="foot-links">
        <div className="foot-brand">
          <HomeLink aria-label="Patch Makers home"><Image src="/logo.png" alt="Patch Makers" width={517} height={306} /></HomeLink>
          <p>Bring the idea. We&rsquo;ll handle the stitching, the digitizing and the shipping.</p>
          <ul className="foot-social">
            {site.social.map(([name, url]) => (
              <li key={name}><a href={url} aria-label={name} target="_blank" rel="noopener">{icons[name] ? <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">{icons[name]}</svg> : name}</a></li>
            ))}
          </ul>
        </div>
        <nav aria-label="Patches">
          <h3>Patches</h3>
          <ul>{patchPages.map((p) => <li key={p.path}><Link href={p.path}>{p.menu}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Artwork">
          <h3>Artwork</h3>
          <ul>{artworkPages.map((p) => <li key={p.path}><Link href={p.path}>{p.menu}</Link></li>)}</ul>
        </nav>
        <nav aria-label="Explore">
          <h3>Explore</h3>
          <ul>
            <li><Link href={aboutPath}>About us</Link></li>
            <li><Link href={workPath}>See our work</Link></li>
            <li><Link href={mockupPath}>Mockup studio</Link></li>
            <li>{faq ? <a href="#faq">FAQ</a> : <Link href="/#faq">FAQ</Link>}</li>
            <li><Link href={contactPath}>Contact us</Link></li>
          </ul>
        </nav>
        <div>
          <h3>Talk to us</h3>
          <dl>
            <div><dt>Phone</dt><dd><a href={site.phone.href}>{site.phone.label}</a></dd></div>
            <div><dt>WhatsApp ({site.whatsapp.answeredBy})</dt><dd><a href={site.whatsapp.href}>{site.whatsapp.label}</a></dd></div>
            <div><dt>Email</dt><dd><a href={`mailto:${site.email}`}>{site.email}</a></dd></div>
            <div><dt>Business hours</dt><dd>{site.hours}</dd></div>
            <div><dt>Chat support</dt><dd>{site.chat}</dd></div>
            <div><dt>Address</dt><dd>{site.street}<br />{site.city}, {site.region} {site.zip}</dd></div>
          </dl>
        </div>
      </div>

      <div className="foot-end">
        <span>&copy; {site.name}</span>
        <nav aria-label="Policies"><ul>{policies.map(([name, path]) => <li key={path}><Link href={path}>{name}</Link></li>)}</ul></nav>
        <a href="#main">Back to top</a>
      </div>
    </footer>
  );
}
