import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Art direction lives in generated/local assets served from /public.
    remotePatterns: [],
  },
};

export default nextConfig;
