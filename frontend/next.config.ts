import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'staging.storage.pe.gov.br',
      },
    ],
  },
};

export default nextConfig;
