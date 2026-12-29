import type { Metadata } from "next";
import WordHub, { WORDS_IN_ALL } from "../components/WordHub";
import WordTopic from "../components/WordTopic";
import { HUB, sampleOf, shortHeadingOf, show, TEXT, topicPath, TOPICS } from "../components/wordTopics";
import type { Lang } from "../components/landingData";

type Props = { params: Promise<{ topic: string }> };

/** The pages /words/<topic>, /vi/words/<topic>, /ko/words/<topic> and /ja/words/<topic>. */
export const topicParams = () => TOPICS.map((topic) => ({ topic: topic.id }));
export const topicMeta = (lang: Lang) => async ({ params }: Props): Promise<Metadata> => {
  const { topic: id } = await params, topic = TOPICS.find((t) => t.id === id)!, text = TEXT[lang], n = topic.words.length;
  const title = text.seo(shortHeadingOf(id, lang), n), description = text.lead(n, sampleOf(topic, lang));
  return {
    title, description,
    alternates: { canonical: topicPath(lang, id), languages: { en: topicPath("en", id), vi: topicPath("vi", id), ko: topicPath("ko", id), ja: topicPath("ja", id), "x-default": topicPath("en", id) } },
    openGraph: { siteName: "Tingle", type: "website", url: topicPath(lang, id), title, description, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  };
};
export const topicPage = (lang: Lang) => async function TopicPage({ params }: Props) {
  return <WordTopic id={(await params).topic} lang={lang} />;
};

/** The pages /words, /vi/words, /ko/words and /ja/words, which list the topics. */
export const hubMeta = (lang: Lang): Metadata => {
  const { seo: title, lead } = TEXT[lang].hub, description = lead(show(WORDS_IN_ALL, lang));
  return {
    title, description,
    alternates: { canonical: HUB[lang], languages: { ...HUB, "x-default": HUB.en } },
    openGraph: { siteName: "Tingle", type: "website", url: HUB[lang], title, description, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  };
};
export const hubPage = (lang: Lang) => function Page() { return <WordHub lang={lang} />; };
