import Link from "next/link";
import { Email, PolicyPage, policyMetadata } from "@/components/PolicyPage";
import { refundPath, shippingPath, site } from "@/lib/site";

export const metadata = policyMetadata("Shipping Policy", "How long Patch Makers orders take to arrive, how shipping is priced, tracking, customs, delays and lost or damaged parcels.", shippingPath);

export default function ShippingPolicy() {
  return (
    <PolicyPage title="Shipping policy" intro="Delivery times, costs, tracking and customs." updated="December 29, 2026" path={shippingPath}>
      <p>Most orders reach you in 8 to 10 business days, with production and shipping included. We ship to the USA, Canada and worldwide.</p>
      <p>DTF sheet orders arrive in {site.dtf.turnaround}, production and shipping included.</p>

      <h2>Timeline</h2>
      <ul>
        <li>The 8 to 10 business days start after payment is received and your mockup is approved.</li>
        <li>Rush production is available on request. Ask us for a faster date and we will confirm it in writing before you pay.</li>
        <li>Weekends and public holidays are not counted as business days.</li>
      </ul>

      <h2>Shipping costs</h2>
      <p>Shipping is calculated from the weight of your order and your address, and is shown in your quote. Larger orders may qualify for lower shipping rates.</p>

      <h2>Tracking</h2>
      <p>We email your tracking number as soon as your order ships. Please allow up to 24 hours for tracking to update.</p>

      <h2>Address accuracy</h2>
      <p>Please check your shipping address before you pay. If a parcel is returned or lost because of a wrong address, reshipping costs are paid by the customer.</p>

      <h2>Customs, duties and taxes</h2>
      <p>For international orders, customs duties and import taxes are paid by the customer. Delays at customs are outside our control.</p>

      <h2>Delays</h2>
      <p>We will tell you as soon as possible if your order will be late. Carrier delays, weather and customs checks can affect delivery dates, so the times above are estimates.</p>

      <h2>Lost or damaged parcels</h2>
      <p>If your parcel is lost or arrives damaged, email <Email /> within 7 days of the delivery date, or of the expected delivery date if it did not arrive. We will work with the carrier and remake or refund your order as set out in the <Link href={refundPath}>refund policy</Link>.</p>
    </PolicyPage>
  );
}
