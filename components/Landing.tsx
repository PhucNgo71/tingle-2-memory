"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { CITIES, COPY, SCREENS, WORDS, type Copy, type Lang } from "./landingData";
import s from "./Landing.module.css";

const card = (word: string) => `/archive-images/v1/cards/${word}.webp`;
const FRIEND = "/tingle-adventure-friend.webp";
const INKS = ["#b3401a", "#17724a", "#1b62ad", "#7a3fb0"];
const BLOCK_COLORS = ["#ff6a13", "#17935c", "#f2b400", "#2272d8", "#8a4fc4", "#e24a8b", "#d8342b"];

/* ---- Sound: the recorded voices of Tingle Map, one file per city ---- */
let player: HTMLAudioElement | undefined;
let turn = 0;
const packs: Record<number, Promise<Record<string, string[]>>> = {};
const voicePack = (file: number) =>
  (packs[file] ??= fetch(`/map/voice/${file}.json`).then((r) => {
    if (!r.ok) throw new Error(String(r.status));
    return r.json();
  }).catch((error) => { delete packs[file]; throw error; }));

/** Plays the word, then its sentence if asked. Called from a tap, so phones allow the sound. */
async function say(file: number, word: string, withSentence = false) {
  const me = ++turn;
  if (!player) player = new Audio();
  const audio = player;
  audio.pause();
  // Starts the element inside the tap itself; the clip may arrive a moment later.
  audio.src = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA";
  audio.play().catch(() => {});
  try {
    const clips = (await voicePack(file))[word];
    for (const clip of withSentence ? clips.slice(0, 2) : clips.slice(0, 1)) {
      if (me !== turn) return;
      await new Promise<void>((done) => {
        audio.onended = audio.onpause = audio.onerror = () => done();
        audio.src = `data:audio/mpeg;base64,${clip}`;
        audio.play().catch(() => done());
      });
    }
  } catch { /* The page works without sound. */ }
}

let context: AudioContext | undefined;
function tone(from: number, to: number, volume: number, seconds: number) {
  try {
    context ??= new AudioContext();
    const now = context.currentTime, osc = context.createOscillator(), gain = context.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(from, now);
    osc.frequency.exponentialRampToValueAtTime(to, now + seconds);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + seconds);
    osc.connect(gain).connect(context.destination);
    osc.start(now);
    osc.stop(now + seconds);
  } catch { /* No sound on this device. */ }
}
const thud = () => tone(170, 48, 0.5, 0.2);

const isCalm = () => typeof matchMedia !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---- Passport stamps, drawn like the ones in the game ---- */
const EDGES = [[0, 1], [4, 12], [5, 8], [3, 20], [6, 6], [4, 16], [5, 10], [3, 24]];
const edgePath = (shape: number) => {
  const [depth, lobes] = EDGES[shape];
  return Array.from({ length: 121 }, (_, i) => {
    const a = (i * Math.PI) / 60, r = 95 + depth * Math.cos(lobes * a);
    return `${i ? "L" : "M"}${(r * Math.cos(a)).toFixed(1)} ${(r * Math.sin(a)).toFixed(1)}`;
  }).join("") + "Z";
};

function StampDefs() {
  return (
    <svg width="0" height="0" className={s.defs} aria-hidden="true">
      <defs>
        <path id="stamp-top" d="M-63 0A63 63 0 0 1 63 0" />
        <path id="stamp-bottom" d="M-76 0A76 76 0 0 0 76 0" />
        <clipPath id="stamp-middle"><circle r="54" /></clipPath>
        {INKS.map((ink, i) => {
          const [r, g, b] = [1, 3, 5].map((k) => (parseInt(ink.slice(k, k + 2), 16) / 255).toFixed(3));
          // One ink from a colour picture: dark parts print, light parts stay paper.
          return (
            <filter key={ink} id={`stamp-ink-${i}`} colorInterpolationFilters="sRGB" x="0" y="0" width="1" height="1">
              <feColorMatrix values={`0 0 0 0 ${r} 0 0 0 0 ${g} 0 0 0 0 ${b} -.4 -1 -.15 0 1.5`} />
            </filter>
          );
        })}
      </defs>
    </svg>
  );
}

type StampCity = { city: string; country: string; word: string; shape: number; ink: number };

