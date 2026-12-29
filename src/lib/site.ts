// Business details live here. Change them once and the whole site updates.
export const site = {
  name: "Patch Makers",
  url: "https://www.patchmakers.us",
  email: "sales@patchmakers.us",
  phone: { label: "+1 (307) 400-8653", href: "tel:+13074008653" },
  whatsapp: { label: "+44 7928 062002", href: "https://wa.me/447928062002", answeredBy: "sales team" },
  street: "1133 Wolcott St SPC 4",
  city: "Casper",
  region: "WY",
  zip: "82601",
  minimum: "10 pieces",
  turnaround: "8–10 business days",
  hours: "9 am to 5 pm Eastern Time, 7 days a week",
  chat: "24/7 on WhatsApp",
  /** How soon a quote request gets its price. */
  quoteTime: "1–2 hours during business hours",
  // Both times cover production and shipping. DTF sheets have their own numbers.
  dtf: { minimum: "25 pieces", turnaround: "6–7 business days" },
  trustpilotUrl: "https://www.trustpilot.com/review/patchmakers.us",
  reviewsUrl: "https://www.facebook.com/patchmakersofficial/reviews",
  social: [
    ["Facebook", "https://www.facebook.com/patchmakersofficial"],
    ["Instagram", "https://www.instagram.com/patchmakersofficial/"],
    ["Threads", "https://www.threads.com/@patchmakersofficial"],
    ["LinkedIn", "https://www.linkedin.com/company/patchmakersofficial"],
    ["YouTube", "https://www.youtube.com/@patchmakersofficial"],
    ["TikTok", "https://www.tiktok.com/@patchmakersofficial"],
  ],
};

export const address = [site.street, `${site.city}, ${site.region} ${site.zip}`]
  .filter(Boolean)
  .join(", ");

export const patchTypes = [
  { id: "Embroidered patches", text: "Raised thread with a classic, textured finish. The one everybody pictures when they hear patch." },
  { id: "PVC patches", text: "Flexible, waterproof rubber with moulded detail you can feel." },
  { id: "Chenille patches", text: "Soft, fluffy yarn with that varsity look." },
  { id: "Leather patches", text: "A rustic, premium look that suits simple logos." },
  { id: "Woven patches", text: "Flat and fine, so small text stays readable." },
  { id: "Sublimation patches", text: "Full-color print that holds photos and gradients." },
  { id: "DTF sheets", text: "Vibrant heat-applied transfers for many fabrics." },
] as const;

export const services = [
  { id: "Vector art", text: "We redraw blurry or low-resolution images as clean files that stay sharp at any size." },
  { id: "Digitizing", text: "We turn your artwork into a stitch file your embroidery machine can read." },
  { id: "Graphic design", text: "Logos, branding and marketing pieces, designed from your brief." },
];

export const backings = [
  ["Iron-on", "Press it on at home. Good for casual wear."],
  ["Sew-on", "The most durable choice for items washed often."],
  ["Hook and loop", "Swap patches on and off uniforms and gear."],
  ["Peel and stick", "Temporary hold for events and displays."],
];
export const popularBacking = "Iron-on";

export const steps = [
  ["Send your idea", "A logo, a photo or a rough sketch is enough. Tell us the size and quantity."],
  ["Approve the mockup", "We send a free quote and a digital mockup. Ask for changes until it looks right."],
  ["We make your patches", `Patches arrive in ${site.turnaround} after you approve the design, production and shipping included.`],
  ["Delivered to you", "Packed and shipped to your door, in the US or worldwide."],
];

/** What a quote depends on. Keep this in step with the payment policy. */
export const priceFactors = [
  ["Size", "A larger patch uses more material."],
  ["Quantity", "Bigger orders get a lower price per patch."],
  ["Design complexity", "More colors and fine detail take more work."],
];

// "photo" is optional. Without one, the customer's initials are shown.
export const reviews: { name: string; text: string; photo?: string }[] = [
  { name: "Stephanie Padilla", photo: "/reviews/stephanie-padilla.webp", text: "The custom patches they created were exactly what I needed. They were high quality, very reasonably priced and arrived sooner than I expected." },
  { name: "Melody Allen", photo: "/reviews/melody-allen.webp", text: "She helped me with a svg file from scratch and it worked perfectly! I definitely recommend." },
  { name: "Cory Carlson", photo: "/reviews/cory-carlson.webp", text: "I will definitely use Patch Makers again to assist in my projects. Thank you so much Kinsey for the help and I look forward to working with you again!" },
  { name: "Bryan Rodriguez", text: "Great work and always so helpful. Definitely my go to for everything." },
  { name: "Andy Ptit Bouchon", photo: "/reviews/andy-ptit-bouchon.webp", text: "At the top, I strongly recommend. Impeccable service and in line with desired expectations and fast service." },
];

