import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Jede Seite ist statisch. Cache Components bleibt deshalb aus: Es würde
  // verlassene Seiten unsichtbar im DOM behalten, was ScrollTrigger stört.
  cacheComponents: false,
  experimental: {
    // Eigene 404-Seite, weil jede Sprache ein eigenes Root-Layout bekommt.
    globalNotFound: true,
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
