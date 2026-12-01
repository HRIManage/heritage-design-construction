import type { NextConfig } from "next";
import { OLD_SITE_HOST, OLD_SITE_PATHS } from "./lib/old-site-redirects";

const nextConfig: NextConfig = {
  // Photos are already compressed .webp files in /public, so serve them straight from the CDN.
  // Running them through the image optimizer re-fetched every size from the origin on each new
  // deployment, which used up Vercel's Fast Origin Transfer.
  images: { unoptimized: true },
  // Don't advertise the framework in every response.
  poweredByHeader: false,
  // Basic security headers on every page.
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
        ],
      },
    ];
  },
  // The sitemap lists Design Services both at the top level and under Services; keep one page.
  async redirects() {
    return [
      { source: "/design-services", destination: "/services/design-services", permanent: true },
      // Our Story was folded back into About.
      { source: "/about/our-story", destination: "/about", permanent: true },
      ...OLD_SITE_PATHS.map(([source, destination]) => ({
        source,
        destination,
        permanent: true,
        has: [{ type: "host" as const, value: OLD_SITE_HOST }],
      })),
    ];
  },
};

export default nextConfig;
