import { priceFactors, site } from "@/lib/site";

/** Explains what a quote depends on. The site never shows prices. */
export function Pricing() {
  return (
    <section className="band pricing" id="pricing">
      <div>
        <h2>How pricing works</h2>
        <p>Every quote is based on three things: size, quantity and design complexity. The more you order, the lower the price per patch. Setup is free.</p>
        <p>Send your logo and we&rsquo;ll reply with an exact price and a free mockup. Want to check the quality first? Ask for free photos of a sample patch, or pay only the shipping to get it in your hands.</p>
        <p><b>Get your price within {site.quoteTime}.</b></p>
        <a className="btn" href="#quote">Get my price</a>
      </div>
      <dl>{priceFactors.map(([name, why]) => <div key={name}><dt>{name}</dt><dd>{why}</dd></div>)}</dl>
    </section>
  );
}