export const faqs = [
  ["What is the minimum order?", `The minimum is ${site.minimum} for patches and ${site.dtf.minimum} for DTF sheets. Tell us how many you need in the quote form and we'll include the price. If you might reorder later, mention that too.`],
  ["How long will my order take?", `Patches arrive in ${site.turnaround} and DTF sheets arrive in ${site.dtf.turnaround} after you approve the design, production and shipping included. Digitizing and vector files are typically ready in 2–4 hours. The clock starts at your approval, so a quick reply to the mockup helps.`],
  ["Can I see a sample first?", "Yes. We make a sample patch and send you photos of it for free, so you can check the quality, colors and size before the full order goes ahead. If you'd like the sample in your hands, you only pay the shipping. You'll also get a free digital mockup with your quote, and you can ask for changes until it looks right."],
  ["What if I only have a rough sketch?", "That's fine. Design help is free, and we can work from a drawing, a photo or just an idea. Tell us what the patch is for and any colors or words it should include, and we'll turn it into a mockup for you to approve."],
  ["Which file formats do you accept?", "Most formats, including JPG, PNG, PDF, AI, EPS and PSD. A vector file or a large, sharp image gives the best result. If yours is small or blurry, send it anyway and we'll tell you whether it needs to be redrawn first."],
  ["Can you handle a rush order?", "We offer express service for urgent orders. Put your deadline in the quote form, along with the quantity and where it's going. We'll check it and tell you whether we can meet it before you go ahead."],
  ["Where are the patches made?", "Our office is in Wyoming, USA, and our production houses are in Pakistan and China. This helps us offer custom work at competitive prices. We ship worldwide, and you'll deal with our team from the first quote to delivery."],
  ["Why don't you list fixed prices?", `Every patch is made to order, so one fixed price wouldn't be right for everyone. The price depends on the size, the quantity and how complex the design is. Send us those details and you'll get your price within ${site.quoteTime}, so you know the cost before you decide.`],
  ["What makes a patch cost more?", "A larger size, a more complex design with more colors or stitching, and a smaller order all raise the price per patch. The backing and border you choose can affect it, too. If you have a budget in mind, put it in the quote form."],
  ["Is there a setup fee?", "No, setup is free. Your quote shows the exact price for your size, quantity and design before you decide."],
  ["How do I pay?", "We accept PayPal and all major credit and debit cards. There's no checkout on this website: we send you a free quote first, and you only go ahead when you're happy with the price and the design."],
];

export const privacyPath = "/privacy-policy";
export const termsPath = "/terms";
export const refundPath = "/refund-policy";
export const cancellationPath = "/cancellation-policy";
export const paymentPath = "/payment-policy";
export const shippingPath = "/shipping-policy";
/** Linked at the bottom of every page. */
export const policies = [["Terms", termsPath], ["Refunds", refundPath], ["Cancellations", cancellationPath], ["Payments", paymentPath], ["Shipping", shippingPath], ["Privacy", privacyPath]] as const;
export const mockupPath = "/mockup-studio";
export const aboutPath = "/about-us";
export const contactPath = "/contact-us";
/** Choice in the contact page form for anything that isn't an order. */
export const generalQuestion = "General question";

// Company facts for the About us page.
export const company = {
  since: "2015",
  people: "55+",
  customers: "550+",
  projects: "1,000+",
  software: ["Wilcom", "Tajima", "Pulse", "CorelDRAW", "Adobe Illustrator", "Photoshop"],
};

/** Says who we are in one line, so we aren't mistaken for companies with a similar name. */
export const definition = `${site.name} is a custom patch company based in ${site.city}, Wyoming. We've made patches since ${company.since} and ship worldwide.`;

/** Every page's hidden data for search engines points to the company by this ID. */
export const companyId = `${site.url}/#organization`;

export const reasons = [
  ["Free quote and mockup", "See the price and the design before you decide anything."],
  ["Made your way", "Choose the material, shape, size, border and thread colors."],
  ["A backing that lasts", "Iron-on, sew-on, hook and loop, or peel and stick."],
  ["Quick turnaround", `Patches arrive in ${site.turnaround} after you approve the design, production and shipping included.`],
  ["Reliable shipping", "Packed with care and sent to your door, in the US or worldwide."],
  ["Satisfaction guaranteed", "Ask for changes to your mockup until it looks right."],
  ["24/7 chat support", `Message us on WhatsApp at any time. Our business hours are ${site.hours}.`],
  ["Artwork help included", "No finished design? A sketch, a photo or an idea is enough."],
];

export const team = [
  { name: "Adam Zaid", role: "CEO and founder", photo: "/team/adam.webp", size: [271, 366] },
  { name: "Chloe Andreson", role: "Sales manager", photo: "/team/chloe.webp", size: [246, 397] },
  { name: "Kinsey Tyler", role: "Designer", photo: "/team/kinsey.webp", size: [637, 900] },
  { name: "David Jason", role: "Production manager", photo: "/team/david.webp", size: [246, 377] },
];
