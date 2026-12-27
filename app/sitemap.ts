import type { MetadataRoute } from "next";
import { HOME, type Lang } from "../components/landingData";
import { CLASS_PAGE } from "../components/classText";
import { PRIVACY } from "../components/privacyText";
import { topicPath, TOPICS } from "../components/wordTopics";

export const dynamic = "force-static";

const SITE = "https://tingle.digital";

export default function sitemap(): MetadataRoute.Sitemap {
  const home = Object.fromEntries(Object.entries(HOME).map(([lang, path]) => [lang, SITE + path]));
  const privacy = Object.fromEntries(Object.entries(PRIVACY).map(([lang, path]) => [lang, SITE + path]));
  const classes = Object.fromEntries(Object.entries(CLASS_PAGE).map(([lang, path]) => [lang, SITE + path]));
  // The other pages are one file each and switch language with ?lang=.
  const inEach = (path: string) => ({ en: SITE + path, vi: `${SITE}${path}?lang=vi`, ko: `${SITE}${path}?lang=ko`, ja: `${SITE}${path}?lang=ja` });
  return [
    ...Object.values(home).map((url) => ({ url, alternates: { languages: home } })),
    ...["/map", "/cards", "/puzzle"].map((path) => ({ url: SITE + path, alternates: { languages: inEach(path) } })),
    ...Object.values(classes).map((url) => ({ url, alternates: { languages: classes } })),
    ...Object.values(privacy).map((url) => ({ url, alternates: { languages: privacy } })),
    ...TOPICS.flatMap(({ id, words }) => {
      const languages = Object.fromEntries((Object.keys(HOME) as Lang[]).map((lang) => [lang, SITE + topicPath(lang, id)]));
      return Object.values(languages).map((url) => ({ url, alternates: { languages }, images: words.map((w) => `${SITE}/archive-images/v1/cards/${w.picture}.webp`) }));
    }),
  ];
}
