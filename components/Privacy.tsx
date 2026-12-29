import { HOME, type Lang } from "./landingData";
import { PLUS_PAGES, PLUS_PRIVACY } from "./plusText";
import { CONTACT, PRIVACY, PRIVACY_TEXT } from "./privacyText";
import w from "./WordTopic.module.css";
import s from "./Privacy.module.css";

const LANGS: [Lang, string][] = [["en", "English"], ["vi", "Tiếng Việt"], ["ko", "한국어"], ["ja", "日本語"]];

export default function Privacy({ lang }: { lang: Lang }) {
  const text = PRIVACY_TEXT[lang];
  return (
    <main className={w.page} lang={lang}>
      <header className={w.header}>
        <a href={HOME[lang]} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <a className={w.playSmall} href={lang === "en" ? "/map" : `/${lang}/map`}>{text.play}</a>
      </header>
      <section className={`${w.top} ${s.top}`}>
        <h1>{text.title}</h1>
        <ul className={s.short}>{text.short.map((line) => <li key={line}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#17935c" /><path d="M6.5 12.5l3.7 3.7l7.3-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>{line}</li>)}</ul>
        <nav className={w.langs} aria-label="Language">{LANGS.map(([l, name]) => <a key={l} href={PRIVACY[l]} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{name}</a>)}</nav>
      </section>
      <article className={s.text}>
        {(PLUS_PAGES ? [...text.parts, PLUS_PRIVACY[lang]] : text.parts).map(([title, ...lines]) => <section key={title}><h2>{title}</h2>{lines.map((line) => <p key={line}>{line}</p>)}</section>)}
        <section><h2>{text.ask}</h2><p>{text.askText}</p><p><a href={`mailto:${CONTACT}`}>{CONTACT}</a></p></section>
        <p className={s.date}>{text.date}</p>
        <p><a href={HOME[lang]}>{text.home}</a></p>
      </article>
    </main>
  );
}
