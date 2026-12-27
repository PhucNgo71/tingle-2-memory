import type { MetadataRoute } from "next";
import { HOME } from "../components/landingData";

export const dynamic = "force-static";

const SITE = "https://tingle.digital";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(Object.entries(HOME).map(([lang, path]) => [lang, SITE + path]));
  // The other pages are one file each and switch language with ?lang=.
  const inEach = (path: string) => ({ en: SITE + path, vi: `${SITE}${path}?lang=vi`, ko: `${SITE}${path}?lang=ko`, ja: `${SITE}${path}?lang=ja` });
  return [
    ...Object.values(home).map((url) => ({ url, alternates: { languages: home } })),
    ...["/map", "/cards", "/puzzle"].map((path) => ({ url: SITE + path, alternates: { languages: inEach(path) } })),
  ];
}
