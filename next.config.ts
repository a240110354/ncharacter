import type { NextConfig } from "next";

// Production CSP. It allows the analytics tags the page loads on production
// (GA4, Plausible) and the Cloudflare beacon host, plus their reporting
// endpoints, while keeping Next.js's own inline scripts and styles working.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://www.google-analytics.com https://plausible.shipsolo.io https://static.cloudflareinsights.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://www.googletagmanager.com https://www.google-analytics.com https://plausible.shipsolo.io https://static.cloudflareinsights.com",
  "connect-src 'self' https://www.googletagmanager.com https://www.google-analytics.com https://analytics.google.com https://region1.google-analytics.com https://plausible.shipsolo.io https://static.cloudflareinsights.com",
  "frame-src https://www.googletagmanager.com",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [{ key: "Content-Security-Policy", value: csp }],
      },
    ];
  },
};

export default nextConfig;
