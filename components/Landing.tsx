"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { CITIES, COPY, CREATURES, HOME, SCREENS, WORDS, type Copy, type Creature, type Lang } from "./landingData";
import { HUB, TOPIC_LINKS as TOPICS } from "./topicLinks";
import { CLASS_CARD, CLASS_LINK, CLASS_PAGE } from "./classText";
import { CONTACT, PRIVACY, PRIVACY_TEXT } from "./privacyText";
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

/** "on", "off", or "soft" when the device asks for less motion and nobody has chosen on this page. MOTION in app/motion.ts sets it. */
type Motion = "on" | "soft" | "off";
const motionNow = () => (document.documentElement.dataset.motion as Motion | undefined) ?? "on";
const isCalm = () => motionNow() !== "on";

/** True while the element is on screen. Moving parts rest when nobody can see them. */
function useSeen<T extends Element>(share = 0.3) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const watch = new IntersectionObserver(([entry]) => setSeen(entry.isIntersecting), { threshold: share });
    watch.observe(ref.current);
    return () => watch.disconnect();
  }, [share]);
  return [ref, seen] as const;
}

/* ---- The wooden friend, who blinks and waves ---- */
/** Where the arms are in the picture, so that they can move on their own. */
const ARMS = ["M0 210H103L108 268L118 281L113 327L100 328L0 312Z", "M560 262H468L456 312L445 345L441 363L560 366Z"];
function Friend({ className = "" }: { className?: string }) {
  return (
    <svg className={`${s.friend} ${className}`} viewBox="0 0 560 570" aria-hidden="true">
      <g className={s.armLeft}><path d="M128 304L96 288" /><image href={FRIEND} width="560" height="570" clipPath="url(#friend-left)" /></g>
      <g className={s.armRight}><path d="M432 340L474 322" /><image href={FRIEND} width="560" height="570" clipPath="url(#friend-right)" /></g>
      <image href={FRIEND} width="560" height="570" clipPath="url(#friend-body)" />
      <g className={s.blink}><ellipse cx="224" cy="246" rx="25" ry="37" transform="rotate(8 224 246)" fill="#ecc195" /><path d="M202 254Q224 268 246 258" /></g>
      <g className={s.blink}><ellipse cx="358" cy="264" rx="25" ry="37" transform="rotate(8 358 264)" fill="#f2cc9f" /><path d="M336 272Q358 286 380 276" /></g>
    </svg>
  );
}

/** The hand that shows how to play. */
function Hand({ x, y, down }: { x: number; y: number; down: boolean }) {
  return (
    <svg className={s.hand} style={{ transform: `translate(${x}px,${y}px)` }} viewBox="0 0 60 72" aria-hidden="true">
      <g className={down ? s.press : s.lift}>
        <g fill="#2b1608" stroke="#2b1608" strokeWidth="7" strokeLinejoin="round" strokeLinecap="round"><rect x="19" y="5" width="13" height="40" rx="6.5" /><rect x="13" y="28" width="38" height="36" rx="14" /><path d="M16 50L7 38" strokeWidth="17" /></g>
        <g fill="#fff"><rect x="19" y="5" width="13" height="40" rx="6.5" /><rect x="13" y="28" width="38" height="36" rx="14" /><path d="M16 50L7 38" stroke="#fff" strokeWidth="10" strokeLinecap="round" /></g>
        <path d="M36 31V40M44 33V41" stroke="#2b1608" strokeWidth="3" strokeLinecap="round" />
      </g>
    </svg>
  );
}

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
        <clipPath id="friend-left"><path d={ARMS[0]} /></clipPath>
        <clipPath id="friend-right"><path d={ARMS[1]} /></clipPath>
        <clipPath id="friend-body"><path clipRule="evenodd" d={`M0 0H560V570H0Z${ARMS.join("")}`} /></clipPath>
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

