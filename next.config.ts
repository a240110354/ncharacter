import type { NextConfig } from "next";

const scriptSrc = [
  "'self'",
  "'unsafe-inline'",
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://plausible.shipsolo.io",
  "https://static.cloudflareinsights.com",
  "https://www.clarity.ms",
];

const connectSrc = [
  "'self'",
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://plausible.shipsolo.io",
  "https://static.cloudflareinsights.com",
  "https://cloudflareinsights.com",
  "https://www.clarity.ms",
];

const imgSrc = [
  "'self'",
  "data:",
  "https://www.googletagmanager.com",
  "https://www.google-analytics.com",
  "https://plausible.shipsolo.io",
  "https://www.clarity.ms",
];

const frameSrc = ["'self'", "https://www.googletagmanager.com"];

// Analytics tags and their reporting hosts, allowed on production builds only.
const productionCsp = [
  `script-src ${scriptSrc.join(" ")}`,
  `connect-src ${connectSrc.join(" ")}`,
  `img-src ${imgSrc.join(" ")}`,
  `frame-src ${frameSrc.join(" ")}`,
].join("; ");

const nextConfig: NextConfig = {
  async headers() {
    if (process.env.NEXT_PUBLIC_BUILD_ENV !== "production") {
      return [];
    }
    return [
      {
        source: "/:path*",
        headers: [{ key: "Content-Security-Policy", value: productionCsp }],
      },
    ];
  },
};

export default nextConfig;
