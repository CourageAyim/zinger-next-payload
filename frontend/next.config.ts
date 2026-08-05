import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  env: {
    NEXT_PUBLIC_PAYLOAD_URL: process.env.NEXT_PUBLIC_PAYLOAD_URL || "http://localhost:3001",
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "*" },
    ],
  },
};

export default nextConfig;
