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
  // Leaves room for one artwork upload of up to 4 MB.
  experimental: { serverActions: { bodySizeLimit: "4.4mb" } },
};

export default nextConfig;
