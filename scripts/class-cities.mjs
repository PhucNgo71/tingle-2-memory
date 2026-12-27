// Writes content/class-cities.json, the cities and words of the class page (/class).
// It reads the files of the game, so run it again after changing any of them: node scripts/class-cities.mjs && python3 scripts/class-codes.py
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";

const read = (file) => readFileSync(new URL(`../public/map/${file}`, import.meta.url), "utf8");
const box = vm.createContext({ window: {} });
vm.runInContext(`${read("words.js")};${read("lang.js")};globalThis.out={LANDS,LANG}`, box);
const { LANDS, LANG } = box.out, others = ["vi", "ko", "ja"];
const data = LANDS.flatMap((land) => land[2]).map(([city, , , words]) => ({
  city, name: Object.fromEntries([["en", city], ...others.map((l) => [l, LANG[l].city[city][0]])]),
  words: words.map(([word]) => ({ word, ...Object.fromEntries(others.map((l) => [l, LANG[l].word[word][0]])) })),
}));
writeFileSync(new URL("../content/class-cities.json", import.meta.url), JSON.stringify(data) + "\n");
console.log(data.length, "cities");
