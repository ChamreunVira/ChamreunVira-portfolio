import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    minimumCacheTTL: 60, // Cache for 60 seconds instead of the default
  },
};

export default nextConfig;
