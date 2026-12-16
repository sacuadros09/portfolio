import { networkInterfaces } from "node:os";
import type { NextConfig } from "next";
import { localeRedirects } from "./src/i18n/redirects";

// The /lab prototype works in development, or in a build made with ENABLE_LAB=1.
const labEnabled = process.env.NODE_ENV === "development" || process.env.ENABLE_LAB === "1";

// Lets a phone on the same network open the dev server.
const lanAddresses = Object.values(networkInterfaces())
  .flat()
  .flatMap((net) => (net && net.family === "IPv4" && !net.internal ? [net.address] : []));

const nextConfig: NextConfig = {
  env: { LAB_ENABLED: labEnabled ? "1" : "" },
  allowedDevOrigins: lanAddresses,
  // Project instructions live in CLAUDE.md; stop Next.js from writing its own.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
  },
  poweredByHeader: false,
  async headers() {
    // No Content-Security-Policy yet: the theme script and the structured data are inline
    // and would need nonces or hashes (see the audit notes in ROADMAP.md).
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
          { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
        ],
      },
    ];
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
