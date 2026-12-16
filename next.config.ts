import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/home", destination: "/", statusCode: 301 },
      { source: "/home-1", destination: "/", statusCode: 301 },
      { source: "/services-2", destination: "/fuel-mitigation-defensible-space", statusCode: 301 },
      { source: "/tree-services-in-carbondale", destination: "/service-areas/carbondale", statusCode: 301 },
      { source: "/blog", destination: "/faq", statusCode: 301 },
      { source: "/post-submission", destination: "/request-service", statusCode: 301 },
      { source: "/cart", destination: "/", statusCode: 301 },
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
