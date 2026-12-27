// Puts the pages of the website into www/, the folder that goes into the app: node build.mjs && npx cap sync ios
// With --demo the app plays by itself, so that the pictures of a test on GitHub show every part.
import { cpSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";

const from = new URL("../public/", import.meta.url), to = new URL("./www/", import.meta.url), demo = process.argv.includes("--demo");
const text = (f) => readFileSync(new URL(f, from), "utf8");
rmSync(to, { recursive: true, force: true }); mkdirSync(to);
const { LANDS, MORE } = new Function(`${text("map/words.js")};${text("cards/more.js")};return {LANDS,MORE}`)();
const words = LANDS.flatMap((l) => l[2].flatMap((c) => c[3].map((w) => w[0]))), pictures = [...words, ...Object.values(MORE).flat().map((x) => x[0])];
const offered = new Function(`return ${text("puzzle/index.html").match(/const PICK=(\[[^\]]*\])/)[1]}`)();
const boxes = offered.length + LANDS.flatMap((l) => l[2]).filter((c) => !c[3].some((w) => offered.includes(w[0]))).length;

const skip = /share\.jpg$|(vi|ko|ja)\.html$/;
for (const dir of ["map", "cards", "puzzle"]) cpSync(new URL(dir, from), new URL(dir, to), { recursive: true, filter: (f) => !skip.test(f) });
mkdirSync(new URL("archive-images/v1/cards/", to), { recursive: true });
for (const p of pictures) cpSync(new URL(`archive-images/v1/cards/${p}.webp`, from), new URL(`archive-images/v1/cards/${p}.webp`, to));
for (const f of ["tingle-logo.png", "tingle-adventure-friend.webp"]) cpSync(new URL(f, from), new URL(f, to));
for (const f of ["app.js", "app.css", ...(demo ? ["demo.js"] : [])]) cpSync(new URL(`./app/${f}`, import.meta.url), new URL(f, to));

const head = `<script src="/app.js"></script>${demo ? '<script src="/demo.js"></script>' : ""}`;
for (const page of ["map", "cards", "puzzle"]) {
  const f = new URL(`${page}/index.html`, to); let h = readFileSync(f, "utf8");
  h = h.replace(/<link rel="(canonical|alternate)"[^>]*>/g, "").replace(/<meta (name="(description|claude:search|twitter:card)"|property="og:[^"]*")[^>]*>\n?/g, "").replace("width=device-width,initial-scale=1", "width=device-width,initial-scale=1,viewport-fit=cover");
  if (!h.includes("viewport-fit=cover")) throw new Error(`${page}: no viewport`);
  writeFileSync(f, h.replace("<head>", `<head>${head}`).replace(/<\/head>/, '<link rel="stylesheet" href="/app.css"></head>'));
}
let home = readFileSync(new URL("./app/index.html", import.meta.url), "utf8").replace("%BOXES%", boxes).replace("%WORDS%", words.length); if (demo) home = home.replace("</body>", '<script src="/demo.js"></script></body>');
writeFileSync(new URL("index.html", to), home);
const size = (u) => readdirSync(u, { withFileTypes: true }).reduce((n, e) => n + (e.isDirectory() ? size(new URL(`${e.name}/`, u)) : readFileSync(new URL(e.name, u)).length), 0);
console.log(`${words.length} words, ${boxes} boxes, ${pictures.length} pictures, ${(size(to) / 1e6).toFixed(1)} MB${demo ? ", demo" : ""}`);
