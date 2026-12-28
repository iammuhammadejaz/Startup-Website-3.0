import { Email, PolicyPage, policyMetadata } from "@/components/PolicyPage";
import { paymentPath } from "@/lib/site";

export const metadata = policyMetadata("Payment Policy", "How and when you pay Patch Makers: payment terms, accepted methods, how long a quote is valid, and taxes and duties.", paymentPath);

export default function PaymentPolicy() {
  return (
    <PolicyPage title="Payment policy" intro="How and when you pay, and what your quote covers." updated="December 29, 2026" path={paymentPath}>
      <p>Production starts only after we receive payment and you approve the mockup. All prices are in US dollars (USD).</p>

      <h2>Payment terms</h2>
      <ul>
        <li>New customers pay in full before production starts.</li>
        <li>For orders over $1,000, we can take a 50% deposit to start production, with the balance due before shipping.</li>
        <li>Returning reseller customers may ask us about other terms in writing.</li>
      </ul>

      <h2>Accepted payment methods</h2>
      <ul>
        <li>Credit and debit cards</li>
        <li>PayPal</li>
        <li>Bank transfer, on request for larger orders</li>
      </ul>

      <h2>Quotes and prices</h2>
      <ul>
        <li>Every quote is valid for 30 days.</li>
        <li>The price depends on size, quantity, stitch count, colors, backing and border type. It is confirmed in your written quote.</li>
        <li>The quote does not include shipping, taxes or import duties unless it says so.</li>
      </ul>

      <h2>Taxes and duties</h2>
      <p>Customers are responsible for any sales tax, VAT, customs duties and import fees charged in their country. These are separate from our prices.</p>

      <h2>Failed or disputed payments</h2>
      <p>If a payment fails, your order stays on hold until it is paid. If you have a problem with a charge, please contact us at <Email /> first, so we can fix it quickly before you open a dispute with your bank.</p>

      <h2>Security</h2>
      <p>We never store your full card details. Card payments are processed by our secure payment provider.</p>
    </PolicyPage>
  );
}
