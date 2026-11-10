import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "img.shields.io",
      },
    ],
  },
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      {
        source: "/vr-demo",
        destination: "/projects/venipuncture-vr#demos-gallery",
        permanent: false,
      },
      {
        source: "/venipuncture-demo",
        destination: "/projects/venipuncture-vr#demos-gallery",
        permanent: false,
      },
      {
        source: "/medical-vr",
        destination: "/projects/venipuncture-vr#demos-gallery",
        permanent: false,
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
