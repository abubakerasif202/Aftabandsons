import type { NextConfig } from 'next';

import { isProductionIndexingAllowed } from './lib/indexing';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    formats: ['image/webp'],
    deviceSizes: [320, 390, 430, 640, 750, 828, 1080, 1200, 1440, 1920, 2048],
    imageSizes: [32, 48, 64, 96, 128, 256, 384],
  },
  output: 'standalone',
  transpilePackages: ['motion', 'three', '@react-three/fiber', '@react-three/drei'],
  async headers() {
    const scripts = process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : '';
    const policy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${scripts} https://www.googletagmanager.com`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https://www.google-analytics.com",
      "font-src 'self'",
      "connect-src 'self' blob: https://api.web3forms.com https://*.google-analytics.com https://www.googletagmanager.com",
      "media-src 'self' blob:",
      "worker-src 'self' blob:",
      "object-src 'none'",
      "base-uri 'self'",
      "frame-ancestors 'none'",
      "form-action 'self'",
    ].join('; ');
    const baseHeaders = [
      { key: 'Content-Security-Policy', value: policy },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=()',
      },
    ];

    if (!isProductionIndexingAllowed()) {
      baseHeaders.push({ key: 'X-Robots-Tag', value: 'noindex, nofollow' });
    }

    return [
      {
        source: '/(.*)',
        headers: baseHeaders,
      },
    ];
  },
  webpack: (config, { dev }) => {
    if (dev && process.env.DISABLE_HMR === 'true') {
      config.watchOptions = {
        ignored: /.*/,
      };
    }
    return config;
  },
};

export default nextConfig;
