import type { NextConfig } from "next";

const PAGES = ["map", "cards", "puzzle"], LANGS = ["vi", "ko", "ja"];

// Every page is still built ahead of time. Only /api/count and /numbers run on the server.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  // These three pages are plain files in public/, one file for each language.
  // scripts/page-langs.mjs makes the vi, ko and ja files from index.html before each build.
  rewrites: async () => ({
    beforeFiles: PAGES.flatMap((page) => [
      { source: `/${page}`, destination: `/${page}/index.html` },
      ...LANGS.map((lang) => ({ source: `/${lang}/${page}`, destination: `/${page}/${lang}.html` })),
    ]),
    afterFiles: [],
    fallback: [],
  }),
  // Older links, such as printed class codes, still carry ?lang=.
  redirects: async () => PAGES.flatMap((page) => LANGS.map((lang) => ({
    source: `/${page}`, has: [{ type: "query" as const, key: "lang", value: lang }], destination: `/${lang}/${page}`, permanent: true,
  }))),
};

export default nextConfig;
