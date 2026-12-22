import type { NextConfig } from "next";

const immutableHeaders = [
  {
    key: "Cache-Control",
    value: "public, max-age=31536000, immutable",
  },
];

const config: NextConfig = {
  devIndicators: false,
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
      {
        source: "/studio/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
      {
        source: "/llms.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
      {
        source: "/llms-full.txt",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=3600, stale-while-revalidate=86400",
          },
        ],
      },
      { source: "/work/:path*", headers: immutableHeaders },
      { source: "/pillars/:path*", headers: immutableHeaders },
      { source: "/team/:path*", headers: immutableHeaders },
      { source: "/reel/:path*", headers: immutableHeaders },
      { source: "/nav/:path*", headers: immutableHeaders },
      { source: "/clients/:path*", headers: immutableHeaders },
      { source: "/brand/:path*", headers: immutableHeaders },
      { source: "/about/:path*", headers: immutableHeaders },
      { source: "/approach/:path*", headers: immutableHeaders },
      { source: "/industries/:path*", headers: immutableHeaders },
    ];
  },
};

export default config;
