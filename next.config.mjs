/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Separate build folders let a second dev server or a verification build run
  // without overwriting the main dev server's .next cache.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  eslint: {
    ignoreDuringBuilds: true
  }
};

export default nextConfig;
