import type { NextConfig } from "next";

const dev = process.env.NODE_ENV === "development";

// Only files from this site may load. Adding an outside tool (analytics, chat, video) means listing its address here.
// Inline scripts stay allowed because the pages are built ahead of time, which keeps them fast.
const contentPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ""}`,
  "script-src-attr 'none'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' blob: data:",
  "font-src 'self'",
  `connect-src 'self'${dev ? " ws:" : ""}`,
  "worker-src 'self' blob:",
  "form-action 'self'",
  "frame-ancestors 'self'",
  "base-uri 'self'",
  "object-src 'none'",
].join("; ");

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // AVIF files are smaller. Older browsers still get WebP.
  images: { formats: ["image/avif", "image/webp"] },
  // Addresses from the previous website, so old links and search results keep working.
  redirects: () => [
    { source: "/our-portfolio", destination: "/our-work", permanent: true },
    { source: "/services", destination: "/#services", permanent: true },
    { source: "/services/custom-patches", destination: "/#patches", permanent: true },
  ],
  // Basic protection: no guessing file types, no scripts from other sites, no showing the site inside other sites, always a secure connection, and no camera, microphone or location.
  headers: () => [{
    source: "/(.*)",
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: contentPolicy },
      { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  }],
  // Leaves room for one artwork upload of up to 4 MB.
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
};

export default nextConfig;
