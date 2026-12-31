// Writes content/word-topics.json, the data of the word pages (/words/animals and so on).
// It reads the same files as the word cards page, so run it again after changing any of them: node scripts/word-topics.mjs
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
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
// Draft data is opt-in and NEVER changes the live content directory.
const stage = process.argv.includes("--stage-expansion");
const normalize = (word) => word.normalize("NFKC").toLowerCase().trim().replace(/[’‘]/g, "'").replace(/\s+/g, " ");
const requireThat = (condition, message) => { if (!condition) throw new Error(message); };
if (stage) {
  const baseline = data.flatMap(t => t.words);
  requireThat(data.length === 57 && baseline.length === 1005, "Baseline changed: rebase and recheck the expansion.");
  const seen = new Set(baseline.map(w => normalize(w.word)));
  requireThat(seen.size === 1005, "Baseline has duplicate headwords.");
  const pictures = new Set(baseline.map(w => w.picture));
  const voices = new Set(baseline.map(w => JSON.stringify(w.voice)));
  const seenTopics = new Set();
  let added = 0;
  const extension = JSON.parse(readFileSync(new URL("../content/word-topics-expansion.json", import.meta.url), "utf8"));
  requireThat(Array.isArray(extension), "Extension must be an array");
  for (const { id, words } of extension) {
    const topic = data.find(t => t.id === id);
    requireThat(topic && !seenTopics.has(id), "Unknown or duplicate topic: " + id);
    seenTopics.add(id);
    requireThat(Array.isArray(words) && words.length > 0, "Empty expansion topic: " + id);
    for (const w of words) {
      requireThat(typeof w.word === "string" && w.word.trim(), "Empty headword");
      const key = normalize(w.word);
      requireThat(!seen.has(key), "Duplicate word: " + w.word);
      seen.add(key);
      requireThat(/^ai\/exp-[a-z0-9-]+$/.test(w.picture) && !pictures.has(w.picture), "Invalid or duplicate picture: " + w.word);
      pictures.add(w.picture);
      requireThat(Array.isArray(w.voice) && w.voice.length === 2 && w.voice[0] === "/cards/more-voice/expansion-" + id + ".json" && w.voice[1] === w.picture.slice(3), "Invalid audio reference: " + w.word);
      requireThat(!voices.has(JSON.stringify(w.voice)), "Duplicate audio reference: " + w.word);
      voices.add(JSON.stringify(w.voice));
      for (const lang of languages) {
        requireThat(typeof w.meaning?.[lang] === "string" && w.meaning[lang].trim(), "Missing meaning " + lang + ": " + w.word);
      }
      for (const lang of ["en", ...languages]) {
        requireThat(typeof w.sentence?.[lang] === "string" && w.sentence[lang].trim(), "Missing example " + lang + ": " + w.word);
      }
      requireThat(normalize(w.sentence.en).includes(key), "Example does not contain headword: " + w.word);
      topic.words.push(w);
      added++;
    }
  }
  requireThat(added === 995 && seen.size === 2000, "Expected 995 additions and 2000 unique headwords.");
  // A generated classic script lets the static Map load the same reviewed data without network/JSON races.
  writeFileSync(new URL("../public/map/word-expansion.js", import.meta.url),
    "// Generated by node scripts/word-topics.mjs --stage-expansion; do not edit.\nconst WORD_EXPANSION = " + JSON.stringify(extension) + ";\n");
}
const totals = { words: data.reduce((n, t) => n + t.words.length, 0), topics: data.length };
const target = new URL(stage ? "../staging/word-topics-2000/" : "../content/", import.meta.url);
mkdirSync(target, { recursive: true });
writeFileSync(new URL("word-topics.json", target), JSON.stringify(data) + "\n");
writeFileSync(new URL("word-groups.json", target), JSON.stringify(groups, null, 1) + "\n");
writeFileSync(new URL("word-totals.json", target), JSON.stringify(totals) + "\n");
console.log(data.map((t) => `${t.id} ${t.words.length}`).join(", "), "=", totals.words);
if (stage) console.log("DRAFT ONLY: staged under staging/word-topics-2000; live content unchanged. Media/IPA not ready.");
