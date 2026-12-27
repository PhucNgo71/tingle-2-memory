// Only in the test on GitHub (node build.mjs --demo): the app walks through its own pages, so that the pictures show each of them.
(() => {
  addEventListener("error", (e) => { const b = document.createElement("pre"); b.style.cssText = "position:fixed;left:0;right:0;bottom:0;z-index:99;margin:0;padding:12px;background:#b00020;color:#fff;font:14px monospace;white-space:pre-wrap"; b.textContent = `${e.message} ${e.filename}:${e.lineno}`; (document.body ?? document.documentElement).append(b); });
  const wait = (s) => new Promise((r) => setTimeout(r, s * 1000)), $ = (s) => document.querySelector(s), page = location.pathname.split("/")[1] || "home", go = (p, n) => { sessionStorage.demo = n; location.href = p; };
  const at = +(sessionStorage.demo ?? 0);
  addEventListener("load", async () => {
    if (page === "index.html" || page === "home") {
      if (at === 0) { localStorage.setItem("tingle-lang", "vi"); await wait(6); return go("/map/index.html", 1); }
      await wait(3); $("#up").click(); await wait(8); return;
    }
    if (page === "map") {
      await wait(4); if ($("#kid").open) { $("#kidi").value = "Bông"; $("#kidform button.big, #kidok").click(); await wait(4); $('#kidcity [data-city="London"]')?.click(); }
      await wait(5); $("#go").click(); await wait(3);
      for (const c of "teacup") { [...document.querySelectorAll("#tray .block:not(.used)")].find((b) => b.dataset.c === c)?.click(); await wait(0.6); }
      await wait(4); return go("/puzzle/index.html", 2);
    }
    if (page === "puzzle") { await wait(6); $("#lid").click(); await wait(5); $("#mix").click(); await wait(6); $("#mix").click(); await wait(5); $("#choose").scrollIntoView(); await wait(4); return go("/cards/index.html", 3); }
    if (page === "cards") { await wait(4); return go("/index.html", 4); }
  });
})();
