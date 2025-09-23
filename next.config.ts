import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  reactStrictMode: true,
  experimental: {
    serverActions: {
      allowedOrigins: ['localhost:8080'],
    },
  },
  webpack: (config, { dev }) => {
    if (dev) {
      config.watchOptions = {
        ignored: ['**/node_modules/**'],
        poll: 1000,
        aggregateTimeout: 300,
      };
    }
    return config;
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  // Add output configuration for standalone builds
  output: 'standalone',
  // Disable trailing slash redirection for cleaner URLs
  trailingSlash: false,
  // Configure images for better performance
  images: {
    domains: ['localhost'],
    unoptimized: false,
  },
};

export default nextConfig;
