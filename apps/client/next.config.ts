import { appsRoute, loginRoute } from '@/lib';
import { accessCookieName, refreshCookieName } from '@crm/shared';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  webpack(config) {
    // Grab the existing rule that handles SVG imports
    const fileLoaderRule = config.module.rules.find((rule: any) =>
      rule.test?.test?.('.svg'),
    );

    config.module.rules.push(
      // Reapply the existing rule, but only for svg imports ending in ?url
      {
        ...fileLoaderRule,
        test: /\.svg$/i,
        resourceQuery: /url/, // *.svg?url
      },
      // Convert all other *.svg imports to React components
      {
        test: /\.svg$/i,
        issuer: fileLoaderRule.issuer,
        resourceQuery: { not: [...fileLoaderRule.resourceQuery.not, /url/] }, // exclude if *.svg?url
        use: ['@svgr/webpack'],
      },
    );

    // Modify the file loader rule to ignore *.svg, since we have it handled now.
    fileLoaderRule.exclude = /\.svg$/i;

    return config;
  },
  experimental: {
    serverActions: {
      allowedOrigins: [
        'q2db1v0j-3000.euw.devtunnels.ms',
        'localhost:3000',
        '127.0.0.1:3000',
        'localhost:5001',
        '127.0.0.1:5001',
        'https://q2db1v0j-3000.euw.devtunnels.ms',
        'http://localhost:3000',
        'http://127.0.0.1:3000',
        'http://localhost:5001',
        'http://127.0.0.1:5001',
        '*',
      ],
    },
  },
  async redirects() {
    return [
      {
        source: '/',
        destination: appsRoute,
        permanent: true,
        has: [
          {
            type: 'cookie',
            key: refreshCookieName,
          },
        ],
      },
      {
        source: '/',
        destination: loginRoute,
        permanent: true,
        missing: [
          {
            type: 'cookie',
            key: refreshCookieName,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
