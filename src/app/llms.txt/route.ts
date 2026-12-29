import { artworkPages, patchPages, workPath, type ServicePage } from "@/lib/pages";
import { aboutPath, address, backings, contactPath, definition, faqs, mockupPath, policies, site } from "@/lib/site";

const link = (name: string, path: string, about = "") => `- [${name}](${site.url}${path})${about && `: ${about}`}`;
const services = (list: ServicePage[]) => list.map((p) => link(p.menu, p.path, p.description)).join("\n");

/** A plain summary of the site for AI assistants, at /llms.txt. It uses the same facts as the pages. */
export function GET() {
  const text = `# ${site.name}

> ${definition}

- Prices: by quote only, based on size, quantity and design complexity. Bigger orders get a lower price per patch. Quotes, mockups and setup are free, a quote request gets its price within ${site.quoteTime}, and there is no checkout on the website.
- Samples: photos of a sample patch are free. To receive the sample itself, the customer pays the shipping.
- Minimum order: ${site.minimum} for patches, ${site.dtf.minimum} for DTF sheets.
- Delivery: patches arrive in ${site.turnaround} and DTF sheets in ${site.dtf.turnaround} after the design is approved, production and shipping included.
- Backings: ${backings.map(([name]) => name.toLowerCase()).join(", ")}.
- Business hours: ${site.hours}. Chat support: ${site.chat}.
- Phone: ${site.phone.label}
- WhatsApp (${site.whatsapp.answeredBy}): ${site.whatsapp.label}
- Email: ${site.email}
- Office: ${address}

## Patches and transfers

${services(patchPages)}

## Artwork services

${services(artworkPages)}

## More

${link("Our work", workPath, "Photos of patches and artwork")}
${link("Mockup studio", mockupPath, "Free tool to see a logo on a shirt, hoodie or hat")}
${link("About us", aboutPath)}
${link("Contact us", contactPath, "Ask a question or request a free quote")}

## Common questions

${faqs.map(([question, answer]) => `### ${question}\n\n${answer}`).join("\n\n")}

## Policies

${policies.map(([name, path]) => link(name, path)).join("\n")}
`;
  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
