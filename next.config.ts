import type { NextConfig } from "next";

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
  // Basic protection: no guessing file types, no showing the site inside other sites, and no camera, microphone or location.
  headers: () => [{
    source: "/(.*)",
    headers: [
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
    ],
  }],
  // Leaves room for one artwork upload of up to 4 MB.
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
};

export default nextConfig;
