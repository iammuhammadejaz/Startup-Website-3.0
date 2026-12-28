"use server";

import { createTransport } from "nodemailer";
import { generalQuestion, site } from "@/lib/site";

export type QuoteState = { ok: boolean; message: string } | null;

/** Quote and contact emails arrive here. Visitors never see this address. */
const inbox = process.env.QUOTE_TO_EMAIL || "patchmakers01@gmail.com";

const MAX_FILE = 4 * 1024 * 1024;
const FILE_TYPES = /\.(jpe?g|png|webp|pdf|ai|eps|psd|svg)$/i;

/** Tidies a pasted link, adding https:// if it was left off. Returns null when it isn't a web link. */
function webLink(text: string) {
  try {
    const url = new URL(/^[a-z][a-z\d+.-]*:/i.test(text) ? text : `https://${text}`);
    return /^https?:$/.test(url.protocol) && url.hostname.includes(".") ? url.href : null;
  } catch {
    return null;
  }
}

export async function requestQuote(_: QuoteState, form: FormData): Promise<QuoteState> {
  const get = (key: string, max = 200) => String(form.get(key) ?? "").trim().slice(0, max);

  // Hidden field that people never see. Only bots fill it in.
  if (get("website")) return { ok: true, message: "Thanks, we have your request." };

  const asking = get("product") === generalQuestion;
  const name = get("name").replace(/[\r\n]+/g, " ");
  const email = get("email");
  const product = get("product").replace(/[\r\n]+/g, " ");
  const quantity = get("quantity");
  const phone = get("phone").replace(/[\r\n]+/g, " ");
  if (!product) return { ok: false, message: "Please choose what you need." };
  if (!name) return { ok: false, message: "Please add your name." };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { ok: false, message: "Please add a valid email address." };
  if (!/^\D*(\d\D*){7,15}$/.test(phone)) return { ok: false, message: "Please add a valid phone number." };

  const pasted = get("link", 2000);
  const link = pasted && webLink(pasted);
  if (link === null)
    return { ok: false, message: "That artwork link doesn't look right. Copy the full link and paste it again, or leave it empty." };

  const file = form.get("artwork");
  const art = file instanceof File && file.size > 0 ? file : null;
  if (art && (art.size > MAX_FILE || !FILE_TYPES.test(art.name)))
    return { ok: false, message: "Artwork must be a JPG, PNG, WebP, SVG, PDF, AI, EPS or PSD file under 4 MB." };

  const text = [
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Needs: ${product}`,
    `Quantity: ${quantity || "-"}`,
    `Size: ${get("size") || "-"}`,
    `Backing: ${get("backing") || "-"}`,
    `Artwork file: ${art ? `${art.name} (attached)` : "none"}`,
    `Artwork link: ${link || "none"}`,
    "",
    get("notes", 4000),
  ].join("\n");

  // Sent through the business's own mailbox. The settings are listed in .env.example.
  const { SMTP_USER: user, SMTP_PASSWORD: pass } = process.env;
  const failed = { ok: false, message: `We couldn't send your request. Please email ${site.email} instead.` };

  if (!user || !pass) {
    if (process.env.NODE_ENV === "development")
      return { ok: true, message: "Preview only: the form works, but email isn't connected yet, so nothing was sent." };
    console.error("Quote form: SMTP_USER or SMTP_PASSWORD is missing");
    return failed;
  }

  try {
    const mailbox = createTransport({
      host: process.env.SMTP_HOST || "mail.privateemail.com",
      port: Number(process.env.SMTP_PORT) || 465,
      secure: true,
      auth: { user, pass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 20_000,
    });
    await mailbox.sendMail({
      from: { name: `${site.name} website`, address: user },
      to: inbox,
      // Pressing Reply writes to the customer.
      replyTo: { name, address: email },
      subject: asking ? `Question from ${name}` : `Quote request: ${product} from ${name}`,
      text,
      attachments: art ? [{ filename: art.name, content: Buffer.from(await art.arrayBuffer()) }] : [],
    });
  } catch (error) {
    console.error("Quote form:", error);
    return failed;
  }
  return { ok: true, message: `Thanks, ${name}. We have your ${asking ? "message" : "request"} and will reply to ${email}.` };
}
