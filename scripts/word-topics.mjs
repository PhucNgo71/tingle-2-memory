// Writes content/word-topics.json, the data of the word pages (/words/animals and so on).
// It reads the same files as the word cards page, so run it again after changing any of them: node scripts/word-topics.mjs
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`../public/${file}`, import.meta.url), "utf8");
const box = vm.createContext({ window: {} });
vm.runInContext(`${read("map/words.js")};${read("map/lang.js")};${read("cards/more.js")};${read("map/topics.js")};${read("cards/illustrations.js")};globalThis.out={LANDS,LANG,MORE,TOPICS,TOPIC_GROUPS,ILLUSTRATIONS}`, box);
const { LANDS, LANG, MORE, TOPICS, TOPIC_GROUPS, ILLUSTRATIONS } = box.out;
const drawn = new Map(ILLUSTRATIONS.map((t) => [t.id, t]));

const game = {};
let count = 0;
for (const land of LANDS) for (const [city, , , words, no] of land[2]) {
  const voice = no ?? ++count;
  for (const [word, sentence] of words) game[word] = { city, voice, sentence };
}
const languages = ["vi", "ko", "ja"], plain = (text) => text.replace(/[[\]]/g, "");
const all = [...TOPICS, ...ILLUSTRATIONS.filter((t) => !TOPICS.some(([id]) => id === t.id)).map(({ id, color, en, vi, ko, ja }) => [id, color, { en, vi, ko, ja }, ""])];
const data = all.map(([id, color, name, list]) => ({
  id, color, name,
  words: [
    ...list.split(" ").filter(Boolean).map((word) => ({
      word, picture: word, voice: [`/map/voice/${game[word].voice}.json`, word],
      meaning: Object.fromEntries(languages.map((l) => [l, LANG[l].word[word][0]])),
      sentence: { en: game[word].sentence, ...Object.fromEntries(languages.map((l) => [l, plain(LANG[l].word[word][1])])) },
    })),
    ...(MORE[id] ?? []).map(([picture, word, vi, ko, ja]) => ({ word, picture, voice: [`/cards/more-voice/${id}.json`, picture], meaning: { vi, ko, ja } })),
    // Pictures drawn by AI. Their sentences are in English and Vietnamese only.
    ...(drawn.get(id)?.words ?? []).map((w) => ({ word: w.en, picture: `ai/${w.id}`, voice: [`/cards/more-voice/illustrated-${id}.json`, w.id], meaning: { vi: w.vi, ko: w.ko, ja: w.ja }, sentence: { en: w.example, vi: w.example_vi } })),
  ],
}));
// In the order of the groups. A topic that is in no group yet comes last.
const groups = TOPIC_GROUPS.map(([picture, name, ids]) => ({ picture, name, topics: ids.split(" ").filter((id) => data.some((t) => t.id === id)) }));
const order = groups.flatMap((g) => g.topics), rest = data.filter((t) => !order.includes(t.id)).map((t) => t.id);
if (rest.length) throw new Error(`In no group of public/map/topics.js: ${rest.join(", ")}`);
data.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
writeFileSync(new URL("../content/word-topics.json", import.meta.url), JSON.stringify(data) + "\n");
writeFileSync(new URL("../content/word-groups.json", import.meta.url), JSON.stringify(groups, null, 1) + "\n");
// The two numbers that every page tells, from one place.
writeFileSync(new URL("../content/word-totals.json", import.meta.url), JSON.stringify({ words: data.reduce((n, t) => n + t.words.length, 0), topics: data.length }) + "\n");
console.log(data.map((t) => `${t.id} ${t.words.length}`).join(", "), "=", data.reduce((n, t) => n + t.words.length, 0));
