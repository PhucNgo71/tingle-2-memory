// Writes content/word-topics.json, the data of the word pages (/words/animals and so on).
// It reads the same files as the word cards page, so run it again after changing any of them: node scripts/word-topics.mjs
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`../public/${file}`, import.meta.url), "utf8");
const box = vm.createContext({ window: {} });
const cards = read("cards/index.html");
const topics = cards.slice(cards.indexOf("const TOPICS=["), cards.indexOf("];", cards.indexOf("const TOPICS=[")) + 2);
vm.runInContext(`${read("map/words.js")};${read("map/lang.js")};${read("cards/more.js")};${topics};globalThis.out={LANDS,LANG,MORE,TOPICS}`, box);
const { LANDS, LANG, MORE, TOPICS } = box.out;

const game = {};
let count = 0;
for (const land of LANDS) for (const [city, , , words, no] of land[2]) {
  const voice = no ?? ++count;
  for (const [word, sentence] of words) game[word] = { city, voice, sentence };
}
const languages = ["vi", "ko", "ja"], plain = (text) => text.replace(/[[\]]/g, "");
const data = TOPICS.map(([id, color, name, list]) => ({
  id, color, name,
  words: [
    ...list.split(" ").filter(Boolean).map((word) => ({
      word, picture: word, voice: [`/map/voice/${game[word].voice}.json`, word],
      meaning: Object.fromEntries(languages.map((l) => [l, LANG[l].word[word][0]])),
      sentence: { en: game[word].sentence, ...Object.fromEntries(languages.map((l) => [l, plain(LANG[l].word[word][1])])) },
    })),
    ...(MORE[id] ?? []).map(([picture, word, vi, ko, ja]) => ({ word, picture, voice: [`/cards/more-voice/${id}.json`, picture], meaning: { vi, ko, ja } })),
  ],
}));
writeFileSync(new URL("../content/word-topics.json", import.meta.url), JSON.stringify(data, null, 1) + "\n");
console.log(data.map((t) => `${t.id} ${t.words.length}`).join(", "), "=", data.reduce((n, t) => n + t.words.length, 0));