function StampArt({ stamp }: { stamp: StampCity }) {
  const color = INKS[stamp.ink];
  return (
    <g fill="none" stroke={color}>
      <path d={edgePath(stamp.shape)} strokeWidth="5" />
      <circle r="84" strokeWidth="1.5" />
      <circle r="56" strokeWidth="2" />
      <image href={card(stamp.word)} x="-54" y="-54" width="108" height="108" clipPath="url(#stamp-middle)" filter={`url(#stamp-ink-${stamp.ink})`} />
      <g fill={color} stroke="none" textAnchor="middle" className={s.stampText}>
        <text fontSize="19" letterSpacing="1"><textPath href="#stamp-top" startOffset="50%">{stamp.city.toUpperCase()}</textPath></text>
        <text fontSize="16" letterSpacing="1"><textPath href="#stamp-bottom" startOffset="50%">{stamp.country.toUpperCase()}</textPath></text>
      </g>
    </g>
  );
}

/** The wooden stamper with a face. It comes down, presses and lifts; the ink shows at the press. */
function Stamper({ ink }: { ink: string }) {
  return (
    <g className={s.stamper} aria-hidden="true">
      <rect x="-68" y="20" width="136" height="18" rx="8" fill={ink} />
      <rect x="-76" y="-28" width="152" height="52" rx="18" fill="#d29a63" />
      <path d="M-26-28C-18-68-18-80-26-108H26C18-80 18-68 26-28Z" fill="#c08a4a" />
      <path d="M0-216C-4-240-28-244-36-236C-28-216-12-212 0-216C4-244 28-252 38-242C30-218 14-212 0-216Z" fill="#7ccb57" />
      <circle cy="-156" r="62" fill="#efc797" />
      <path d="M-14-144Q0-130 14-144" fill="none" stroke="#2b1608" strokeWidth="6" strokeLinecap="round" />
      <circle cx="-22" cy="-164" r="7" fill="#2b1608" /><circle cx="22" cy="-164" r="7" fill="#2b1608" />
      <circle cx="-36" cy="-146" r="9" fill="#ff8f9f" opacity=".7" /><circle cx="36" cy="-146" r="9" fill="#ff8f9f" opacity=".7" />
    </g>
  );
}

/* ---- The puzzle at the top ---- */
const CELL = 400 / 3;
const DOWN = [[1, -1, 1], [-1, 1, -1]], ACROSS = [[-1, 1, -1], [1, -1, 1]];
const side = (x: number, y: number, dx: number, dy: number, tab: number) => {
  const p = (a: number, b: number) => `${(x + dx * CELL * a - dy * CELL * b * tab).toFixed(1)} ${(y + dy * CELL * a + dx * CELL * b * tab).toFixed(1)}`;
  return tab ? `L${p(0.38, 0)}C${p(0.44, 0.06)} ${p(0.28, 0.24)} ${p(0.5, 0.24)}C${p(0.72, 0.24)} ${p(0.56, 0.06)} ${p(0.62, 0)}L${p(1, 0)}` : `L${p(1, 0)}`;
};
const PIECES = Array.from({ length: 9 }, (_, i) => {
  const c = i % 3, r = (i - c) / 3, x = c * CELL, y = r * CELL;
  return `M${x} ${y}` + side(x, y, 1, 0, r ? ACROSS[r - 1][c] : 0) + side(x + CELL, y, 0, 1, c < 2 ? DOWN[c][r] : 0)
    + side(x + CELL, y + CELL, -1, 0, r < 2 ? -ACROSS[r][c] : 0) + side(x, y + CELL, 0, -1, c ? -DOWN[c - 1][r] : 0) + "Z";
});
// Which piece snaps in first, and where each one waits. Fixed, so the server and the browser draw the same page.
const ORDER = [4, 1, 7, 3, 5, 0, 8, 2, 6];
const LOOSE = ["-16px,12px) rotate(-26deg", "10px,-14px) rotate(31deg", "18px,10px) rotate(-22deg", "-14px,-8px) rotate(24deg", "8px,16px) rotate(-33deg", "14px,-10px) rotate(21deg", "-12px,14px) rotate(28deg", "6px,-16px) rotate(-24deg", "16px,8px) rotate(35deg"];

