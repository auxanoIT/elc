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
  async redirects() {
    return [
      {
        source: "/blog/video-openings",
        destination: "/blog/ai-video-advertising-cost-nigeria",
        permanent: true,
      },
      {
        source: "/blog/production-brief",
        destination: "/blog/motion-graphics-vs-live-action-b2b",
        permanent: true,
      },
      {
        source: "/blog/memorable-campaigns",
        destination: "/blog/ai-video-advertising-cost-nigeria",
        permanent: true,
      },
      {
        source: "/blog/after-hours-enquiries",
        destination: "/blog/whatsapp-ai-agent-nigeria-business-guide",
        permanent: true,
      },
      {
        source: "/blog/pilot-ai",
        destination: "/blog/private-ai-internal-documents-rag-ndpa",
        permanent: true,
      },
      {
        source: "/blog/handoff",
        destination: "/blog/whatsapp-ai-agent-nigeria-business-guide",
        permanent: true,
      },
      {
        source: "/blog/where-websites-lose-customers",
        destination: "/blog/enterprise-website-development-cost-nigeria",
        permanent: true,
      },
      {
        source: "/blog/website-migration",
        destination: "/blog/enterprise-website-development-cost-nigeria",
        permanent: true,
      },
      {
        source: "/blog/checkout",
        destination: "/blog/custom-software-vs-off-the-shelf-saas-nigeria",
        permanent: true,
      },
      {
        source: "/blog/lead-quality",
        destination: "/blog/google-ads-vs-meta-ads-b2b-nigeria",
        permanent: true,
      },
      {
        source: "/blog/form-friction",
        destination: "/blog/google-ads-vs-meta-ads-b2b-nigeria",
        permanent: true,
      },
    ];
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
      {
        source:
          "/:folder(work|pillars|team|reel|nav|clients|brand|about|approach|industries)/:file(.+\\.(?:webp|png|jpg|jpeg|avif|svg|ico|woff2|gif|mp4|webm))",
        headers: immutableHeaders,
      },
      {
        source: "/:file([^/]+\\.(?:webp|png|jpg|jpeg|avif|svg|ico|woff2))",
        headers: immutableHeaders,
      },
    ];
  },
};

export default config;
