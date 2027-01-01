// Writes public/{map,cards,puzzle}/{vi,ko,ja}.html from index.html, with the title,
// description and first texts already in that language. The page itself does the rest.
// Runs before every build: edit index.html, never the files that this makes.
// It also stamps every script link, in index.html too, with a mark of what is in that script (?v=...),
// so that a browser never puts a new page together with an old script that it still keeps.
import { createHash } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const SITE = "https://tingle.digital", LOCALE = { vi: "vi_VN", ko: "ko_KR", ja: "ja_JP" };
const META = {
  map: {
    vi: ["Tingle Map: trò chơi học từ vựng tiếng Anh cho bé, miễn phí", "Bé bay qua 33 thành phố và học từ tiếng Anh với hai mươi trò chơi nhỏ. Có hình, tiếng đọc rõ ràng và con dấu hộ chiếu. Miễn phí, không quảng cáo, không cần đăng ký."],
    ko: ["Tingle Map: 무료 어린이 영어 단어 게임", "33개 도시를 날아다니며 스무 가지 작은 게임으로 영어 단어를 배워요. 그림과 또렷한 발음, 여권 도장이 있어요. 무료이고 광고와 회원가입이 없어요."],
    ja: ["Tingle Map：子どものための無料英単語ゲーム", "33の街を飛びまわり、20種類の小さなゲームで英単語をおぼえます。絵とはっきりした音声、パスポートのスタンプつき。無料で、広告も登録もありません。"],
  },
  cards: {
    vi: ["Flashcard tiếng Anh cho bé: 1000+ thẻ từ vựng có hình và tiếng đọc | Tingle", "1000+ thẻ từ vựng tiếng Anh cho bé, xếp theo chủ đề. Chạm vào thẻ để nghe từ và xem nghĩa tiếng Việt. Miễn phí."],
    ko: ["어린이 영어 단어 카드 1000개 이상: 그림과 발음 | Tingle", "주제별로 모은 어린이 영어 단어 카드가 1000개 넘게 있어요. 카드를 누르면 발음이 나오고 뜻을 볼 수 있어요. 무료예요."],
    ja: ["子どもの英単語カード1000枚以上：絵と音声つき | Tingle", "テーマごとに集めた子ども向けの英単語カード1000枚以上です。カードを押すと音声が流れ、意味が見られます。無料です。"],
  },
  puzzle: {
    vi: ["Thẻ ghép hình bằng giấy có từ tiếng Anh cho bé | Tingle", "Hình trong Tingle Map làm thành tấm thẻ giấy 16 mảnh cho bé. Mở hộp, ghép thử ở dạng 3D ngay trên màn hình và sưu tập đủ các hộp."],
    ko: ["영어 단어가 있는 어린이 종이 퍼즐 | Tingle", "Tingle Map의 그림으로 만든 열여섯 조각 종이 퍼즐이에요. 3D 상자를 열어 화면에서 바로 맞추고 상자를 모아 보세요."],
    ja: ["英単語つきの子ども用ペーパーパズル | Tingle", "Tingle Mapの絵を16ピースの紙パズルにしました。3Dの箱を開けて画面の上ですぐに遊び、箱を集められます。"],
  },
};
const LANG = new Function(readFileSync("public/map/lang.js", "utf8") + ";return LANG")();
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const stamp = (file) => createHash("sha256").update(readFileSync(`public${file}`, "utf8").replaceAll("\r\n", "\n")).digest("hex").slice(0, 8);
for (const page of Object.keys(META)) {
  const file = `public/${page}/index.html`, html = readFileSync(file, "utf8");
  const done = html.replace(/href="(\/map\/(?:modes|word-play)\.css)(?:\?v=\w+)?"/g, (_, css) => `href="${css}?v=${stamp(css)}"`).replace(/(src="|import\(')(\/[\w/-]+\.js)(?:\?v=\w+)?(["'])/g, (_, open, script, close) => `${open}${script}?v=${stamp(script)}${close}`);
  if (done !== html) writeFileSync(file, done);
}

for (const [page, texts] of Object.entries(META)) for (const [lang, [title, about]] of Object.entries(texts)) {
  let html = readFileSync(`public/${page}/index.html`, "utf8");
  const put = (from, to) => { if (!from.test(html)) throw new Error(`${page}: ${from} is missing`); html = html.replace(from, () => to); };
  put(/<html lang="en">/, `<html lang="${lang}">`);
  put(/<title>[^<]*<\/title>/, `<title>${esc(title)}</title>`);
  put(/<meta name="description" content="[^"]*">/, `<meta name="description" content="${esc(about)}">`);
  put(/<meta property="og:title" content="[^"]*">/, `<meta property="og:title" content="${esc(title)}"><meta property="og:locale" content="${LOCALE[lang]}">`);
  put(/<meta property="og:description" content="[^"]*">/, `<meta property="og:description" content="${esc(about)}">`);
  put(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}/${lang}/${page}">`);
  html = html.replace(/<meta name="claude:search"[^>]*>\n?/, "");
  // Texts of the map that stand in the file itself. data-en keeps the English for the language menu.
  html = html.replace(/ data-t="(\w+)"([^>]*)>([^<]+)</g, (all, key, rest, en) => {
    const own = LANG[lang].ui?.[key];
    return typeof own === "string" ? ` data-t="${key}" data-en="${esc(en)}"${rest}>${esc(own)}<` : all;
  });
  // Heading and first paragraph, taken from the page's own list of texts.
  const list = html.match(/\nconst UI=(\{[\s\S]*?\});\n/);
  if (page !== "map") {
    const ui = new Function("open", "G", `return ${list[1]}`)(false, 500)[lang];
    if (page === "cards") { put(/<h1 id="h">[^<]*/, `<h1 id="h">${esc(ui[0])}`); put(/<p id="p">[^<]*/, `<p id="p">${esc(ui[1])}`); }
    else html = html.replace(/ data-u="(\d)">[^<]*</g, (all, n) => (ui[n].includes("{") ? all : ` data-u="${n}">${esc(ui[n])}<`));
  }
  writeFileSync(`public/${page}/${lang}.html`, html);
}
