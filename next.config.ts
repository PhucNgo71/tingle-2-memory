import type { NextConfig } from "next";

// Every page is still built ahead of time. Only /api/count and /numbers run on the server.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // These three pages are plain files in public/, each in a folder of its own.
  rewrites: async () => ({
    beforeFiles: ["map", "cards", "puzzle"].map((page) => ({ source: `/${page}`, destination: `/${page}/index.html` })),
    afterFiles: [],
    fallback: [],
  }),
};

export default nextConfig;
