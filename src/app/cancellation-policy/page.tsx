import Link from "next/link";
import { Email, PolicyPage, policyMetadata } from "@/components/PolicyPage";
import { cancellationPath, refundPath } from "@/lib/site";

export const metadata = policyMetadata("Order Cancellation Policy", "When you can cancel a custom patch order with Patch Makers, what you get back at each stage and how to tell us.", cancellationPath);

export default function CancellationPolicy() {
  return (
    <PolicyPage title="Order cancellation policy" intro="When you can cancel an order, and what you get back." updated="December 29, 2026" path={cancellationPath}>
      <p>You can cancel an order for a full refund until you approve your artwork mockup. After approval, you have 24 hours to cancel a standard order, as long as production hasn&rsquo;t started. Once production has started, the order cannot be cancelled.</p>
      <table>
        <thead><tr><th scope="col">Order stage</th><th scope="col">Can you cancel?</th><th scope="col">What you get back</th></tr></thead>
        <tbody>
          <tr><th scope="row">Paid, mockup not yet approved</th><td>Yes</td><td>Full refund</td></tr>
          <tr><th scope="row">Mockup approved, production not started</th><td>Yes, within 24 hours of approval</td><td>Full refund minus any artwork or digitizing work already done</td></tr>
          <tr><th scope="row">Production started</th><td>No</td><td>No refund</td></tr>
          <tr><th scope="row">Shipped</th><td>No</td><td>See the <Link href={refundPath}>refund policy</Link> for damaged or wrong items</td></tr>
        </tbody>
      </table>

      <h2>How to cancel</h2>
      <p>Email <Email /> with your order number and the word &ldquo;Cancel&rdquo; in the subject line. The time we receive your email is the time of cancellation.</p>

      <h2>Rush orders</h2>
      <p>Rush orders also need your approval of the mockup first. Production starts as soon as we have your payment and your approval, so the 24 hours above do not apply: once you approve the mockup, a rush order cannot be cancelled.</p>

      <h2>Cancellations by us</h2>
      <p>We may cancel an order if the artwork cannot be produced as requested, if payment fails, or if an item is not available. We will tell you right away and refund you in full.</p>
    </PolicyPage>
  );
}
