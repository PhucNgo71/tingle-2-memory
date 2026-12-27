import type { Metadata } from "next";
import ClassPage, { type ClassCity } from "../components/ClassPage";
import { CLASS_PAGE, CLASS_TEXT } from "../components/classText";
import type { Lang } from "../components/landingData";
import cities from "../content/class-cities.json";
import codes from "../content/class-codes.json";

/** The pages /class, /vi/class, /ko/class and /ja/class. */
export const classMeta = (lang: Lang): Metadata => {
  const { seo: title, about: description } = CLASS_TEXT[lang];
  return {
    title, description,
    alternates: { canonical: CLASS_PAGE[lang], languages: { ...CLASS_PAGE, "x-default": CLASS_PAGE.en } },
    openGraph: { siteName: "Tingle", type: "website", url: CLASS_PAGE[lang], title, description, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  };
};
export const classPage = (lang: Lang) => {
  // Only the texts and codes of this language go to the browser.
  const list: ClassCity[] = cities.map((c) => ({ city: c.city, name: c.name[lang], code: (codes[lang] as Record<string, string>)[c.city], words: c.words.map((x) => ({ word: x.word, meaning: lang === "en" ? undefined : x[lang] })) }));
  return function Page() { return <ClassPage lang={lang} cities={list} />; };
};
