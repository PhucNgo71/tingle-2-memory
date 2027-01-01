// Runs first on every page inside the app for iPhone, iPad and Android: links, the question for grown-ups, taps in the hand, and a spare copy of the progress.
(() => {
  const root = document.documentElement, cap = window.Capacitor, native = (plugin, method, options) => cap?.nativePromise ? cap.nativePromise(plugin, method, options ?? {}).catch(() => {}) : Promise.resolve();
  const android = cap?.getPlatform?.() === "android"; root.dataset.app = android ? "android" : "ios";
  const TEXT = {
    en: ["For grown-ups", "Please answer to go on:", "Go on", "Back", "Not quite. Here is a new one."],
    vi: ["Dành cho phụ huynh", "Nhờ người lớn trả lời để vào tiếp:", "Vào tiếp", "Quay lại", "Chưa đúng. Thử câu mới nhé."],
    ko: ["보호자용", "계속하려면 답을 입력해 주세요:", "계속", "뒤로", "아니에요. 새 문제를 풀어 보세요."],
    ja: ["保護者の方へ", "続けるには答えを入力してください：", "続ける", "もどる", "ちがいます。新しい問題をどうぞ。"],
  };
  const lang = () => { const k = root.lang; return TEXT[k] ? k : "en"; };
  const keptLang = () => { let k; try { k = localStorage.getItem("tingle-lang"); } catch {} k ??= (navigator.language || "en").slice(0, 2); return TEXT[k] ? k : "en"; };
  window.TINGLE_LANG = keptLang();
  let open = 0; // Until when a grown-up who has answered may go on without a new question.
  /** Asks a sum that small children cannot do yet, and says whether the answer was right. */
  const grownUp = () => Date.now() < open ? Promise.resolve(true) : new Promise((done) => {
    const [title, ask, go, back, again] = TEXT[lang()], d = document.createElement("dialog"); d.id = "gate"; let a, b;
    d.innerHTML = `<form method="dialog"><h2>${title}</h2><p>${ask}</p><label><b></b><input inputmode="numeric" autocomplete="off" maxlength="3"></label><p role="status"></p><div><button type="button">${back}</button><button class="yes">${go}</button></div></form>`;
    const sum = () => { a = 6 + Math.floor(Math.random() * 4); b = 6 + Math.floor(Math.random() * 4); d.querySelector("b").textContent = `${a} × ${b} =`; d.querySelector("input").value = ""; };
    const end = (ok) => { d.close(); d.remove(); done(ok); };
    d.querySelector("form").onsubmit = (e) => { e.preventDefault(); if (+d.querySelector("input").value === a * b) { open = Date.now() + 5 * 60e3; end(true); } else { d.querySelector("[role=status]").textContent = again; sum(); } };
    d.querySelector("button").onclick = () => end(false); d.oncancel = () => { done(false); setTimeout(() => d.remove()); };
    sum(); document.body.append(d); d.showModal(); d.querySelector("input").focus();
  });
  window.grownUp = grownUp;

  // The pages stand in folders here. The privacy page is the one on the web, and only a grown-up gets there.
  addEventListener("click", async (e) => {
    const gate = e.target.closest?.("[data-grown], #grown");
    if (gate && Date.now() >= open) { e.preventDefault(); e.stopImmediatePropagation(); if (await grownUp()) gate.click(); return; }
    const a = e.target.closest?.("a[href]"); if (!a) return;
    const u = new URL(a.getAttribute("href"), location.href), m = u.pathname.match(/^\/(?:(vi|ko|ja)\/?)?(map|cards|puzzle|privacy)?$/); if (!m && u.origin === location.origin) return;
    e.preventDefault(); e.stopImmediatePropagation();
    if (m && u.origin === location.origin && m[2] !== "privacy") { location.href = m[2] ? `/${m[2]}/index.html${u.search}${u.hash}` : "/index.html"; return; }
    if (await grownUp()) window.open(m ? "https://tingle.digital" + u.pathname : u.href, "_blank");
  }, true);

  if (android) {
    // The web view of Android has no voice for sentences, so the voice of the device stands in for it.
    let told = { ready: false, english: false }, now = null; const look = async (n = 0) => { told = (await native("Tingle", "voice")) ?? told; if (!told.ready && n < 40) setTimeout(look, 250, n + 1); }; look();
    window.SpeechSynthesisUtterance = class { constructor(text) { this.text = text; this.rate = 1; } };
    const end = (u) => { if (!u || u.over) return; u.over = true; if (now === u) now = null; u.onend?.({ type: "end" }); };
    Object.defineProperty(window, "speechSynthesis", { configurable: true, value: {
      get speaking() { return !!now; }, pending: false,
      getVoices: () => told.ready ? [{ name: "device", lang: told.english ? "en-US" : "none", default: true }] : [],
      cancel() { if (now) { native("Tingle", "hush"); end(now); } },
      speak(u) { end(now); now = u; cap.nativeCallback("Tingle", "speak", { text: u.text, rate: u.rate }, (x) => { if (u.over) return; if (x?.at !== undefined) u.onboundary?.({ name: "word", charIndex: x.at }); else end(u); }); },
    } });

    // The back button closes a window, then goes up one step, then to the first page, and leaves the app from there.
    const seen = (q) => [...document.querySelectorAll(q)].find((x) => x.offsetParent);
    document.addEventListener("backbutton", () => {
      const d = [...document.querySelectorAll("dialog[open]")].pop();
      if (d) { if (d.dispatchEvent(new Event("cancel", { cancelable: true })) && d.open) d.close(); return; }
      // In the word lessons: from a game to its lesson, then to the lessons of the topic, then to all topics.
      const first = seen("#modes .mp-duo"), up = first ? null : seen("#modes .vw-top [data-v=exit]") ?? seen("#modes [data-v=lessons]") ?? (seen("#modes .vw-tabs") ? null : seen("#modes [data-v=library]")) ?? seen("#modes .mp-nav button") ?? seen("header #home");
      if (up) up.click(); else if (/^\/(index\.html)?$/.test(location.pathname)) native("Tingle", "leave"); else location.href = "/index.html";
    });
  }

  // Nothing is counted in the app.
  const ask = window.fetch.bind(window); window.fetch = (u, o) => String(u).startsWith("/api/") ? Promise.resolve(new Response(null, { status: 202 })) : ask(u, o);

  addEventListener("tingle", ({ detail: k }) => {
    if (k === "joy") native("Haptics", "notification", { type: "SUCCESS" }); else if (k === "oops") native("Haptics", "impact", { style: "LIGHT" }); else if (k === "tick") native("Haptics", "impact", { style: "MEDIUM" });
  });

  // The device may clear the storage of web pages when the device is full. A copy of the progress is kept where apps keep their settings.
  const mine = () => JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter((k) => k.startsWith("tingle")).map((k) => [k, localStorage[k]])));
  let kept = "";
  const keep = () => { try { const now = mine(); if (now !== "{}" && now !== kept) { kept = now; native("Preferences", "set", { key: "progress", value: now }); } } catch {} };
  addEventListener("pagehide", keep); document.addEventListener("visibilitychange", keep); setInterval(keep, 15e3);
  window.bringBack = async () => { try { if (mine() !== "{}") return; const v = (await native("Preferences", "get", { key: "progress" }))?.value; if (v) for (const [k, x] of Object.entries(JSON.parse(v))) localStorage[k] = x; } catch {} };

  // The puzzle page of the website is also about paper cards and has a form for grown-ups. In the app it is only the game.
  const BOXES = { en: "Puzzle boxes", vi: "Hộp ghép hình", ko: "퍼즐 상자", ja: "パズルの はこ" };
  if (location.pathname.startsWith("/puzzle")) addEventListener("DOMContentLoaded", () => {
    const h = document.querySelector("h1[data-u]"), set = () => { const x = BOXES[keptLang()]; if (h && h.textContent !== x) h.textContent = x; };
    if (h) { new MutationObserver(set).observe(h, { childList: true, characterData: true, subtree: true }); set(); }
  });

  // The logo leads to the first page everywhere.
  addEventListener("DOMContentLoaded", () => { const logo = document.querySelector("header > img"); if (logo) { logo.onclick = () => { location.href = "/index.html"; }; logo.style.cursor = "pointer"; } });
})();
