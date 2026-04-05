/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,

  /* Image optimization */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.saunierduval.es',
      },
      {
        protocol: 'https',
        hostname: '**.sectorclima.es',
      },
    ],
    formats: ['image/avif', 'image/webp'],
  },

  /* Headers de seguridad */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'X-Frame-Options',
            value: 'SAMEORIGIN',
          },
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
        ],
      },
    ];
  },

  /* Redirecciones */
  async redirects() {
    return [
      {
        source: '/calderas',
        destination: '/productos',
        permanent: false,
      },
    ];
  },

  /* Environment variables */
  env: {
    NEXT_PUBLIC_BRAND_NAME: 'Saunier Duval',
    NEXT_PUBLIC_SITE_URL: process.env.NEXT_PUBLIC_SITE_URL || 'https://saunierduval.sectorclima.es',
  },
};

module.exports = nextConfig;
