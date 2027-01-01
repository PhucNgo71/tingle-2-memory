// Only in the test on GitHub (node build.mjs --demo). The test writes the name of a scene and a language into the settings of the app, starts it, and takes a picture.
// The app then shows that scene by itself, and writes back what went wrong and whether a voice was heard.
(() => {
  const plug = (m, o) => window.Capacitor?.nativePromise ? window.Capacitor.nativePromise("Preferences", m, o) : Promise.resolve({ value: m === "get" ? sessionStorage.getItem("wish") : null });
  const bad = JSON.parse(sessionStorage.bad ?? "[]"), note = (x) => { bad.push(x); sessionStorage.bad = JSON.stringify(bad); };
  addEventListener("error", (e) => note(e.message ? `${e.message} ${e.filename}:${e.lineno}` : `not loaded: ${e.target.src || e.target.href}`), true);
  addEventListener("unhandledrejection", (e) => note(`promise: ${e.reason?.message ?? e.reason}`));
  let heard = 0, asked = 0; const quiet = {}; const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { this.addEventListener("playing", () => { if (this.duration > 0.1) heard++; }, { once: true }); asked++; const r = play.call(this); r?.catch((e) => { quiet[e.name] = (quiet[e.name] || 0) + 1; }); return r; };
  const wait = (s) => new Promise((r) => setTimeout(r, s * 1000)), $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
  const until = async (f, s = 12) => { for (let i = 0; i < s * 10; i++) { const x = f(); if (x) return x; await wait(0.1); } throw new Error(`waited for ${f}`); };
  const cities = ["Hanoi", "Manila", "Singapore", "Perth", "Sydney", "Auckland"];
  const child = (lang) => {
const all = LANDS.flatMap((l) => l[2]), words = cities.flatMap((c, i) => all.find((x) => x[0] === c)[3].slice(0, i < 4 ? 5 : 3).map((x) => x[0])), got = Object.fromEntries(words.map((w) => [w, 1]));
    localStorage.setItem("tingle-lang", lang);
    localStorage.setItem("tingle-kids-v1", JSON.stringify({ now: "", kids: [{ id: "", name: "Bo", f: { ko: "모모", ja: "モモ" }[lang] ?? "Momo", c: ["#ffd23e", "#17935c", "#ff6a13", ""] }] }));
    localStorage.setItem("tingle-daily-v1", JSON.stringify({ got, again: [], done: 6, run: null, lv: { 0: 2, 1: 1, 2: 1, 3: 1, 4: 1, 5: 1 }, met: ["jigsaw", "bubbles", "find", "memory"], mix: 7, wear: "Hanoi", st: Object.fromEntries(cities.map((c, i) => [c, [["jigsaw", "find", "bubbles", "memory"], ["fish", "sort"], ["link", "peek"], ["missing", "story"], ["swap", "train"], ["wheel", "pack"]][i]])) }));
    localStorage.setItem("tingle-boxes-v1", JSON.stringify({ dumpling: 1, pho: 1, sushi: 1, panda: 1, turtle: 1, reef: 1 }));
  };
  const SCENES = {
    home: ["/index.html", async () => {}],
    gate: ["/index.html", async () => { $("#up").click(); await until(() => $("#gate")); }],
    map: ["/map/index.html", async () => {}],
    game: ["/map/index.html", async () => {
      const t = JSON.parse(localStorage["tingle-daily-v1"]);
      if (!t.run) { t.run = { stop: 6, lv: 1, games: ["jigsaw", "find"], step: 0, words: LANDS.flatMap((l) => l[2]).find((c) => c[0] === "Tokyo")[3].slice(0, 3).map((x) => x[0]), extra: [], marks: 2 }; localStorage.setItem("tingle-daily-v1", JSON.stringify(t)); sessionStorage.skipSeed = 1; location.reload(); return new Promise(() => {}); }
      await until(() => $("#go")?.offsetParent); $("#go").click(); await until(() => $$("#tray .block").length);
      const word = t.run.words[2]; for (const c of word.slice(0, -2)) { (await until(() => $$("#tray .block:not(.used)").find((b) => b.dataset.c === c))).click(); await wait(0.6); }
      $("#hear").click(); await wait(2);
    }],
    cards: ["/cards/index.html#animals", async () => { await until(() => window.Cards ?? (typeof Cards !== "undefined" && Cards)); for (const w of ["turtle", "cow"]) { Cards.speak([...Cards.book.values()].find((c) => c.word === w).id); await wait(2); } }],
    sentence: ["/cards/index.html", async () => {
      Math.random = () => 0.42; (await until(() => $("#animals [data-do=build]"))).click(); await until(() => $("#deck .heap .wcard"));
      const s = $("#deck .scene .bigp img").getAttribute("src").replace("/archive-images/v1/cards/", "").replace(".webp", ""), text = [...Cards.book.values()].find((c) => c.file === s).lines[0];
      let put = ""; for (let i = 0; i < 2; i++) { const left = text.slice(put.length).trim(), b = $$("#deck .heap .wcard").find((x) => `${left} `.startsWith(`${x.innerText.trim()} `)); b.click(); put += `${put ? " " : ""}${b.innerText.trim()}`; await wait(1.2); }
    }],
    puzzle: ["/puzzle/index.html", async () => { await wait(3); $("#lid")?.offsetParent && $("#lid").click(); await wait(3); $("#mix").click(); await wait(3); }],
    closet: ["/map/index.html", async () => { (await until(() => $("#closeth"))).scrollIntoView(); $$("#things button")[0]?.click(); }],
    modes: ["/map/index.html#play", async () => { await until(() => $("[data-open=cities]")); }],
    free: ["/map/index.html#play", async () => { (await until(() => $("[data-open=cities]"))).click(); (await until(() => $("[data-city='6']"))).click(); await until(() => $("[data-game]")); }],
    growth: ["/map/index.html#play", async () => { (await until(() => $("[data-open=growth]"))).click(); await until(() => $("[data-open=start]")); }],
    journey: ["/map/index.html#play", async () => { (await until(() => $("[data-open=growth]"))).click(); (await until(() => $(".mp-sum"))).click(); await wait(1); }],
    city: ["/map/index.html#play", async () => { (await until(() => $("[data-open=growth]"))).click(); (await until(() => $("[data-stop='1']"))).click(); (await until(() => $(".mp-city[open] [data-hear]"))).click(); await wait(2); }],
    topics: ["/map/index.html#play", async () => { (await until(() => $("[data-v=free]"))).click(); await until(() => $("[data-v='topic:3']")); }],
    // One whole lesson: look at the cards, choose the right picture for each, and see the words counted.
    lesson: ["/map/index.html#play", async () => { await lesson(); await until(() => $(".vw-friend")); const n = JSON.parse(localStorage["tingle-daily-v1"]), k = Object.keys(n.got).length; if (k < 29) note(`words known: ${k}`); }],
    hear: ["/map/index.html#play", async () => { await lesson(true); }],
  };
  const lesson = async (stop) => {
    (await until(() => $("[data-open=growth]"))).click(); (await until(() => $("[data-v=guide]"))).click(); (await until(() => $("[data-v=begin]"))).click();
    for (let i = 0; i < 90 && !$(".vw-friend"); i++) {
      await wait(0.7); const o = $$(".vw-option:not(.vw-wrong)"); if (o.length && stop) return wait(2);
      if ($("[data-v=next]")) $("[data-v=next]").click(); else o[0]?.click();
    }
  };
  addEventListener("load", async () => {
    let want = JSON.parse(sessionStorage.scene ?? "null");
    if (!want) {
      const [scene, lang] = (window.SCENE ?? (await plug("get", { key: "scene" })).value ?? "").split("."); if (!SCENES[scene]) return; want = { scene, lang };
      localStorage.clear(); sessionStorage.scene = JSON.stringify(want); child(want.lang); location.href = SCENES[want.scene][0]; if (SCENES[want.scene][0].startsWith("/index.html")) location.reload(); return;
    }
    try { await SCENES[want.scene][1](); } catch (e) { note(`scene ${want.scene}: ${e.message}`); }
    // A slow test machine needs a while to draw the pictures that are in view.
    const here = [...document.images].filter((i) => { const r = i.getBoundingClientRect(); return i.offsetParent && r.top < innerHeight && r.bottom > 0; });
    await Promise.race([Promise.all(here.map((i) => i.decode().catch(() => {}))), wait(10)]); await wait(1.5);
    await plug("set", { key: "report", value: JSON.stringify({ ...want, asked, quiet, heard, voices: window.speechSynthesis?.getVoices().filter((v) => /^en/i.test(v.lang)).length ?? -1, saved: Object.keys(localStorage).length, bad }) });
    document.title = `done ${JSON.stringify({ heard, bad })}`;
  });
})();
