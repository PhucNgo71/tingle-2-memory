import { HOME, type Lang } from "./landingData";
import PlusCode from "./PlusCode";
import { PLUS_HOME, PLUS_PAGE, PLUS_TEXT } from "./plusText";
import { PRIVACY, PRIVACY_TEXT } from "./privacyText";
import w from "./WordTopic.module.css";
import s from "./PlusPage.module.css";

const LANGS: [Lang, string][] = [["en", "English"], ["vi", "Tiếng Việt"], ["ko", "한국어"], ["ja", "日本語"]];
const FAN = ["toucan", "rocket", "trex"];
const Tick = () => <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5l10-12" /></svg>;

export default function PlusPage({ lang }: { lang: Lang }) {
  const text = PLUS_TEXT[lang];
  return (
    <main className={w.page} lang={lang}>
      <header className={w.header}>
        <a href={HOME[lang]} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <a className={w.playSmall} href={lang === "en" ? "/map" : `/${lang}/map`}>{PRIVACY_TEXT[lang].play}</a>
      </header>
      <section className={`${w.top} ${s.top}`}>
        <div>
          <h1>{text.title}</h1>
          <p>{text.lead}</p>
          <p className={s.price}>{PLUS_HOME[lang].price}</p>
          <p>{text.once}</p>
          <PlusCode buy={text.buy} have={text.have} mine={text.mine} keep={text.keep} />
        </div>
        <div className={s.fan} aria-hidden="true">{FAN.map((word) => <img key={word} src={`/archive-images/v1/cards/ai/${word}.webp`} alt="" width={400} height={400} />)}</div>
      </section>
      <section className={s.sides}>
        <div><h2>{text.freeTitle}</h2><ul>{text.free.map((x) => <li key={x}><Tick />{x}</li>)}</ul></div>
        <div className={s.more}><h2>{text.plusTitle}</h2><ul>{text.plus.map((x) => <li key={x}><Tick />{x}</li>)}</ul></div>
      </section>
      <section className={s.parts}>
        <dl>{text.parts.map(([q, a]) => <div key={q}><dt>{q}</dt><dd>{a}</dd></div>)}</dl>
        <nav aria-label="Tingle Plus"><a href="/terms">{PLUS_HOME[lang].terms}</a><a href="/refunds">{PLUS_HOME[lang].refunds}</a><a href={PRIVACY[lang]}>{PRIVACY_TEXT[lang].link}</a>{LANGS.filter(([l]) => l !== lang).map(([l, name]) => <a key={l} href={PLUS_PAGE[l]} hrefLang={l} lang={l}>{name}</a>)}</nav>
      </section>
    </main>
  );
}
