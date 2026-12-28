import type { Metadata } from "next";
import { Gabarito } from "next/font/google";
import { site } from "@/lib/site";
import "@/styles/parts.css";
import "./globals.css";

const font = Gabarito({ subsets: ["latin"], variable: "--display" });

const title = "Custom Patches Made From Your Artwork | Patch Makers";
const description =
  "Custom embroidered, PVC, chenille, leather, woven and sublimation patches, plus DTF sheets, digitizing and vector art. Get a free quote and mockup.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description,
  openGraph: { title, description, url: "/", siteName: site.name, type: "website" },
  twitter: { card: "summary_large_image" },
  other: { "p:domain_verify": "34f4b68d7191b82319a64df19524683d" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en" data-scroll-behavior="smooth" className={font.variable}><body>{children}</body></html>;
}