function Puzzle({ copy, lang }: { copy: Copy; lang: Lang }) {
  const [round, setRound] = useState(0);
  const [used, setUsed] = useState<number[]>([]);
  const [wrong, setWrong] = useState<{ at: number; n: number } | null>(null);
  const [inked, setInked] = useState(false);
  // The puzzle shows how it is played, without sound, until somebody touches it.
  const [demo, setDemo] = useState(false);
  const [hand, setHand] = useState<{ x: number; y: number; down: boolean } | null>(null);
  const [board, seen] = useSeen<HTMLDivElement>(0.45);
  const tray = useRef<HTMLDivElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const item = WORDS[round];
  const solved = used.length === item.word.length;
  const placed = Math.round((9 * used.length) / item.word.length);

  useEffect(() => {
    if (!solved) return;
    const timer = setTimeout(() => { setInked(true); if (!demo) thud(); }, isCalm() ? 0 : 1150);
    if (!demo) nextButton.current?.focus({ preventScroll: true });
    return () => clearTimeout(timer);
    // Taking over from the demonstration must not press the stamp again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [solved]);

  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (!isCalm()) setDemo(true); }, []);
  useEffect(() => {
    if (!demo || !seen) return;
    const timers: ReturnType<typeof setTimeout>[] = [];
    if (solved) {
      timers.push(setTimeout(() => setHand(null), 500), setTimeout(() => { setUsed([]); setInked(false); setRound((round + 1) % WORDS.length); }, 5200));
    } else {
      const wanted = [...item.tray].findIndex((letter, i) => !used.includes(i) && letter === item.word[used.length]);
      const wait = used.length ? 260 : 1300;
      timers.push(
        setTimeout(() => {
          const block = tray.current?.children[wanted]?.getBoundingClientRect(), frame = board.current?.getBoundingClientRect();
          if (block && frame) setHand({ x: block.left - frame.left + block.width * 0.5 - 22, y: block.top - frame.top + block.height * 0.62, down: false });
        }, wait),
        setTimeout(() => setHand((old) => old && { ...old, down: true }), wait + 620),
        setTimeout(() => { setUsed([...used, wanted]); setHand((old) => old && { ...old, down: false }); }, wait + 760),
      );
    }
    return () => timers.forEach(clearTimeout);
  }, [demo, seen, solved, used, round, item, board]);
  const takeOver = () => { if (demo) { setDemo(false); setHand(null); } };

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
      <Friendly name="hello" lang={lang}><Friend className={solved ? s.cheer : used.length ? (used.length % 2 ? s.nodA : s.nodB) : ""} /></Friendly>
      <div className={s.board} ref={board} onPointerDownCapture={takeOver} onKeyDownCapture={takeOver}>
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
          <p className={s.says} role="status" aria-live={demo ? "off" : "polite"}>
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
            <div className={s.tray} ref={tray} key={`tray-${round}`} style={{ "--n": item.tray.length } as CSSProperties}>
              {[...item.tray].map((letter, i) => (
                <button key={`${i}-${wrong?.at === i ? wrong.n : 0}`} type="button" autoFocus={false} aria-label={copy.letter.replace("{x}", letter)} disabled={used.includes(i)}
                  className={`${s.block} ${used.includes(i) ? s.used : ""} ${wrong?.at === i ? s.no : ""}`} style={{ "--c": BLOCK_COLORS[letter.charCodeAt(0) % 7] } as CSSProperties} onClick={() => tap(i)}>{letter}</button>
              ))}
            </div>
          )}
        </div>
        {hand && <Hand {...hand} />}
      </div>
    </div>
  );
}

/* ---- A printed word card, cut like a jigsaw ---- */
// The card is 90 by 120 mm: a frame with the words on it, and sixteen pieces inside, four across and four down. Here 3 units are 1 mm.
// The cut is the one of public/puzzle/index.html: every inner edge has one round knob and is a little different from the others.
const COLS = 4, ROWS = 4, COUNT = COLS * ROWS, WX = 18, WY = 18, PW = 58.5, PH = 61.5, colOf = (i: number) => i % COLS, rowOf = (i: number) => Math.floor(i / COLS);
type Point = [number, number];
const middle = (i: number): Point => [WX + (colOf(i) + 0.5) * PW, WY + (rowOf(i) + 0.5) * PH];
const CARD_PIECES = (() => {
  let seed = 20261229;
  const random = () => (seed = (seed * 48271) % 2147483647) / 2147483647, t = 0.095, m = (PW + PH) / 2, x = (c: number) => WX + c * PW, y = (r: number) => WY + r * PH;
  const knob = (length: number): Point[] => {
    const [a, b, c, d, e] = Array.from({ length: 5 }, () => (random() - 0.5) * 0.07), way = random() < 0.5 ? 1 : -1;
    return ([[0, 0], [0.2, a], [0.5 + b + d, c - t], [0.5 - t + b, t + c], [0.5 - 2 * t + b - d, 3 * t + c], [0.5 + 2 * t + b - d, 3 * t + c], [0.5 + t + b, t + c], [0.5 + b + d, c - t], [0.8, e], [1, 0]] as Point[])
      .map(([u, v], i) => [i ? (i > 8 ? length : length / 2 + (u - 0.5) * m) : 0, v * m * way]);
  };
  const flat: Record<string, Point[]> = {}, upright: Record<string, Point[]> = {};
  for (let r = 1; r < ROWS; r++) for (let c = 0; c < COLS; c++) flat[`${r}-${c}`] = knob(PW).map(([u, v]) => [x(c) + u, y(r) + v]);
  for (let c = 1; c < COLS; c++) for (let r = 0; r < ROWS; r++) upright[`${c}-${r}`] = knob(PH).map(([u, v]) => [x(c) + v, y(r) + u]);
  const say = (points: Point[]) => points.map(([a, b]) => `${a.toFixed(1)} ${b.toFixed(1)}`).join(" "), back = (points?: Point[]) => points && [...points].reverse();
  return Array.from({ length: COUNT }, (_, i) => {
    const c = colOf(i), r = rowOf(i), corners: Point[] = [[x(c), y(r)], [x(c + 1), y(r)], [x(c + 1), y(r + 1)], [x(c), y(r + 1)]];
    const sides = [flat[`${r}-${c}`], upright[`${c + 1}-${r}`], back(flat[`${r + 1}-${c}`]), back(upright[`${c}-${r}`])];
    return `M${say([corners[0]])}` + sides.map((side, n) => (side ? [1, 4, 7].map((k) => `C${say(side.slice(k, k + 3))}`).join("") : `L${say([corners[(n + 1) % 4]])}`)).join("") + "Z";
  });
})();
/** Where each piece lies on the table, as the place of its middle, and its turn in degrees: two columns on each side of the card. */
const SPREAD = (to: number, askew = (_: number) => 0): [number, number, number] => [[-140, -52, 322, 410][colOf(to)] + askew(4), 42 + rowOf(to) * 94 + askew(4), askew(14)];
const TABLE = Array.from({ length: COUNT }, (_, i) => { const [x, y] = SPREAD((i * 7 + 5) % COUNT); return [x, y, ((i * 37) % 27) - 13] as [number, number, number]; });

