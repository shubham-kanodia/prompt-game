import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["postgres"],
  experimental: {
    // case content + secrets live in /content and must never be bundled to the client
  },
};

export default nextConfig;
