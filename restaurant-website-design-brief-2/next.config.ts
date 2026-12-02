import type { NextConfig } from "next";

/**
 * Locale routing: the app lives under /en and /fa (see src/app/[locale]).
 * These redirects keep old/shared links working without middleware.
 */
const nextConfig: NextConfig = {
  async redirects() {
    return [
      { source: "/", destination: "/en", permanent: false },
      { source: "/menu", destination: "/en/menu", permanent: false },
      { source: "/reservations", destination: "/en/reservations", permanent: false },
    ];
  },
};

export default nextConfig;
