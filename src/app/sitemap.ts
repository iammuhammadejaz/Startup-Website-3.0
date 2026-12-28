import type { MetadataRoute } from "next";
import { pages, workPath } from "@/lib/pages";
import { aboutPath, contactPath, mockupPath, policies, privacyPath, site } from "@/lib/site";

// The day each page's content last changed. Update it with the page: Google ignores these dates if they aren't true.
const launch = "2026-12-28";
const changed: Record<string, string> = {
  "": "2026-12-29",
  [aboutPath]: "2026-12-29",
  [contactPath]: "2026-12-29",
  ...Object.fromEntries(pages.map((p) => [p.path, "2026-12-29"])),
  ...Object.fromEntries(policies.map(([, path]) => [path, "2026-12-29"])),
  [privacyPath]: "2026-12-24",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", workPath, mockupPath, aboutPath, contactPath, ...pages.map((p) => p.path), ...policies.map(([, path]) => path)];
  return paths.map((path) => ({ url: site.url + path, lastModified: changed[path] ?? launch }));
}
