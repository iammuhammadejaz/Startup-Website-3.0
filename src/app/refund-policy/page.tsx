import Link from "next/link";
import { Email, PolicyPage, policyMetadata } from "@/components/PolicyPage";
import { cancellationPath, refundPath } from "@/lib/site";

export const metadata = policyMetadata("Refund Policy", "When Patch Makers gives a refund or a free remake, how to claim within 7 days, what isn't covered and how long a refund takes.", refundPath);

export default function RefundPolicy() {
  return (
    <PolicyPage title="Refund policy" intro="When you get a refund or a free remake, and how to ask for one." updated="December 29, 2026" path={refundPath}>
      <p>Every Patch Makers order is custom-made for you, so we cannot accept returns or give refunds for a change of mind once production has started. We will always put right a mistake that is ours.</p>

      <h2>When you get a refund or a free remake</h2>
      <ul>
        <li>The patches arrive damaged or defective (loose threads, broken borders, peeling backing, poor stitching).</li>
        <li>The artwork, colors, size or text do not match the mockup you approved.</li>
        <li>The quantity is more than 5% below what you ordered.</li>
        <li>The order is lost in transit and the carrier confirms it.</li>
      </ul>

      <h2>How to claim</h2>
      <ol>
        <li>Email <Email /> within 7 days of delivery with your order number.</li>
        <li>Attach clear photos of the patches and the packaging.</li>
        <li>We reply within 2 business days. We then choose a free remake, a partial refund or a full refund, depending on the problem.</li>
      </ol>

      <h2>What is not covered</h2>
      <ul>
        <li>Mistakes in artwork, spelling, colors or sizes that you approved in the mockup.</li>
        <li>Small color differences between your screen and the finished thread, which is normal for embroidery.</li>
        <li>Normal wear, washing damage or heat damage after the patches are applied.</li>
        <li>Orders where the customer asked for changes after production began.</li>
      </ul>

      <h2>Digitizing, vector art and graphic design</h2>
      <p>All three services include up to 2 rounds of revisions.</p>
      <p>For digitizing and vector art, once you have received and accepted the final files, they cannot be refunded. If the files do not match the brief you gave us, tell us within 7 days and we will fix them or refund the service.</p>

      <h2>Refund timing</h2>
      <p>Approved refunds go back to the original payment method within 5 to 10 business days. Your bank or card provider may need extra time to show it.</p>
      <p>Want to stop an order before it&rsquo;s made? See our <Link href={cancellationPath}>cancellation policy</Link>.</p>
    </PolicyPage>
  );
}
