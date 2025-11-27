import type { NextConfig } from "next";

const nextConfig: NextConfig = {
   output: 'export', 
   images: {
    unoptimized: true,
  },// ✅ important for gh-pages deploy
};

export default nextConfig;
