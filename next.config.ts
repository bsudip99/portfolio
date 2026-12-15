import type { NextConfig } from "next";

const securityHeaders = [
  // HTTPS only for two years. Add "; preload" once every subdomain serves HTTPS.
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self' mailto:; object-src 'none'" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  // One canonical host: send the bare domain to www so search engines index a single URL.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "bhandari-sudip.com.np" }],
        destination: "https://www.bhandari-sudip.com.np/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
