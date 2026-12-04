import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/home-1", destination: "/", permanent: true },
      { source: "/services-2", destination: "/fuel-mitigation-defensible-space", permanent: true },
      { source: "/tree-services-in-carbondale", destination: "/service-areas/carbondale", permanent: true },
      { source: "/blog", destination: "/faq", permanent: true },
      { source: "/post-submission", destination: "/request-service", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
    ];
  },
  images: { formats: ["image/avif", "image/webp"] },
  experimental: {
    serverActions: {
      bodySizeLimit: "6mb",
    },
  },
};

export default nextConfig;
