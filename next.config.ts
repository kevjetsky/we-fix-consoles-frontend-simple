import type { NextConfig } from 'next';

// A static export (out/), published to Cloudflare Pages. Security headers are in public/_headers.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  output: 'export',
  turbopack: {}, // Required: explicitly declare turbopack to avoid conflict with any webpack remnants
};

export default nextConfig;
