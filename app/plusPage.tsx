import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PlusPage from "../components/PlusPage";
import type { Lang } from "../components/landingData";
import { PLUS_ON, PLUS_PAGE, PLUS_TEXT } from "../components/plusText";
import { pagesOpen } from "../lib/plus";

/** The pages /plus, /vi/plus, /ko/plus and /ja/plus. They are not on the live site while the switch is "off". */
export const plusMeta = (lang: Lang): Metadata => {
  const { seo: title, about: description } = PLUS_TEXT[lang];
  return {
    title: `${title} | Tingle`, description, robots: PLUS_ON ? undefined : { index: false, follow: false },
    alternates: { canonical: PLUS_PAGE[lang], languages: { ...PLUS_PAGE, "x-default": PLUS_PAGE.en } },
    openGraph: { siteName: "Tingle", type: "website", url: PLUS_PAGE[lang], title, description, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  };
};
export const plusPage = (lang: Lang) => function Plus() { if (!pagesOpen) notFound(); return <PlusPage lang={lang} />; };