/** A new mix every time: each piece goes to the place of another one, a little askew. */
const mixed = (): typeof TABLE => {
  const at = TABLE.map((_, i) => i);
  for (let i = COUNT - 1; i; i--) { const j = Math.floor(Math.random() * (i + 1)); [at[i], at[j]] = [at[j], at[i]]; }
  return at.map((to) => SPREAD(to, (n) => Math.round((Math.random() - 0.5) * 2 * n)));
};

/** The way to the room where a class or a family plays the same words. In the top bar, and under it on a phone. */
const Together = ({ lang }: { lang: Lang }) => (
  <a className={s.together} href={CLASS_PAGE[lang]}><span>{["red", "blue"].map((color) => <img key={color} src={`/home/friend-${color}.webp?v=2`} alt="" width={280} height={285} />)}</span>{CLASS_CARD[lang]}</a>
);

/** What is printed on the card: the picture runs over the frame, the word and its names in Vietnamese, Japanese and Korean stand below it. */
const PaperArt = () => (
  <>
    <rect width="270" height="360" fill="#ffd95c" />
    <image href={card("giraffe")} x="-6" y="0" width="282" height="282" />
    <text x="135" y="326" textAnchor="middle" fontSize="44" className={s.stampText} fill="#2b1608">giraffe</text>
    <g className={s.cardNames} textAnchor="middle" fontSize="15.6" fill="#0f4f73"><text x="66" y="349" lang="vi">hươu cao cổ</text><text x="157" y="349" lang="ja">キリン</text><text x="219" y="349" lang="ko">기린</text></g>
  </>
);

