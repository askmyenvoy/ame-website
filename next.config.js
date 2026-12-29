const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'standalone',
  outputFileTracingRoot: path.join(__dirname),
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
    unoptimized: true,
  },
  reactStrictMode: true,
  async redirects() {
    return [
      {
        source: '/product',
        destination: '/how-it-works',
        permanent: true,
      },
      {
        source: '/developer',
        destination: '/builders',
        permanent: true,
      },
      {
        source: '/docs',
        destination: '/builders',
        permanent: true,
      },
      {
        source: '/docs/',
        destination: '/builders',
        permanent: true,
      },
      {
        source: '/trust-and-control',
        destination: '/trust-center',
        permanent: true,
      },
      {
        source: '/guides',
        destination: '/articles',
        permanent: true,
      },
      {
        source: '/ai-agents-calendar-access',
        destination: '/articles/ai-agents-calendar-access',
        permanent: true,
      },
      {
        source: '/can-chatgpt-schedule-meetings',
        destination: '/articles/can-chatgpt-schedule-meetings',
        permanent: true,
      },
      {
        source: '/chatgpt-google-calendar-safety',
        destination: '/articles/chatgpt-google-calendar-safety',
        permanent: true,
      },
      {
        source: '/google-calendar-mcp-for-scheduling',
        destination: '/articles/google-calendar-mcp-for-scheduling',
        permanent: true,
      },
      {
        source: '/can-claude-send-calendar-invites',
        destination: '/articles/can-claude-send-calendar-invites',
        permanent: true,
      },
      {
        source: '/agent-to-agent-meeting-scheduling',
        destination: '/articles/agent-to-agent-meeting-scheduling',
        permanent: true,
      },
      {
        source: '/how-can-an-ai-agent-book-a-meeting-with-you',
        destination: '/articles/how-can-an-ai-agent-book-a-meeting-with-you',
        permanent: true,
      },
      {
        source: '/meeting-coordination',
        destination: '/articles/meeting-coordination',
        permanent: true,
      },
      {
        source: '/cost-of-meeting-coordination',
        destination: '/articles/cost-of-meeting-coordination',
        permanent: true,
      },
      {
        source: '/booking-links-and-meeting-coordination',
        destination: '/articles/booking-links-and-meeting-coordination',
        permanent: true,
      },
      {
        source: '/booking-links-vs-meeting-coordination',
        destination: '/articles/booking-links-and-meeting-coordination',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          {
            key: 'Permissions-Policy',
            value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
          },
          {
            key: 'Cache-Control',
            value: 'no-store, no-cache, must-revalidate, proxy-revalidate'
          },
          {
            key: 'Pragma',
            value: 'no-cache'
          },
          {
            key: 'Expires',
            value: '0'
          }
        ],
      },
      {
        source: '/.well-known/ai-catalog.json',
        headers: [
          {
            key: 'Content-Type',
            value: 'application/ai-catalog+json',
          },
          {
            key: 'Access-Control-Allow-Origin',
            value: '*',
          },
        ],
      },
    ];
  },
}

module.exports = nextConfig; 