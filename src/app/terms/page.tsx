import Link from "next/link";
import { Email, PolicyPage, policyMetadata } from "@/components/PolicyPage";
import { address, cancellationPath, paymentPath, privacyPath, refundPath, shippingPath, site, termsPath } from "@/lib/site";

export const metadata = policyMetadata("Terms of Service", "The terms for ordering from Patch Makers: quotes, mockup approval, your artwork, payment, delivery, refunds and using this website.", termsPath);

export default function Terms() {
  return (
    <PolicyPage title="Terms of service" intro="What you can expect from us, and what we ask of you." updated="December 29, 2026" path={termsPath}>
      <p>These terms apply when you use this website or order from {site.name}. By placing an order, you agree to them and to the policies they link to. In these terms, &ldquo;we&rdquo; and &ldquo;us&rdquo; mean {site.name}, and &ldquo;you&rdquo; means the person or business placing the order.</p>

      <h2>What we do</h2>
      <p>We make custom patches and DTF sheets, and provide digitizing, vector art and graphic design. Our office is at {address}, USA. Our production houses are in Pakistan and China.</p>

      <h2>Quotes and orders</h2>
      <ul>
        <li>Quotes are free, and asking for one does not commit you to an order.</li>
        <li>Every quote is valid for 30 days.</li>
        <li>The minimum order is {site.minimum} for patches and {site.dtf.minimum} for DTF sheets.</li>
        <li>Production starts only after we receive payment and you approve the mockup.</li>
      </ul>

      <h2>Your mockup</h2>
      <p>We send a digital mockup before we make anything. Please check the spelling, colors, size, shape, border and backing carefully, because we make your order to match the mockup you approve. You can ask for changes until you approve it.</p>
      <p>A mockup is a guide to the finished patch, not a photo of it. Small differences between the colors on your screen and the finished patches are normal.</p>

      <h2>Your artwork</h2>
      <ul>
        <li>You keep any rights you have in the artwork you send us.</li>
        <li>You allow us, and our production houses, to use it to prepare your quote, mockup and order.</li>
        <li>You confirm that you own the artwork or have permission to use it, including any logos, characters, names and photos in it.</li>
        <li>If someone makes a claim against us because you did not have permission, you are responsible for the costs of that claim.</li>
        <li>We may turn down artwork that is illegal, hateful or appears to copy someone else&rsquo;s work without permission.</li>
      </ul>
      <p>We may show finished patches in our portfolio. If you don&rsquo;t want yours shown, tell us and we&rsquo;ll leave them out.</p>

      <h2>Payment, delivery, cancellations and refunds</h2>
      <p>These policies are part of these terms:</p>
      <ul>
        <li><Link href={paymentPath}>Payment policy</Link>: when you pay, how you can pay, and taxes and duties</li>
        <li><Link href={shippingPath}>Shipping policy</Link>: delivery times, costs, customs and lost parcels</li>
        <li><Link href={cancellationPath}>Cancellation policy</Link>: when you can cancel, and what you get back</li>
        <li><Link href={refundPath}>Refund policy</Link>: when you get a refund or a free remake</li>
      </ul>

      <h2>Using this website</h2>
      <p>You may use this website, the patch designer and the mockup studio for free. Please don&rsquo;t try to damage the website, get into parts of it that aren&rsquo;t public, or send us harmful files or spam.</p>
      <p>The patch designer and mockup studio give a quick preview. The finished patch may look different, and only the mockup we send you for approval counts for your order.</p>
      <p>Our name, logo, text and pictures belong to us or to the people who let us use them. Please ask before you copy them.</p>

      <h2>Our responsibility to you</h2>
      <p>If we make a mistake with your order, we will put it right as set out in our <Link href={refundPath}>refund policy</Link>. As far as the law allows, the most we will pay for any claim about an order is the amount you paid for that order, and we are not responsible for indirect losses, such as lost sales or a missed event.</p>
      <p>We are not responsible for delays caused by things outside our control, such as severe weather, strikes, carrier problems or customs checks.</p>
      <p>Nothing in these terms takes away rights that the law gives you and that cannot be limited.</p>

      <h2>Your privacy</h2>
      <p>Our <Link href={privacyPath}>privacy policy</Link> explains what we collect and how we use it.</p>

      <h2>Law and disputes</h2>
      <p>If something goes wrong, please contact us first so we can try to fix it. These terms are governed by the laws of the State of Wyoming, USA. Consumer protection laws where you live may also apply.</p>

      <h2>Changes and questions</h2>
      <p>If we change these terms, we&rsquo;ll update this page and the date at the top. The terms that apply to your order are the ones on this page when you place it. For any question, email <Email />, call <a href={site.phone.href}>{site.phone.label}</a> or write to us at {address}.</p>
    </PolicyPage>
  );
}