function Puzzle({ copy }: { copy: Copy }) {
  const [round, setRound] = useState(0);
  const [used, setUsed] = useState<number[]>([]);
  const [wrong, setWrong] = useState<{ at: number; n: number } | null>(null);
  const [inked, setInked] = useState(false);
  const nextButton = useRef<HTMLButtonElement>(null);
  const item = WORDS[round];
  const solved = used.length === item.word.length;
  const placed = Math.round((9 * used.length) / item.word.length);

  useEffect(() => {
    if (!solved) return;
    const timer = setTimeout(() => { setInked(true); thud(); }, isCalm() ? 0 : 1150);
    nextButton.current?.focus({ preventScroll: true });
    return () => clearTimeout(timer);
  }, [solved]);

  const tap = (index: number) => {
    if (used.includes(index) || solved) return;
    if (item.tray[index] !== item.word[used.length]) {
      tone(150, 140, 0.18, 0.12);
      setWrong({ at: index, n: (wrong?.n ?? 0) + 1 });
      return;
    }
    tone(420 + used.length * 60, 430 + used.length * 60, 0.18, 0.1);
    setWrong(null);
    const next = [...used, index];
    setUsed(next);
    if (next.length === item.word.length) say(item.voice, item.word, true);
    else voicePack(item.voice).catch(() => {});
  };
  const next = () => { setUsed([]); setInked(false); setWrong(null); setRound((round + 1) % WORDS.length); };
  const [before, after] = copy.facts[round].split(/\[.+?\]/), meaning = copy.facts[round].match(/\[(.+?)\]/)?.[1] ?? "";

  return (
    <div className={s.toy}>
      <img className={`${s.friend} ${solved ? s.cheer : ""}`} src={FRIEND} alt="" width={560} height={570} />
      <div className={s.board}>
        <div className={s.picture} key={round}>
          <svg viewBox="0 0 400 400" role="img" aria-label={solved ? item.word : copy.pictureLabel}>
            {PIECES.map((d, i) => (
              <g key={i} className={`${s.piece} ${solved ? s.joined : ""}`} style={{ transform: ORDER.indexOf(i) < placed ? "none" : `translate(${LOOSE[i]}) scale(.86)` }}>
                <clipPath id={`piece-${i}`}><path d={d} /></clipPath>
                <g clipPath={`url(#piece-${i})`}><image href={card(item.word)} width="400" height="400" /><path d={d} className={s.cut} /></g>
              </g>
            ))}
            <image href={card(item.word)} width="400" height="400" className={solved ? s.finished : s.dry} />
          </svg>
          {solved && (
            <svg className={s.prize} viewBox="-105 -105 210 210" aria-hidden="true">
              <g className={inked ? s.inked : s.dry}><circle r="100" fill="#fffaf0" /><g transform="rotate(-9)"><StampArt stamp={item} /></g></g>
              <Stamper ink={INKS[item.ink]} />
            </svg>
          )}
        </div>
        <div className={s.side}>
          <p className={s.says} role="status">
            {solved
              ? <>{item.fact}{copy.facts[round] !== "" && <span>{before}<b>{meaning}</b>{after}</span>}</>
              : copy.tryIt}
          </p>
          <div className={s.rail} style={{ "--n": item.word.length } as CSSProperties}>
            {[...item.word].map((letter, i) => (
              i < used.length
                ? <span key={i} className={`${s.block} ${s.dropped}`} style={{ "--c": BLOCK_COLORS[letter.charCodeAt(0) % 7] } as CSSProperties}>{letter}</span>
                : <span key={i} className={`${s.slot} ${i === used.length ? s.now : ""}`} />
            ))}
          </div>
          {solved ? (
            <div className={s.after}>
              <button ref={nextButton} type="button" className={s.quiet} onClick={next}>{copy.another}</button>
            </div>
          ) : (
            <div className={s.tray} key={`tray-${round}`} style={{ "--n": item.tray.length } as CSSProperties}>
              {[...item.tray].map((letter, i) => (
                <button key={`${i}-${wrong?.at === i ? wrong.n : 0}`} type="button" autoFocus={false} aria-label={copy.letter.replace("{x}", letter)} disabled={used.includes(i)}
                  className={`${s.block} ${used.includes(i) ? s.used : ""} ${wrong?.at === i ? s.no : ""}`} style={{ "--c": BLOCK_COLORS[letter.charCodeAt(0) % 7] } as CSSProperties} onClick={() => tap(i)}>{letter}</button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---- A printed word card, cut like a jigsaw ---- */
const PW = 100, PH = 130;
const edge = (x: number, y: number, dx: number, dy: number, length: number, tab: number) => {
  // The tab is the same size on every edge, in the middle of it.
  const p = (a: number, b: number) => { const along = length / 2 + (a - 0.5) * 100; return `${(x + dx * along - dy * 100 * b * tab).toFixed(1)} ${(y + dy * along + dx * 100 * b * tab).toFixed(1)}`; };
  const end = `L${(x + dx * length).toFixed(1)} ${(y + dy * length).toFixed(1)}`;
  return tab ? `L${p(0.38, 0)}C${p(0.44, 0.06)} ${p(0.28, 0.24)} ${p(0.5, 0.24)}C${p(0.72, 0.24)} ${p(0.56, 0.06)} ${p(0.62, 0)}${end}` : end;
};
const CARD_PIECES = Array.from({ length: 9 }, (_, i) => {
  const c = i % 3, r = (i - c) / 3, x = c * PW, y = r * PH;
  return `M${x} ${y}` + edge(x, y, 1, 0, PW, r ? ACROSS[r - 1][c] : 0) + edge(x + PW, y, 0, 1, PH, c < 2 ? DOWN[c][r] : 0)
    + edge(x + PW, y + PH, -1, 0, PW, r < 2 ? -ACROSS[r][c] : 0) + edge(x, y + PH, 0, -1, PH, c ? -DOWN[c - 1][r] : 0) + "Z";
});
/** Where each piece lies on the table, away from its place in the card, and its turn in degrees. */
const TABLE: [number, number, number][] = [[-158, 22, -18], [-12, -26, 9], [148, -8, 21], [-142, 38, 14], [10, 12, -11], [166, 6, -16], [-170, 24, 8], [-34, 48, -7], [140, 34, 13]];

function PaperCard({ copy }: { copy: Copy }) {
  const [home, setHome] = useState<number[]>([4]);
  const whole = home.length === 9;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  const place = (i: number) => {
    if (home.includes(i)) return;
    tone(360 + home.length * 45, 370 + home.length * 45, 0.18, 0.1);
    const next = [...home, i];
    setHome(next);
    if (next.length === 9) say(14, "giraffe", true);
  };
  const all = () => {
    timers.current.forEach(clearTimeout);
    if (whole) return setHome([]);
    const rest = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !home.includes(i));
    say(14, "giraffe", true);
    timers.current = rest.map((i, n) => setTimeout(() => { tone(360 + n * 45, 370 + n * 45, 0.1, 0.08); setHome((old) => (old.includes(i) ? old : [...old, i])); }, isCalm() ? 0 : n * 130));
  };
  // Pieces that are in place are drawn first, so loose ones lie on top.
  const order = [0, 1, 2, 3, 4, 5, 6, 7, 8].sort((a, b) => Number(home.includes(b)) - Number(home.includes(a)));
  return (
    <div className={s.table}>
      <svg viewBox="-190 -50 680 490" className={whole ? s.wholeCard : ""} role="group" aria-label={copy.paperTitle}>
        <rect x="-4" y="-4" width="308" height="398" rx="22" className={s.place} />
        <clipPath id="card-shape"><rect width="300" height="390" rx="18" /></clipPath>
        {order.map((i) => {
          const [dx, dy, turn] = TABLE[i], set = home.includes(i);
          return (
            <g key={i} className={`${s.cardPiece} ${set ? s.set : ""}`} style={{ transform: set ? "none" : `translate(${dx}px,${dy}px) rotate(${turn}deg)`, transformOrigin: `${(i % 3) * PW + PW / 2}px ${Math.floor(i / 3) * PH + PH / 2}px` }} onClick={() => place(i)}>
              <clipPath id={`card-${i}`}><path d={CARD_PIECES[i]} /></clipPath>
              <g clipPath={`url(#card-${i})`}><g clipPath="url(#card-shape)">
                <rect width="300" height="390" fill="#fff" />
                <image href={card("giraffe")} x="10" y="10" width="280" height="280" />
                <text x="150" y="340" textAnchor="middle" fontSize="50" className={s.stampText} fill="#2b1608">giraffe</text>
                {/* The name in Vietnamese, Japanese and Korean, as on the printed card. */}
                <g className={s.cardNames} textAnchor="middle" fontSize="18.5" fill="#0f6da0"><text x="78" y="373" lang="vi">hươu cao cổ</text><text x="177" y="373" lang="ja">キリン</text><text x="243" y="373" lang="ko">기린</text></g>
              </g></g>
              <path d={CARD_PIECES[i]} className={s.cardCut} />
            </g>
          );
        })}
      </svg>
      <button type="button" className={s.quiet} onClick={all}>{whole ? copy.paperMix : copy.paperJoin}</button>
    </div>
  );
}

/* ---- The passport to stamp ---- */
function Passport({ copy }: { copy: Copy }) {
  const [pressed, setPressed] = useState<string[]>(["Hanoi", "Nairobi", "Paris"]);
  const [active, setActive] = useState<{ city: string; n: number } | null>(null);
  const [heard, setHeard] = useState<string>("");
  const press = useCallback((index: number) => {
    const c = CITIES[index];
    say(c.voice, c.word);
    setActive((old) => ({ city: c.city, n: (old?.n ?? 0) + 1 }));
    setHeard(c.city);
    setTimeout(() => { thud(); setPressed((old) => (old.includes(c.city) ? old : [...old, c.city])); }, isCalm() ? 0 : 480);
  }, []);
  const chosen = CITIES.findIndex((c) => c.city === heard);
  return (
    <div className={s.cover}>
      <div className={s.paper}>
        {CITIES.map((c, i) => {
          const done = pressed.includes(c.city), now = active?.city === c.city;
          return (
            <button key={c.city} type="button" className={s.spot} onClick={() => press(i)} aria-pressed={done} aria-label={`${copy.cities[i]}, ${c.word}`}>
              <svg viewBox="-110 -110 220 220" aria-hidden="true">
                <circle r="92" className={s.empty} />
                {!done && <text className={s.waiting} y="9" fontSize={Math.min(32, (/[\u3000-\u9fff\uac00-\ud7af]/.test(copy.cities[i]) ? 196 : 350) / copy.cities[i].length)}>{copy.cities[i]}</text>}
                <g key={now && done ? active.n : 0} className={done ? s.inked : s.dry}><g transform={`rotate(${c.turn})`}><StampArt stamp={c} /></g></g>
                {now && <g key={`p${active.n}`}><Stamper ink={INKS[c.ink]} /></g>}
              </svg>
            </button>
          );
        })}
      </div>
      <p className={s.heard} role="status">
        {chosen < 0 ? copy.stampHint : <><b>{CITIES[chosen].word}</b> {CITIES[chosen].fact}</>}
      </p>
    </div>
  );
}

/* ---- Scenery ---- */
function Sky() {
  return (
    <div className={s.sky} aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <svg key={i} className={s.cloud} viewBox="0 0 200 80"><path d="M30 70a24 24 0 0 1 4-47a38 38 0 0 1 70-9a28 28 0 0 1 44 12a22 22 0 0 1 22 44Z" fill="#fff" /></svg>
      ))}
      <svg className={s.plane} viewBox="-60 -40 130 60">
        <path d="M-46-22Q-50-32-42-32L-32-24H26Q46-22 46-14Q46-6 26-5H-30Q-44-7-46-22Z" fill="#fff" stroke="#b9ccd6" strokeWidth="2" />
        <path d="M-8-13L10-13L-6 6H-18Z" fill="#ff6a13" /><circle cx="26" cy="-15" r="3.5" fill="#1c9ad6" />
      </svg>
    </div>
  );
}
const WAVE = "M0 30" + Array.from({ length: 12 }, () => "q50-26 100 0t100 0").join("") + "V120H0Z";
function Sea() {
  return (
    <div className={s.sea} aria-hidden="true">
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none"><path d={WAVE} fill="#6fd0ee" /></svg>
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none"><path d={WAVE} fill="#1c9ad6" /></svg>
    </div>
  );
}

export default function Landing() {
  const [lang, setLang] = useState<Lang>("en");
  useEffect(() => {
    let wanted = new URLSearchParams(location.search).get("lang");
    try { wanted ??= localStorage.getItem("tingle-lang"); } catch { /* Storage may be off. */ }
    wanted ??= navigator.language.slice(0, 2);
    // The page is built once in English; the visitor's language is known only in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted === "vi" || wanted === "ko" || wanted === "ja") setLang(wanted);
  }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  const choose = (value: Lang) => { setLang(value); try { localStorage.setItem("tingle-lang", value); } catch { /* Storage may be off. */ } };
  const copy = COPY[lang], to = (path: string) => (lang === "en" ? path : `${path}?lang=${lang}`), play = to("/map");
  const strip = useRef<HTMLUListElement>(null) as RefObject<HTMLUListElement>;
  const slide = (by: number) => strip.current?.scrollBy({ left: by * strip.current.clientWidth * 0.8, behavior: isCalm() ? "auto" : "smooth" });

  return (
    <main className={s.page}>
      <StampDefs />
      <header className={s.header}>
        <a href="/" aria-label="Tingle"><img src="/tingle-wordmark-official.png" alt="Tingle" width={90} height={30} /></a>
        <select value={lang} onChange={(e) => choose(e.target.value as Lang)} aria-label="Language">
          <option value="en">English</option><option value="vi">Tiếng Việt</option><option value="ko">한국어</option><option value="ja">日本語</option>
        </select>
        <a className={s.playSmall} href={play}>{copy.playShort}</a>
      </header>

      <section className={s.hero}>
        <Sky />
        <div className={s.heroIn}>
          <div className={s.pitch}>
            <h1>{copy.title}</h1>
            <p>{copy.lead}</p>
            <a className={s.go} href={play}>{copy.play}</a>
          </div>
          <Puzzle copy={copy} />
        </div>
        <Sea />
      </section>

      <section className={s.passport}>
        <div className={s.passportIn}>
          <div>
            <h2>{copy.stampTitle}</h2>
            <p>{copy.stampText}</p>
          </div>
          <Passport copy={copy} />
        </div>
      </section>

      <section className={s.games}>
        <div className={s.gamesTop}>
          <div><h2>{copy.gamesTitle}</h2><p>{copy.gamesText}</p></div>
          <div className={s.arrows}>
            <button type="button" onClick={() => slide(-1)} aria-label={copy.prev}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7l7 7" /></svg></button>
            <button type="button" onClick={() => slide(1)} aria-label={copy.next}><svg viewBox="0 0 24 24"><path d="M9 5l7 7l-7 7" /></svg></button>
          </div>
        </div>
        <ul className={s.strip} ref={strip} tabIndex={0} aria-label={copy.gamesTitle}>
          {SCREENS.map((id, i) => (
            <li key={id}>
              <img src={`/home/${id}.webp`} alt="" width={480} height={777} loading="lazy" />
              <h3>{copy.games[i][0]}</h3><p>{copy.games[i][1]}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className={s.printed}>
        <div className={s.printedIn}>
          <PaperCard copy={copy} />
          <div><h2>{copy.paperTitle}</h2><p>{copy.paperText}</p><p><b>{copy.paperSoon}</b></p><a className={s.more} href={to("/puzzle")}>{copy.paperMore}</a></div>
        </div>
      </section>

      <section className={s.plans} id="plans">
        <h2>{copy.plansTitle}</h2>
        <div className={s.tickets}>
          {[copy.free, copy.plus].map((plan, i) => (
            <article key={plan.name} className={`${s.ticket} ${i ? s.ticketPlus : ""}`}>
              <div className={s.stub}><h3>{plan.name}</h3><p>{plan.line}</p></div>
              <ul>{plan.items.map((item) => <li key={item}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5l10-12" /></svg>{item}</li>)}</ul>
              {i === 0 ? <a className={s.go} href={play}>{copy.play}</a> : <p className={s.note}>{copy.plusNote}</p>}
            </article>
          ))}
        </div>
      </section>

      <section className={s.parents}>
        <h2>{copy.parentsTitle}</h2>
        <dl>{copy.parents.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
      </section>

      <section className={s.end}>
        <Sea />
        <div className={s.endIn}>
          <img src={FRIEND} alt="" width={560} height={570} loading="lazy" />
          <div><h2>{copy.endTitle}</h2><p>{copy.endText}</p><a className={s.go} href={play}>{copy.play}</a></div>
        </div>
        <footer className={s.footer}>
          <a href={play}>Tingle Map</a><a href={to("/cards")}>{copy.cards}</a><a href={to("/puzzle")}>{copy.paperLink}</a><span>© 2026 Tingle</span>
        </footer>
      </section>
    </main>
  );
}
