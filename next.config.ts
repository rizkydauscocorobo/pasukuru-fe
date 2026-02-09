import type { NextConfig } from "next";
// import { AppInitializer } from '@/lib/app-initialization';

const nextConfig: NextConfig = {
  /* config options here */

  reactStrictMode: true,
  pageExtensions: ["tsx", "ts", "js"],
  output: "standalone",
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com",
      },
      {
        protocol: "https",
        hostname: "storage.googleapis.com",
      },
    ],
  },
  // This can help with certain router issues
  experimental: {
    // Disable if you're having issues
    serverActions: {
      bodySizeLimit: "2mb",
    },
  },
//   serverExternalPackages: ["puppeteer-core", "puppeteer", "whatsapp-web.js"],
  // webpack: (config, { isServer }) => {
  //   if (isServer) {
  //     // Initialize Redis services on server startup
  //     import('@/lib/app-initialization').then(({ AppInitializer }) => {
  //       AppInitializer.initialize().catch(console.error);
  //     });
  //   }
  //   return config;
  // },
};

export default nextConfig;
