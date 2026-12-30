import HearWord from "./HearWord";
import { type Lang } from "./landingData";
import PrintButton from "./PrintButton";
import { headingOf, shortHeadingOf, HUB, ipaOf, GROUPS, sampleOf, TEXT, topicPath, TOPICS } from "./wordTopics";
import { PRIVACY, PRIVACY_TEXT } from "./privacyText";
import s from "./WordTopic.module.css";

export const LANGS: [Lang, string][] = [["en", "English"], ["vi", "Tiếng Việt"], ["ko", "한국어"], ["ja", "日本語"]];
const CARDS: Record<Lang, string> = { en: "Learn and play with these cards", vi: "Học và chơi với bộ thẻ này", ko: "이 카드로 배우고 놀기", ja: "このカードで まなぶ・あそぶ" };
const DRAWN: Record<Lang, string> = { en: "AI-generated illustration", vi: "Tranh do AI tạo", ko: "AI로 만든 그림", ja: "AIで作成したイラスト" };
export const SITE = "https://tingle.digital";

/** One topic of words, written out in full so that it can be read, and found, without scripts. */
export default function WordTopic({ id, lang }: { id: string; lang: Lang }) {
  const topic = TOPICS.find((t) => t.id === id)!, text = TEXT[lang], heading = headingOf(id, lang), home = lang === "en" ? "/" : `/${lang}`, to = (path: string) => (lang === "en" ? path : `/${lang}${path}`);
  const data = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Tingle", home], [text.hub.title, HUB[lang]], [heading, topicPath(lang, id)]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) },
    { "@context": "https://schema.org", "@type": "LearningResource", name: heading, url: SITE + topicPath(lang, id), inLanguage: lang, teaches: "English vocabulary", learningResourceType: "Flashcards", isAccessibleForFree: true, image: `${SITE}/archive-images/v1/cards/${topic.words[0].picture}.webp`, provider: { "@type": "Organization", name: "Tingle", url: SITE } },
  ];
  return (
    <main className={s.page} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <header className={s.header}>
        <a href={home} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <a className={s.playSmall} href={to("/map")}>{text.play}</a>
      </header>
      <section className={s.top}>
        <nav className={s.crumbs} aria-label={text.hub.title}><a href={HUB[lang]}>{text.hub.title}</a></nav>
        <h1>{heading}</h1>
        <p>{text.lead(topic.words.length, sampleOf(topic, lang))}</p>
        <nav className={s.langs} aria-label="Language">{LANGS.map(([l, name]) => <a key={l} href={topicPath(l, id)} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{name}</a>)}</nav>
        <p className={s.do}><a className={s.playSmall} href={`${to("/cards")}#${id}`}>{CARDS[lang]}</a><PrintButton label={text.print} className={s.print} /></p>
      </section>
      <ul className={s.words}>
        {topic.words.map((w, i) => (
          <li key={w.picture}>
            <HearWord voice={w.voice} label={text.hear.replace("{w}", w.word)} className={s.word} playing={s.playing}>
              <img src={`/archive-images/v1/cards/${w.picture}.webp`} alt={lang === "en" ? w.word : `${w.word}: ${w.meaning[lang]}`} width={400} height={400} loading={i < 4 ? "eager" : "lazy"} />
              {w.picture.startsWith("ai/") && <em className={s.ai} title={DRAWN[lang]}><img src="/cards/ai.svg" alt={DRAWN[lang]} width={30} height={15} /></em>}
              <strong lang="en">{w.word}</strong>
              {lang !== "en" && <><i lang="en-fonipa">/{ipaOf(w.word)}/</i><span>{w.meaning[lang]}</span></>}
            </HearWord>
            {w.sentence && <p><span lang="en">{w.sentence.en}</span>{lang !== "en" && w.sentence[lang] && <small>{w.sentence[lang]}</small>}</p>}
          </li>
        ))}
      </ul>
      <section className={s.play}>
        <p>{text.playText}</p>
        <a className={s.go} href={to("/map")}>{text.play}</a>
      </section>
      <nav className={s.more} aria-labelledby="more">
        <h2 id="more">{text.more}</h2>
        <ul>{(GROUPS.find((g) => g.topics.includes(id))?.topics ?? []).filter((x) => x !== id).map((x) => TOPICS.find((t) => t.id === x)!).map((t) => <li key={t.id}><a href={topicPath(lang, t.id)}>{shortHeadingOf(t.id, lang)}</a></li>)}</ul>
        <p><a href={HUB[lang]}>{text.hub.title}</a> <a href={to("/cards")}>{text.all}</a> <a href={home}>{text.home}</a> <a href={PRIVACY[lang]}>{PRIVACY_TEXT[lang].link}</a></p>
      </nav>
    </main>
  );
}
