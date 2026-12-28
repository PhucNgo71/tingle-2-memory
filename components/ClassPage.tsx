"use client";
import { useEffect, useState } from "react";
import { HOME, type Lang } from "./landingData";
import { CLASS_PAGE, CLASS_TEXT } from "./classText";
import w from "./WordTopic.module.css";
import s from "./ClassPage.module.css";

export type ClassCity = { city: string; name: string; code: string; words: { word: string; meaning?: string }[] };
const LANGS: [Lang, string][] = [["en", "English"], ["vi", "Tiếng Việt"], ["ko", "한국어"], ["ja", "日本語"]];
const SIZE = 37;

/** Turns the hexadecimal number of a code into the squares to draw. */
function squares(code: string) {
  const bits = [...code].map((h) => parseInt(h, 16).toString(2).padStart(4, "0")).join("").slice(-SIZE * SIZE);
  let path = "";
  for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) if (bits[y * SIZE + x] === "1") path += `M${x} ${y}h1v1h-1z`;
  return path;
}

export default function ClassPage({ lang, cities }: { lang: Lang; cities: ClassCity[] }) {
  const text = CLASS_TEXT[lang];
  const [at, setAt] = useState(0);
  const [copied, setCopied] = useState(false);
  // A link to this page can name its city too.
  useEffect(() => {
    const i = cities.findIndex((c) => c.city === new URLSearchParams(location.search).get("city"));
    if (i > 0) setAt(i);
  }, [cities]);
  const here = cities[at], path = `/map?city=${encodeURIComponent(here.city)}&lang=${lang}`, link = `https://tingle.digital${path}`;
  const roomPath = `${lang === "en" ? "" : `/${lang}`}/room`;
  const copy = async () => { try { await navigator.clipboard.writeText(link); setCopied(true); } catch { setCopied(false); } };
  return (
    <main className={`${w.page} ${s.page}`} lang={lang}>
      <header className={w.header}>
        <a href={HOME[lang]} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <a className={w.playSmall} href={path}>{text.open}</a>
      </header>
      <section className={`${w.top} ${s.top}`}>
        <h1>{text.title}</h1>
        <p>{text.lead}</p>
        <nav className={w.langs} aria-label="Language">{LANGS.map(([l, name]) => <a key={l} href={CLASS_PAGE[l]} hrefLang={l} lang={l} aria-current={l === lang ? "page" : undefined}>{name}</a>)}</nav>
      </section>
      <section className={s.room}>
        <div>
          <h2>{text.room[0]}</h2>
          <p>{text.room[1]}</p>
          <div className={s.roomGo}>
            <a className={w.go} href={`${roomPath}?new`}>{text.room[2]}</a>
            <a className={s.plain} href={roomPath}>{text.room[3]}</a>
          </div>
        </div>
        <ol>{text.roomHow.map(([title, line]) => <li key={title}><strong>{title}</strong><p>{line}</p></li>)}</ol>
      </section>
      <section className={s.desk}>
        <label className={s.pick}>{text.pick}
          <select value={at} onChange={(e) => { setAt(Number(e.target.value)); setCopied(false); }}>{cities.map((c, i) => <option key={c.city} value={i}>{c.name}</option>)}</select>
        </label>
        <div className={s.sheet}>
          <div className={s.code}>
            <svg viewBox={`-4 -4 ${SIZE + 8} ${SIZE + 8}`} role="img" aria-label={link} shapeRendering="crispEdges"><path d={squares(here.code)} /></svg>
            <p>{text.scan} <strong>{here.name}</strong></p>
          </div>
          <div className={s.words}>
            <h2>{text.words}</h2>
            <ul>{here.words.map((x) => <li key={x.word}><img src={`/archive-images/v1/cards/${x.word}.webp`} alt="" width={400} height={400} /><strong>{x.word}</strong>{x.meaning && <span>{x.meaning}</span>}</li>)}</ul>
          </div>
        </div>
        <div className={s.tools}>
          <button type="button" className={w.go} onClick={() => print()}>{text.print}</button>
          <button type="button" className={s.plain} onClick={copy}><span aria-live="polite">{copied ? text.copied : text.copy}</span></button>
        </div>
      </section>
      <section className={s.how}>
        <h2>{text.how}</h2>
        <ol>{text.steps.map(([title, line]) => <li key={title}><strong>{title}</strong><p>{line}</p></li>)}</ol>
        <ul>{text.facts.map((line) => <li key={line}>{line}</li>)}</ul>
      </section>
    </main>
  );
}
