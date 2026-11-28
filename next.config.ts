import type { NextConfig } from "next";

const isMaumzipProduction =
  process.env.CONTEXT === "production" &&
  process.env.SITE_ID === "378b8ad3-9d0b-4fa7-9ca4-591ea5de0c0c";

const nextConfig: NextConfig = {
  env: {
    MAUMZIP_DAILY_CALL_MULTIPLIER: isMaumzipProduction ? "2" : "1",
  },
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  agentRules: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          {
            key: "Content-Security-Policy",
            value: `default-src 'self'; script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
