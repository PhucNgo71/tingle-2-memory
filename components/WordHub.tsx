import type { Lang } from "./landingData";
import { PRIVACY, PRIVACY_TEXT } from "./privacyText";
import { HUB, TEXT, topicPath, TOPICS } from "./wordTopics";
import { TOPIC_LINKS } from "./topicLinks";
import { LANGS, SITE } from "./WordTopic";
import s from "./WordTopic.module.css";

export const WORDS_IN_ALL = TOPICS.reduce((n, t) => n + t.words.length, 0);

/** All topics of words on one page. */
export default function WordHub({ lang }: { lang: Lang }) {
  const text = TEXT[lang], home = lang === "en" ? "/" : `/${lang}`, to = (path: string) => (lang === "en" ? path : `/${lang}${path}`);
  const data = [
    { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Tingle", home], [text.hub.title, HUB[lang]]].map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: SITE + path })) },
    { "@context": "https://schema.org", "@type": "ItemList", name: text.hub.title, itemListElement: TOPICS.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: text.heading[t.id], url: SITE + topicPath(lang, t.id) })) },
  ];
  return (
    <main className={s.page} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
      <header className={s.header}>
        <a href={home} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <a className={s.playSmall} href={to("/map")}>{text.play}</a>
      </header>
      <section className={s.top}>
        <h1>{text.hub.title}</h1>
        <p>{text.hub.lead(WORDS_IN_ALL)}</p>
        <nav className={s.langs} aria-label="Language">{LANGS.map(([l, name]) => <a key={l} href={HUB[l]} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{name}</a>)}</nav>
      </section>
      <ul className={`${s.words} ${s.topics}`}>
        {TOPICS.map((t, i) => (
          <li key={t.id}>
            <a href={topicPath(lang, t.id)} className={s.word}>
              <img src={`/archive-images/v1/cards/${TOPIC_LINKS.find((x) => x.id === t.id)!.picture}.webp`} alt="" width={400} height={400} loading={i < 4 ? "eager" : "lazy"} />
              <strong>{text.heading[t.id]}</strong>
              <span>{text.hub.count(t.words.length)}</span>
            </a>
          </li>
        ))}
      </ul>
      <section className={s.play}>
        <p>{text.playText}</p>
        <a className={s.go} href={to("/map")}>{text.play}</a>
      </section>
      <nav className={s.more} aria-label="Tingle">
        <p><a href={to("/cards")}>{text.all}</a> <a href={home}>{text.home}</a> <a href={PRIVACY[lang]}>{PRIVACY_TEXT[lang].link}</a></p>
      </nav>
    </main>
  );
}
