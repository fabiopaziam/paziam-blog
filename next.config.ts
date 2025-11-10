// next.config.ts
import type { NextConfig } from "next";

const nextConfig = {
  reactStrictMode: true,
  experimental: {
    typedRoutes: true, // segurança em rotas
  },

  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "cdn.pixabay.com" },
      { protocol: "https", hostname: "picsum.photos" },
    ],
  },

  output: "standalone",

  typescript: {
    ignoreBuildErrors: false, 
  },

  trailingSlash: false,
} satisfies NextConfig;

export default nextConfig;
