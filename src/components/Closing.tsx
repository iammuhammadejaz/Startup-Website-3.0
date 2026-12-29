import { QuoteForm } from "@/components/QuoteForm";
import { address, site } from "@/lib/site";

/** Quote form, shared by every page, with the page's own questions if it has any. */
export function Closing({ title, intro, general, product, questions, children }: {
  title: string; intro?: string;
  /** On the contact page: the form also takes questions, and the page already lists the contact details. */
  general?: boolean;
  product?: string; questions?: string[][];
  children?: React.ReactNode;
}) {
  return (
    <>
      <section className="band quote" id="quote">
        <div>
          <h2>{title}</h2>
          <p>{intro ?? "Tell us what you have in mind. If you don’t know the details yet, leave them blank."}</p>
          {!general && <><p className="soon">Get your price within {site.quoteTime}.</p><p className="hours">Business hours: {site.hours}. Chat support: {site.chat}.</p></>}
          {general ? (
            <ol className="contact-next">
              <li><b>We read it and reply</b> with an answer or a free quote.</li>
              <li><b>You get a free mockup</b> if you&rsquo;re ordering patches.</li>
              <li><b>You decide.</b> We only start once you approve the design.</li>
            </ol>
          ) : <ul className="contact">
            <li><a href={site.phone.href}>{site.phone.label}</a></li>
            <li><a href={site.whatsapp.href}>WhatsApp {site.whatsapp.label}</a> <small>({site.whatsapp.answeredBy})</small></li>
            <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
            <li>{address}</li>
          </ul>}
        </div>
        <QuoteForm product={product} general={general} />
      </section>
      {questions && (
        <section className="band faq" id="faq">
          <h2>Questions, answered</h2>
          <div>{questions.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        </section>
      )}
      {children}
    </>
  );
}