function PaperCard({ copy }: { copy: Copy }) {
  const [home, setHome] = useState<number[]>([5]);
  const [table, seen] = useSeen<HTMLDivElement>(0.6);
  const [spots, setSpots] = useState(TABLE);
  const shown = useRef(false);
  const whole = home.length === COUNT;
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // The first time it is on screen, the card comes together by itself, without sound.
  useEffect(() => {
    if (!seen || shown.current || isCalm()) return;
    shown.current = true;
    timers.current = TABLE.map((_, i) => (i * 5 + 10) % COUNT).filter((i) => i !== 5).map((i, n) => setTimeout(() => setHome((old) => (old.includes(i) ? old : [...old, i])), 700 + n * 220));
  }, [seen]);
  const place = (i: number) => {
    shown.current = true;
    if (home.includes(i)) return;
    tone(360 + home.length * 28, 370 + home.length * 28, 0.18, 0.1);
    const next = [...home, i];
    setHome(next);
    if (next.length === COUNT) say(14, "giraffe", true);
  };
  const all = () => {
    timers.current.forEach(clearTimeout);
    shown.current = true;
    if (whole) { setSpots(mixed()); return setHome([]); }
    const rest = TABLE.map((_, i) => i).filter((i) => !home.includes(i));
    say(14, "giraffe", true);
    timers.current = rest.map((i, n) => setTimeout(() => { tone(360 + n * 28, 370 + n * 28, 0.1, 0.08); setHome((old) => (old.includes(i) ? old : [...old, i])); }, isCalm() ? 0 : n * 90));
  };
  // Pieces that are in place are drawn first, so loose ones lie on top.
  const order = TABLE.map((_, i) => i).sort((a, b) => Number(home.includes(b)) - Number(home.includes(a)));
  return (
    <div className={s.table} ref={table}>
      <svg viewBox="-192 -22 654 416" className={whole ? s.wholeCard : ""} role="group" aria-label={copy.paperTitle}>
        <clipPath id="card-shape"><rect width="270" height="360" rx="15" /></clipPath>
        <clipPath id="card-window"><rect x={WX} y={WY} width="234" height="246" rx="9" /></clipPath>
        <rect y="7" width="270" height="360" rx="15" fill="#126a96" opacity=".28" />
        <g clipPath="url(#card-shape)"><PaperArt /></g>
        <rect x={WX} y={WY} width="234" height="246" rx="9" fill="#fff3e4" />
        <g fill="none" stroke="#dcb98f" strokeWidth="1.2" strokeDasharray="4 3.5">{CARD_PIECES.map((d) => <path key={d} d={d} clipPath="url(#card-window)" />)}</g>
        {order.map((i) => {
          const [x, y, turn] = spots[i], set = home.includes(i), [cx, cy] = middle(i);
          return (
            <g key={i} className={`${s.cardPiece} ${set ? s.set : ""}`} style={{ transform: set ? "none" : `translate(${x - cx}px,${y - cy}px) rotate(${turn}deg)`, transformOrigin: `${cx}px ${cy}px` }} onClick={() => place(i)}>
              <clipPath id={`card-${i}`}><path d={CARD_PIECES[i]} /></clipPath>
              <g clipPath={`url(#card-${i})`}><g clipPath="url(#card-window)"><PaperArt /></g></g>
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
/** Cities the little plane visits by itself; the others wait for a tap. */
const TOUR = [0, 2, 4, 6, 7, 10, 8];
function Plane({ className, style }: { className: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="-60 -40 130 60" aria-hidden="true">
      <path d="M-46-22Q-50-32-42-32L-32-24H26Q46-22 46-14Q46-6 26-5H-30Q-44-7-46-22Z" fill="#fff" stroke="#b9ccd6" strokeWidth="2" />
      <path d="M-8-13L10-13L-6 6H-18Z" fill="#ffd23e" /><circle cx="26" cy="-15" r="3.5" fill="#1c9ad6" />
    </svg>
  );
}
function Passport({ copy }: { copy: Copy }) {
  const [pressed, setPressed] = useState<string[]>(["Hanoi", "Nairobi", "Paris"]);
  const [active, setActive] = useState<{ city: string; n: number } | null>(null);
  const [heard, setHeard] = useState<string>("");
  const [paper, seen] = useSeen<HTMLDivElement>(0.35);
  const [plane, setPlane] = useState<{ x: number; y: number; left: boolean } | null>(null);
  const [stop, setStop] = useState(-1);
  // The page starts with three stamps, so it is complete without scripts. With them, a plane brings the first ones.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { if (!isCalm()) { setPressed([]); setStop(0); } }, []);
  useEffect(() => {
    if (stop < 0 || !seen) return;
    const spot = paper.current?.children[TOUR[stop]] as HTMLElement | undefined;
    if (!spot) { const gone = setTimeout(() => { setPlane(null); setStop(-1); }, 1200); return () => clearTimeout(gone); }
    const x = spot.offsetLeft + spot.offsetWidth / 2, y = spot.offsetTop + spot.offsetHeight / 2;
    const last = stop === TOUR.length - 1, city = CITIES[TOUR[stop]].city;
    const timers = [
      setTimeout(() => setPlane((old) => ({ x, y, left: !!old && x < old.x - 4 })), stop ? 0 : 200),
      setTimeout(() => setActive((old) => ({ city, n: (old?.n ?? 0) + 1 })), 1150),
      setTimeout(() => setPressed((old) => (old.includes(city) ? old : [...old, city])), 1630),
      setTimeout(() => { if (last) setPlane((old) => old && { x: (paper.current?.offsetWidth ?? 0) + 260, y: -140, left: false }); setStop(stop + 1); }, 2100),
    ];
    return () => timers.forEach(clearTimeout);
  }, [stop, seen, paper]);
  const press = useCallback((index: number) => {
    setStop(-1);
    setPlane(null);
    const c = CITIES[index];
    say(c.voice, c.word);
    setActive((old) => ({ city: c.city, n: (old?.n ?? 0) + 1 }));
    setHeard(c.city);
    setTimeout(() => { thud(); setPressed((old) => (old.includes(c.city) ? old : [...old, c.city])); }, isCalm() ? 0 : 480);
  }, []);
  const chosen = CITIES.findIndex((c) => c.city === heard);
  return (
    <div className={s.cover}>
      <div className={s.paper} ref={paper}>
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
        {plane && <div className={s.courier} style={{ transform: `translate(${plane.x}px,${plane.y}px)` }}><Plane className="" style={{ transform: plane.left ? "scaleX(-1)" : "none" }} /></div>}
      </div>
      <p className={s.heard} role="status">
        {chosen < 0 ? copy.stampHint : <><b>{CITIES[chosen].word}</b> {CITIES[chosen].fact}</>}
      </p>
    </div>
  );
}

/* ---- Scenery ---- */
/** A part of the page whose moving things rest while it is off screen. */
function Scene({ className, children }: { className: string; children: ReactNode }) {
  const [ref, seen] = useSeen<HTMLElement>(0);
  return <section ref={ref} className={`${className} ${seen ? "" : s.resting}`}>{children}</section>;
}

/** Tap it to hear its name in English and see what it means. */
function Friendly({ name, lang, className = "", children }: { name: Creature; lang: Lang; className?: string; children: ReactNode }) {
  const [said, setSaid] = useState(0);
  useEffect(() => {
    if (!said) return;
    const timer = setTimeout(() => setSaid(0), 2600);
    return () => clearTimeout(timer);
  }, [said]);
  return (
    <button type="button" className={`${s.creature} ${s[name]} ${className} ${said ? s.greeting : ""}`} aria-label={name} onClick={() => { setSaid(said + 1); say(CREATURES[name].voice, name); }}>
      <span className={s.mover}>
        {children}
        {said > 0 && <span key={said} className={s.word}><b lang="en">{name}</b>{lang !== "en" && <small>{CREATURES[name][lang]}</small>}</span>}
      </span>
    </button>
  );
}

function Sky({ lang }: { lang: Lang }) {
  return (
    <div className={s.sky}>
      <Friendly name="sun" lang={lang}>
        <svg viewBox="-60 -60 120 120" aria-hidden="true">
          <g className={s.rays}>{Array.from({ length: 10 }, (_, i) => <path key={i} d="M-6-43L0-57L6-43Z" transform={`rotate(${i * 36})`} fill="#ffd23e" stroke="#ffd23e" strokeWidth="5" strokeLinejoin="round" />)}</g>
          <circle r="36" fill="#ffd23e" /><circle cx="-12" cy="-5" r="4" fill="#2b1608" /><circle cx="12" cy="-5" r="4" fill="#2b1608" />
          <path d="M-9 8Q0 18 9 8" fill="none" stroke="#2b1608" strokeWidth="4" strokeLinecap="round" /><circle cx="-21" cy="6" r="5" fill="#ffb03b" /><circle cx="21" cy="6" r="5" fill="#ffb03b" />
        </svg>
      </Friendly>
      {[0, 1, 2].map((i) => (
        <Friendly key={i} name="cloud" lang={lang} className={[s.cloudA, s.cloudB, s.cloudC][i]}>
          <svg viewBox="0 0 200 80" aria-hidden="true">
            <g className={s.rain}>{[46, 74, 102, 130, 156].map((x, n) => <path key={x} d={`M${x} 78q-6 10 0 14q6-4 0-14`} style={{ animationDelay: `${n * 0.13}s` }} />)}</g>
            <path d="M30 70a24 24 0 0 1 4-47a38 38 0 0 1 70-9a28 28 0 0 1 44 12a22 22 0 0 1 22 44Z" fill="#fff" />
            <circle cx="80" cy="42" r="4" fill="#2b1608" /><circle cx="110" cy="42" r="4" fill="#2b1608" /><path d="M87 50Q95 58 103 50" fill="none" stroke="#2b1608" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="70" cy="51" r="5.5" fill="#ffc4cd" /><circle cx="120" cy="51" r="5.5" fill="#ffc4cd" />
          </svg>
        </Friendly>
      ))}
      <Friendly name="plane" lang={lang}>
        <span className={s.puffs} aria-hidden="true"><i /><i /><i /></span>
        <Plane className={s.looper} />
      </Friendly>
      <Friendly name="seagull" lang={lang}>
        <svg viewBox="0 0 120 90" aria-hidden="true">
          <g className={s.wingBack}><path d="M60 46Q66 14 98 6Q92 34 74 50Z" fill="#c7d8e2" stroke="#8aa5b5" strokeWidth="2.5" strokeLinejoin="round" /></g>
          <path d="M8 44L30 42Q48 30 72 34Q78 22 92 24Q104 26 104 38Q104 60 72 64Q40 68 26 54L8 56L16 50Z" fill="#fff" stroke="#8aa5b5" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M103 33L118 39L103 44Z" fill="#ffc21a" stroke="#c98a00" strokeWidth="1.5" strokeLinejoin="round" /><circle cx="93" cy="34" r="3.6" fill="#2b1608" /><circle cx="88" cy="43" r="4" fill="#ffb9c4" />
          <g className={s.wing}><path d="M46 46Q40 12 8 2Q14 34 36 52Q56 58 66 48Z" fill="#dfeaf0" stroke="#8aa5b5" strokeWidth="2.5" strokeLinejoin="round" /></g>
        </svg>
      </Friendly>
    </div>
  );
}
const WAVE = "M0 30" + Array.from({ length: 12 }, () => "q50-26 100 0t100 0").join("") + "V120H0Z";
/** Two rows of waves. With `lang`, animals live between them. */
function Sea({ lang }: { lang?: Lang }) {
  return (
    <div className={`${s.sea} ${lang ? s.alive : ""}`}>
      <svg className={s.waveBack} viewBox="0 0 2400 120" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} fill="#6fd0ee" /></svg>
      {lang && (
        <>
          <Friendly name="whale" lang={lang}>
            <svg viewBox="-16 -44 224 170" aria-hidden="true">
              <g className={s.spout} fill="none" stroke="#fff" strokeWidth="7" strokeLinecap="round"><path d="M122 6V-14Q120-32 100-30" /><path d="M122 6V-14Q124-32 146-30" /><path d="M90-14V-12M156-14V-12" /></g>
              <path d="M34 66C18 54 12 40 14 26C2 26-8 18-10 4C6 2 18 8 23 18C28 8 40 4 54 8C50 22 40 28 31 28C32 40 42 46 58 46Z" fill="#17608c" />
              <path d="M22 72C22 34 70 16 116 16C166 16 194 46 194 82C194 112 152 122 108 122C60 122 22 110 22 72Z" fill="#17608c" />
              <path d="M193 76C196 110 152 122 108 122C76 122 48 116 32 100C80 110 140 104 193 76Z" fill="#e3f4fc" />
              <path d="M60 116C72 108 84 108 92 111M106 121C114 109 126 106 134 108" fill="none" stroke="#a9cfe2" strokeWidth="4" strokeLinecap="round" />
              <circle cx="152" cy="62" r="6.500" fill="#2b1608" /><circle cx="154" cy="60" r="2" fill="#fff" /><circle cx="140" cy="76" r="7" fill="#ff9fb0" opacity=".85" /><path d="M160 76Q170 82 180 73" fill="none" stroke="#2b1608" strokeWidth="4" strokeLinecap="round" />
            </svg>
          </Friendly>
          <Friendly name="dolphin" lang={lang}>
            <svg viewBox="-4 -4 146 88" aria-hidden="true">
              <path d="M58 22C58 8 50 0 38-2C42 10 40 20 36 30Z" fill="#5d8fb3" />
              <path d="M10 56C32 20 76 6 106 28C114 31 128 34 136 40C130 47 116 49 106 48C84 64 46 56 24 64C22 72 14 80 2 82C6 74 6 68 2 60C4 56 6 55 10 56Z" fill="#5d8fb3" />
              <path d="M34 60C62 56 88 58 106 48C116 49 128 47 136 41C126 44 112 42 102 40C80 50 56 48 34 60Z" fill="#e3f4fc" />
              <path d="M74 50C74 60 68 68 58 72C58 64 58 58 62 50Z" fill="#4a7a9d" /><circle cx="101" cy="33" r="4" fill="#2b1608" /><circle cx="94" cy="40" r="4" fill="#ff9fb0" opacity=".85" />
            </svg>
          </Friendly>
        </>
      )}
      <svg className={s.waveFront} viewBox="0 0 2400 120" preserveAspectRatio="none" aria-hidden="true"><path d={WAVE} fill="#1c9ad6" /></svg>
      {lang && (
        <Friendly name="turtle" lang={lang}>
          <svg viewBox="0 0 130 84" aria-hidden="true">
            <path className={s.flipper} d="M38 56C30 62 22 72 10 78C16 64 20 54 30 48Z" fill="#8fcf6a" />
            <path d="M98 50C98 34 112 28 121 34C130 41 127 56 114 58C106 60 98 58 94 56Z" fill="#8fcf6a" />
            <path d="M16 56C18 26 38 10 60 10C84 10 102 28 104 56C90 66 34 68 16 56Z" fill="#3f9a56" />
            <path d="M40 58L46 34L60 24L76 34L82 58M46 34L28 28M76 34L94 32M60 24V11" fill="none" stroke="#2c7741" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M12 54Q60 72 108 54" fill="none" stroke="#c9e58e" strokeWidth="7" strokeLinecap="round" />
            <path className={s.flipper} d="M84 60C86 70 80 78 66 83C66 72 66 66 70 60Z" fill="#8fcf6a" />
            <circle cx="115" cy="42" r="3.6" fill="#2b1608" /><path d="M114 51Q119 53 123 49" fill="none" stroke="#2b1608" strokeWidth="3" strokeLinecap="round" /><circle cx="107" cy="49" r="3.500" fill="#ff9fb0" />
          </svg>
        </Friendly>
      )}
    </div>
  );
}

/** One mini game: a short film of the real game over its still picture. The film plays when it is its turn, or under the pointer, where the game also pops up. */
function MiniGame({ id, name, text, href, turn, twin }: { id: string; name: string; text: string; href: string; turn: boolean; twin?: boolean }) {
  const [frame, seen] = useSeen<HTMLSpanElement>(0.6);
  const film = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false), [near, setNear] = useState(false);
  useEffect(() => {
    if (!film.current || isCalm()) return;
    if (seen && (turn || near)) film.current.play().catch(() => {});
    else film.current.pause();
  }, [seen, turn, near]);
  return (
    <li aria-hidden={twin}>
      {/* The link keeps its size, and what is in it pops up. So the pointer never loses it. */}
      <a href={href} tabIndex={twin ? -1 : undefined} onPointerEnter={() => setNear(true)} onPointerLeave={() => setNear(false)} onFocus={() => setNear(true)} onBlur={() => setNear(false)}>
        <span className={s.mini}>
          <span className={s.film} ref={frame}>
            <img src={`/home/${id}.webp`} alt="" width={480} height={776} loading="lazy" />
            <video ref={film} className={rolling ? s.rolling : ""} src={`/home/${id}.mp4`} muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} onPlaying={() => setRolling(true)} />
          </span>
          <b>{name}</b><small>{text}</small>
        </span>
      </a>
    </li>
  );
}

/** All twenty mini games in one row on a shelf. With a mouse the row glides by itself and waits under the pointer. Elsewhere it is a row to swipe. */
function Games({ copy, href }: { copy: Copy; href: string }) {
  const strip = useRef<HTMLUListElement>(null);
  const [glide, setGlide] = useState(false);
  // While the row glides, every fourth film plays, then the next ones: all at once are too much for the eye and for a small computer.
  const [turn, setTurn] = useState(-1);
  useEffect(() => {
    const mouse = matchMedia("(hover: hover) and (min-width: 760px)"), set = () => setGlide(mouse.matches && !isCalm());
    set(); mouse.addEventListener("change", set);
    return () => mouse.removeEventListener("change", set);
  }, []);
  useEffect(() => {
    if (!glide) return setTurn(-1);
    setTurn(0);
    const clock = setInterval(() => setTurn((n) => (n + 1) % 4), 5000);
    return () => clearInterval(clock);
  }, [glide]);
  const slide = (by: number) => strip.current?.scrollBy({ left: by * strip.current.clientWidth * 0.8, behavior: isCalm() ? "auto" : "smooth" });
  // Someone who goes from game to game with the keyboard gets a row that stands still.
  const still = (e: React.FocusEvent) => { const el = e.target; if (!glide || !el.matches(":focus-visible")) return; setGlide(false); requestAnimationFrame(() => el.scrollIntoView({ inline: "center", block: "nearest" })); };
  const row = (twin?: boolean) => SCREENS.map((id, i) => <MiniGame key={`${id}${twin ? "-2" : ""}`} id={id} name={copy.games[i][0]} text={copy.games[i][1]} href={href} turn={turn < 0 || i % 4 === turn} twin={twin} />);
  return (
    <section className={s.games}>
      <div className={s.gamesTop}>
        <div><h2>{copy.gamesTitle}</h2><p>{copy.gamesText}</p></div>
        {!glide && (
          <div className={s.arrows}>
            <button type="button" onClick={() => slide(-1)} aria-label={copy.prev}><svg viewBox="0 0 24 24"><path d="M15 5l-7 7l7 7" /></svg></button>
            <button type="button" onClick={() => slide(1)} aria-label={copy.next}><svg viewBox="0 0 24 24"><path d="M9 5l7 7l-7 7" /></svg></button>
          </div>
        )}
      </div>
      <div className={s.shelf}>
        <ul className={`${s.strip} ${glide ? s.glide : ""}`} ref={strip} aria-label={copy.gamesTitle} onFocus={still}>{row()}{glide && row(true)}</ul>
      </div>
    </section>
  );
}

/** `start` is set on /vi, /ko and /ja, which are built in that language. */
/** A word that someone would like to see. It opens the reader's own email app; the page itself sends and keeps nothing. */
function Wish({ copy }: { copy: Copy }) {
  const [word, setWord] = useState("");
  const mail = `mailto:${CONTACT}?subject=${encodeURIComponent(copy.wishTitle)}&body=${encodeURIComponent(word.trim())}`;
  return (
    <form className={s.wish} onSubmit={(e) => { e.preventDefault(); if (word.trim()) location.href = mail; }}>
      <h3>{copy.wishTitle}</h3>
      <p id="wish">{copy.wishText}</p>
      <div><input value={word} onChange={(e) => setWord(e.target.value)} maxLength={60} required aria-label={copy.wishHint} aria-describedby="wish" placeholder={copy.wishHint} autoComplete="off" /><button type="submit" className={s.go}>{copy.wishSend}</button></div>
      <a href={mail}>{CONTACT}</a>
    </form>
  );
}

export default function Landing({ start = "en" }: { start?: Lang }) {
  const [lang, setLang] = useState<Lang>(start);
  useEffect(() => {
    let wanted = new URLSearchParams(location.search).get("lang");
    if (start === "en") {
      try { wanted ??= localStorage.getItem("tingle-lang"); } catch { /* Storage may be off. */ }
      wanted ??= navigator.language.slice(0, 2);
    }
    // The visitor's own language is known only in the browser.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (wanted === "vi" || wanted === "ko" || wanted === "ja") setLang(wanted);
  }, [start]);
  useEffect(() => {
    document.documentElement.lang = lang;
    if (lang !== start) document.title = `${COPY[lang].title} | Tingle`;
  }, [lang, start]);
  // The page is built with motion on; what this device wants is known only in the browser.
  const [motion, setMotion] = useState<Motion>("on");
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMotion(motionNow()), []);
  const switchMotion = () => {
    const next = motion === "on" ? "off" : "on";
    document.documentElement.dataset.motion = next;
    setMotion(next);
    try { localStorage.setItem("tingle-motion", next); } catch { /* Storage may be off. */ }
  };
  const choose = (value: Lang) => {
    setLang(value);
    if (Object.values(HOME).includes(location.pathname)) history.replaceState(null, "", HOME[value]);
    try { localStorage.setItem("tingle-lang", value); } catch { /* Storage may be off. */ }
  };
  const copy = COPY[lang], to = (path: string) => (lang === "en" ? path : `/${lang}${path}`), play = to("/play"), map = to("/map");

  return (
    <main className={s.page} lang={lang}>
      <StampDefs />
      <header className={s.header}>
        <a href={HOME[lang]} aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
        <nav className={s.menu} aria-label="Tingle">
          <a href={to("/cards")}><img src={card("panda")} alt="" width={400} height={400} />{copy.cards}</a>
          <a href={to("/puzzle")}><img src={card("giraffe")} alt="" width={400} height={400} />{copy.paperLink}</a>
          <Together lang={lang} />
        </nav>
        <select value={lang} onChange={(e) => choose(e.target.value as Lang)} aria-label="Language">
          <option value="en">English</option><option value="vi">Tiếng Việt</option><option value="ko">한국어</option><option value="ja">日本語</option>
        </select>
        <a className={s.playSmall} href={play}>{copy.playShort}</a>
      </header>
      <div className={s.band}><Together lang={lang} /></div>

      <Scene className={s.hero}>
        <Sky lang={lang} />
        <div className={s.heroIn}>
          <div className={s.pitch}>
            <h1>{copy.title}</h1>
            <p className={s.slogan}>{copy.slogan}</p>
            <p className={s.counts}>{copy.counts.split(" · ").map((x, i, all) => <span key={x}>{x}{i < all.length - 1 && " ·"} </span>)}</p>
            <div className={s.starts}>
              <a className={s.go} href={play}>{copy.play}</a>
              <a className={`${s.go} ${s.toCards}`} href={to("/cards")}>{copy.cardsGo}</a>
              {motion !== "on" && <button type="button" className={s.motion} onClick={switchMotion}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500V19.500L20 12Z" /></svg>{copy.motionOn}</button>}
            </div>
            <div className={s.playModes}><a href={play}>Free Play &amp; Growth</a><a href={map}>Tingle Map</a></div>
            <p className={s.calm}>{copy.calm}</p>
          </div>
          <ul className={s.gains}>{copy.gains.map((gain) => <li key={gain}><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="12" fill="#17935c" /><path d="M6.5 12.5l3.7 3.7l7.3-8" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>{gain}</li>)}</ul>
          <Puzzle key={motion} copy={copy} lang={lang} />
        </div>
        <Sea lang={lang} />
        {motion === "on" && <button type="button" className={`${s.motion} ${s.pause}`} onClick={switchMotion}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4H10V20H6ZM14 4H18V20H14Z" /></svg>{copy.motionOff}</button>}
      </Scene>

      <section className={s.topics} id="cards">
        <h2>{copy.topicsTitle}</h2>
        <p>{copy.topicsText}</p>
        <ul>{TOPICS.map((topic) => <li key={topic.id}><a href={`${to("/cards")}#${topic.id}`}><img src={card(topic.picture)} alt="" width={400} height={400} loading="lazy" />{topic.name[lang]}</a></li>)}</ul>
        <a className={s.more} href={HUB[lang]}>{copy.topicsAll}</a>
      </section>

      <section className={s.passport}>
        <div className={s.passportIn}>
          <div>
            <h2>{copy.stampTitle}</h2>
            <p>{copy.stampText}</p>
          </div>
          <Passport key={motion} copy={copy} />
        </div>
      </section>

      <Games key={`games-${motion}`} copy={copy} href={play} />

      <section className={s.printed}>
        <div className={s.printedIn}>
          <PaperCard key={motion} copy={copy} />
          <div><h2>{copy.paperTitle}</h2><p>{copy.paperText}</p><p><b>{copy.paperSoon}</b></p><a className={s.more} href={`${to("/puzzle")}#signup`}>{copy.paperMore}</a></div>
        </div>
      </section>

      <section className={s.plans} id="plans">
        <h2>{copy.plansTitle}</h2>
        <article className={s.ticket}>
          <div className={s.stub}><h3>{copy.free.name}</h3><p>{copy.free.line}</p></div>
          <ul>{copy.free.items.map((item) => <li key={item}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 13l5 5l10-12" /></svg>{item}</li>)}</ul>
          <a className={s.go} href={play}>{copy.play}</a>
        </article>
      </section>

      <section className={s.parents}>
        <h2>{copy.parentsTitle}</h2>
        <dl>{copy.parents.map(([term, text]) => <div key={term}><dt>{term}</dt><dd>{text}</dd></div>)}</dl>
        <div className={s.quietLinks}><a className={s.quietLink} href={`${map}#parents`}>{copy.progress}</a><a className={s.quietLink} href={CLASS_PAGE[lang]}>{CLASS_LINK[lang]}</a><a className={s.quietLink} href={PRIVACY[lang]}>{PRIVACY_TEXT[lang].title}</a></div>
      </section>

      <section className={s.topics}>
        <Wish copy={copy} />
      </section>

      <Scene className={s.end}>
        <div className={s.endIn}>
          <Friend />
          <div><h2>{copy.endTitle}</h2><p>{copy.endText}</p><a className={s.go} href={play}>{copy.play}</a></div>
        </div>
        <footer className={s.footer}>
          <Sea />
          <p className={s.floor}><a className={s.inMenu} href={to("/cards")}>{copy.cards}</a><a className={s.inMenu} href={to("/puzzle")}>{copy.paperLink}</a><a href={PRIVACY[lang]}>{PRIVACY_TEXT[lang].link}</a><span>© 2026 Tingle</span></p>
        </footer>
      </Scene>
    </main>
  );
}
