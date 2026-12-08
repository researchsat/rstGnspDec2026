// STATIC_EXPORT=1 (npm run export) builds plain HTML files into out/ for FTP
// hosting. Static hosting cannot run the contact API route, so that build
// leaves it out: the route file is named route.api.ts and only the server
// build lists "api.ts" as a page extension.
const isExport = process.env.STATIC_EXPORT === "1";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Separate build folders let a second dev server or a verification build run
  // without overwriting the main dev server's .next cache.
  distDir: process.env.NEXT_DIST_DIR || ".next",
  eslint: {
    ignoreDuringBuilds: true
  },
  ...(isExport
    ? {
        output: "export",
        trailingSlash: true,
        images: { unoptimized: true },
        pageExtensions: ["tsx", "ts"]
      }
    : {
        pageExtensions: ["tsx", "ts", "api.ts"]
      })
};

export default nextConfig;
