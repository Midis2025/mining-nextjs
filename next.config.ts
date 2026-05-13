import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Legacy /page/ redirects (old WordPress-style URLs)
      {
        source: "/page/world-news",
        destination: "/news",
        permanent: true,
      },
      {
        source: "/page/:slug*",
        destination: "/:slug*",
        permanent: true,
      },
      // Legacy category pages
      {
        source: "/category/:slug*",
        destination: "/news",
        permanent: true,
      },
      // Legacy tag pages
      {
        source: "/tag/:slug*",
        destination: "/news",
        permanent: true,
      },
      // Legacy author pages
      {
        source: "/author/:slug*",
        destination: "/about-us",
        permanent: true,
      },
      // Legacy date-based archives
      {
        source: "/:year/:month/:slug*",
        destination: "/news/:slug*",
        permanent: true,
      },
    ];
  },
  images: {
    // Bypass Vercel's paid image optimization — serve images directly from source CDN
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "www.figma.com",
        pathname: "/api/mcp/asset/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "1337",
        pathname: "/uploads/**",
      },
      {
        protocol: "https",
        hostname: "admins.miningdiscovery.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.miningdiscovery.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.media.strapiapp.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "*.strapiapp.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "maps.googleapis.com",
        pathname: "/maps/api/staticmap/**",
      },
    ],
  },
};

export default nextConfig;

