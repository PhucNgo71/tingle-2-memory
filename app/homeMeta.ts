import type { Metadata } from "next";
import { COPY, HOME, type Lang } from "../components/landingData";

/** Title, description and links to the other languages, so that search engines show each reader the right page. */
export const homeMeta = (lang: Lang): Metadata => ({
  title: `Tingle: ${COPY[lang].title}`,
  description: COPY[lang].lead,
  alternates: { canonical: HOME[lang], languages: { ...HOME, "x-default": "/" } },
  openGraph: { siteName: "Tingle", type: "website", url: HOME[lang], title: `Tingle: ${COPY[lang].title}`, description: COPY[lang].lead, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
});
