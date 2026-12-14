import type { NextConfig } from "next";
import { localeRedirects } from "./src/i18n/redirects";

const nextConfig: NextConfig = {
  // Project instructions live in CLAUDE.md; stop Next.js from writing its own.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  async redirects() {
    return localeRedirects();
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
