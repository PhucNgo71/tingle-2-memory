import type { Metadata } from "next";
import Privacy from "../components/Privacy";
import type { Lang } from "../components/landingData";
import { PRIVACY, PRIVACY_TEXT } from "../components/privacyText";

/** The pages /privacy, /vi/privacy, /ko/privacy and /ja/privacy. */
export const privacyMeta = (lang: Lang): Metadata => {
  const { seo: title, about: description } = PRIVACY_TEXT[lang];
  return {
    title, description,
    alternates: { canonical: PRIVACY[lang], languages: { ...PRIVACY, "x-default": PRIVACY.en } },
    openGraph: { siteName: "Tingle", type: "website", url: PRIVACY[lang], title, description, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  };
};
export const privacyPage = (lang: Lang) => function PrivacyPage() { return <Privacy lang={lang} />; };
