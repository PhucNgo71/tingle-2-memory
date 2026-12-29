import type { NextConfig } from "next";
import plus from "./content/plus.json";

const PAGES = ["map", "cards", "puzzle"], LANGS = ["vi", "ko", "ja"];

// Apple Pay and Google Pay inside the window of Paddle, only while Tingle Plus is on sale or on a trial copy.
const PAY = plus.stage === "on" || process.env.VERCEL_ENV !== "production" ? '(self "https://buy.paddle.com" "https://sandbox-buy.paddle.com")' : "()";

// Every page is still built ahead of time. Only /api/count and /numbers run on the server.
const nextConfig: NextConfig = {
  images: { unoptimized: true },
  poweredByHeader: false,
  // These three pages are plain files in public/, one file for each language.
  // scripts/page-langs.mjs makes the vi, ko and ja files from index.html before each build.
  rewrites: async () => ({
    beforeFiles: PAGES.flatMap((page) => [
      { source: `/${page}`, destination: `/${page}/index.html` },
      ...LANGS.map((lang) => ({ source: `/${lang}/${page}`, destination: `/${page}/${lang}.html` })),
    ]).concat([
      // The room is the game with room.js on top of it.
      { source: "/room", destination: "/map/index.html" },
      ...LANGS.map((lang) => ({ source: `/${lang}/room`, destination: `/map/${lang}.html` })),
    ]),
    afterFiles: [],
    fallback: [],
  }),
  // Pictures and fonts stay on the player's device for a month, voices and films for a week, so that a second visit asks for little.
  headers: async () => [
    // No other site may put Tingle in a frame, and no page may ask for the camera, the microphone or the place of a child.
    { source: "/:path*", headers: [
      { key: "Content-Security-Policy", value: "frame-ancestors 'self'; base-uri 'self'; object-src 'none'; form-action 'self'" },
      { key: "X-Content-Type-Options", value: "nosniff" },
      { key: "X-Frame-Options", value: "SAMEORIGIN" },
      { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      { key: "Permissions-Policy", value: `camera=(), microphone=(), geolocation=(), payment=${PAY}` },
    ] },
    // A room is for one class and one hour, not for search engines.
    ...["/room", "/:lang(vi|ko|ja)/room"].map((source) => ({ source, headers: [{ key: "X-Robots-Tag", value: "noindex" }] })),
    ...["/archive-images/v1/:path*", "/map/:file(.*\\.(?:woff2|webp|png|jpg))", "/tingle-:file(.*\\.(?:png|webp))"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=86400" }] })),
    ...["/map/voice/:file*", "/cards/more-voice/:file*", "/home/:file*"].map((source) => ({ source, headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] })),
  ],
  redirects: async () => [
    // There is one Tingle: the live copies on vercel.app lead to tingle.digital. Previews of pull requests stay as they are.
    ...(process.env.VERCEL_ENV === "production" ? [{
      source: "/:path*", has: [{ type: "host" as const, value: "(?<copy>.+)\\.vercel\\.app" }], destination: "https://tingle.digital/:path*", permanent: true,
    }] : []),
    // Older links, such as printed class codes, still carry ?lang=.
    ...[...PAGES, "room"].flatMap((page) => LANGS.map((lang) => ({
    source: `/${page}`, has: [{ type: "query" as const, key: "lang", value: lang }], destination: `/${lang}/${page}`, permanent: true,
  }))),
  ],
};

export default nextConfig;
