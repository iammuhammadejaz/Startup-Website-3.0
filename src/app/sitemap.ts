import type { MetadataRoute } from "next";
import { pages, workPath } from "@/lib/pages";
import { aboutPath, contactPath, mockupPath, policies, site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.url }, { url: site.url + workPath }, { url: site.url + mockupPath }, { url: site.url + aboutPath }, { url: site.url + contactPath }, ...pages.map((p) => ({ url: site.url + p.path })), ...policies.map(([, path]) => ({ url: site.url + path }))];
}
