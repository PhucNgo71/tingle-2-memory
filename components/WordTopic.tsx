import HearWord from "./HearWord";
import { type Lang } from "./landingData";
import { nameIn, sampleOf, TEXT, topicPath, TOPICS, topicTitle } from "./wordTopics";
import { PRIVACY, PRIVACY_TEXT } from "./privacyText";
import s from "./WordTopic.module.css";

const LANGS: [Lang, string][] = [["en", "English"], ["vi", "Tiếng Việt"], ["ko", "한국어"], ["ja", "日本語"]];
const SITE = "https://tingle.digital";

/** One topic of words, written out in full so that it can be read, and found, without scripts. */
export default function WordTopic({ id, lang }: { id: string; lang: Lang }) {
  const topic = TOPICS.find((t) => t.id === id)!, text = TEXT[lang], home = lang === "en" ? "/" : `/${lang}`, to = (path: string) => (lang === "en" ? path : `${path}?lang=${lang}`);
  const crumbs = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Tingle", item: SITE + home }, { "@type": "ListItem", position: 2, name: text.title(nameIn(topic, lang), topic.words.length), item: SITE + topicPath(lang, id) }] };
  return (
    <main className={s.page} lang={lang}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs).replace(/</g, "\\u003c") }} />
      <header className={s.header}>
        <a href={home} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <a className={s.playSmall} href={to("/map")}>{text.play}</a>
      </header>
      <section className={s.top}>
        <h1>{text.title(nameIn(topic, lang), topic.words.length)}</h1>
        <p>{text.lead(topic.words.length, sampleOf(topic, lang))}</p>
        <nav className={s.langs} aria-label="Language">{LANGS.map(([l, name]) => <a key={l} href={topicPath(l, id)} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{name}</a>)}</nav>
      </section>
      <ul className={s.words}>
        {topic.words.map((w, i) => (
          <li key={w.picture}>
            <HearWord voice={w.voice} label={text.hear.replace("{w}", w.word)} className={s.word} playing={s.playing}>
              <img src={`/archive-images/v1/cards/${w.picture}.webp`} alt={lang === "en" ? w.word : `${w.word}: ${w.meaning[lang]}`} width={400} height={400} loading={i < 4 ? "eager" : "lazy"} />
              <strong lang="en">{w.word}</strong>
              {lang !== "en" && <span>{w.meaning[lang]}</span>}
            </HearWord>
            {w.sentence && <p><span lang="en">{w.sentence.en}</span>{lang !== "en" && <small>{w.sentence[lang]}</small>}</p>}
          </li>
        ))}
      </ul>
      <section className={s.play}>
        <p>{text.playText}</p>
        <a className={s.go} href={to("/map")}>{text.play}</a>
      </section>
      <nav className={s.more} aria-labelledby="more">
        <h2 id="more">{text.more}</h2>
        <ul>{TOPICS.filter((t) => t.id !== id).map((t) => <li key={t.id}><a href={topicPath(lang, t.id)}>{lang === "en" ? topicTitle(t.id) : t.name[lang]}</a></li>)}</ul>
        <p><a href={to("/cards")}>{text.all}</a> <a href={home}>{text.home}</a> <a href={PRIVACY[lang]}>{PRIVACY_TEXT[lang].link}</a></p>
      </nav>
    </main>
  );
}
