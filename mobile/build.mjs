// Puts the pages of the website into www/, the folder that goes into the app: npm run build for iPhone and iPad, npm run android for Android
// With --demo the app plays by itself, so that the pictures of a test on GitHub show every part.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const from = new URL("../public/", import.meta.url), to = new URL("./www/", import.meta.url), demo = process.argv.includes("--demo"), android = process.argv.includes("--android");
const text = (f) => readFileSync(new URL(f, from), "utf8");
rmSync(to, { recursive: true, force: true }); mkdirSync(to);
const { LANDS, MORE, ILLUSTRATIONS } = new Function(`${text("map/words.js")};${text("cards/more.js")};${text("cards/illustrations.js")};return {LANDS,MORE,ILLUSTRATIONS}`)();
const words = LANDS.flatMap((l) => l[2].flatMap((c) => c[3].map((w) => w[0]))), pictures = [...words, ...Object.values(MORE).flat().map((x) => x[0]), ...ILLUSTRATIONS.flatMap((t) => t.words.map((w) => `ai/${w.id}`))];
const offered = new Function(`return ${text("puzzle/index.html").match(/const PICK=(\[[^\]]*\])/)[1]}`)();
const boxes = offered.length + LANDS.flatMap((l) => l[2]).filter((c) => !c[3].some((w) => offered.includes(w[0]))).length;

// The menu for Free Play shows a picture of every game.
const games = readdirSync(new URL("home/", from)).filter((f) => /\.webp$/.test(f) && !f.startsWith("friend-")).map((f) => f.slice(0, -5)); if (games.length !== 20) throw new Error(`${games.length} games`);
const skip = /share\.jpg$|(vi|ko|ja)\.html$/;
for (const dir of ["map", "cards", "puzzle"]) cpSync(new URL(dir, from), new URL(dir, to), { recursive: true, filter: (f) => !skip.test(f) });
mkdirSync(new URL("archive-images/v1/cards/ai/", to), { recursive: true });
for (const p of pictures) cpSync(new URL(`archive-images/v1/cards/${p}.webp`, from), new URL(`archive-images/v1/cards/${p}.webp`, to));
mkdirSync(new URL("home/", to));
for (const f of ["tingle-logo.png", "tingle-adventure-friend.webp", "home/friend-red.webp", "home/friend-blue.webp", ...games.map((g) => `home/${g}.webp`)]) cpSync(new URL(f, from), new URL(f, to));
// The test on GitHub writes the scene that it wants to see into scene.js.
if (demo) writeFileSync(new URL("scene.js", to), "");
for (const f of ["app.js", "app.css", ...(demo ? ["demo.js"] : [])]) cpSync(new URL(`./app/${f}`, import.meta.url), new URL(f, to));

const head = `<script src="/app.js"></script>${demo ? '<script src="/scene.js"></script><script src="/demo.js"></script>' : ""}`;
for (const page of ["map", "cards", "puzzle"]) {
  const f = new URL(`${page}/index.html`, to); let h = readFileSync(f, "utf8");
  h = h.replace(/<link rel="(canonical|alternate)"[^>]*>/g, "").replace(/<meta (name="(description|claude:search|twitter:card)"|property="og:[^"]*")[^>]*>\n?/g, "").replace(/width=device-width, ?initial-scale=1/, `width=device-width,initial-scale=1${android ? "" : ",viewport-fit=cover"}`);
  if (!/content="width=device-width,initial-scale=1(,viewport-fit=cover)?"/.test(h)) throw new Error(`${page}: no viewport`);
  writeFileSync(f, h.replace("<head>", `<head>${head}`).replace(/<\/head>/, '<link rel="stylesheet" href="/app.css"></head>'));
}
let home = readFileSync(new URL("./app/index.html", import.meta.url), "utf8").replace("%BOXES%", boxes).replace("%WORDS%", `${Math.floor(pictures.length / 100) * 100}+`); if (demo) home = home.replace("</body>", '<script src="/map/words.js"></script><script src="/scene.js"></script><script src="/demo.js"></script></body>');
// On Android the app itself keeps the pages clear of the bars at the top and the bottom.
if (android) home = home.replace(",viewport-fit=cover", "");
writeFileSync(new URL("index.html", to), home);
const size = (u) => readdirSync(u, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(new URL(`${e.name}/`, u)) : readFileSync(new URL(e.name, u)).length), 0);
// Every file that a page names has to be in the app, because the app works without a connection.
const every = (u, dir = "/") => readdirSync(u, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? every(new URL(`${e.name}/`, u), `${dir}${e.name}/`) : [dir + e.name]));
const files = new Set(every(to)), named = [...files].filter((f) => /\.(html|js|css)$/.test(f)).flatMap((f) => [...readFileSync(new URL(`.${f}`, to), "utf8").matchAll(/["'(](\/[\w./-]+\.(?:webp|png|jpg|svg|js|css|json|woff2|mp4))(?:\?[\w=]*)?["')]/g)].map((m) => [m[1], f]));
const missing = named.filter(([x]) => !files.has(x)); if (missing.length) throw new Error(`not in the app: ${missing.map(([x, f]) => `${x} (${f})`).join(", ")}`);
console.log(`${words.length} city words, ${boxes} boxes, ${pictures.length} pictures, ${(size(to) / 1e6).toFixed(1)} MB${demo ? ", demo" : ""}`);
