import data from "../content/word-topics.json";
import type { Lang } from "./landingData";

export type TopicWord = { word: string; picture: string; voice: string[]; meaning: Record<Exclude<Lang, "en">, string>; sentence?: Record<Lang, string> };
export type Topic = { id: string; color: string; name: Record<Lang, string>; words: TopicWord[] };
/** Made by scripts/word-topics.mjs. */
export const TOPICS = data as Topic[];
export { topicPath } from "./topicLinks";

type Text = {
  title: (topic: string, n: number) => string; seo: (topic: string, n: number) => string; lead: (n: number, sample: string) => string;
  hear: string; play: string; playText: string; more: string; all: string; home: string;
};
/** In the English page a topic reads as part of a sentence. */
const EN: Record<string, string> = { animals: "Animal words", food: "Food words", people: "Words for people and jobs", body: "Body words", clothes: "Clothes words", things: "Words for things at home", places: "Words for places", nature: "Nature words", space: "Space words", colors: "Color words", numbers: "Number words", days: "Days of the week", months: "Months of the year" };
export const topicTitle = (id: string) => EN[id];
export const TEXT: Record<Lang, Text> = {
  en: {
    title: (topic) => `${topic} in English for kids`,
    seo: (topic, n) => `${topic} in English for kids: ${n} words with pictures and sound | Tingle`,
    lead: (n, sample) => `${n} English words with a picture and a clear voice, such as ${sample}. Tap a picture to hear the word. It is free, with no ads and no sign-up.`,
    hear: "Hear {w}", play: "Play free", playText: "Spell these words in ten small games and collect a stamp from every city.", more: "More topics", all: "All words on puzzle cards", home: "Home",
  },
  vi: {
    title: (topic) => `Từ vựng tiếng Anh cho bé: ${topic}`,
    seo: (topic, n) => `Từ vựng tiếng Anh cho bé chủ đề ${topic}: ${n} từ có hình và tiếng đọc | Tingle`,
    lead: (n, sample) => `${n} từ tiếng Anh có hình, nghĩa tiếng Việt và tiếng đọc rõ ràng, như ${sample}. Bé chạm vào hình để nghe từ. Miễn phí, không quảng cáo, không cần đăng ký.`,
    hear: "Nghe từ {w}", play: "Chơi miễn phí", playText: "Ghép những từ này trong mười trò chơi nhỏ và nhận con dấu của từng thành phố.", more: "Chủ đề khác", all: "Tất cả thẻ từ vựng", home: "Trang chủ",
  },
  ko: {
    title: (topic) => `어린이 영어 단어: ${topic}`,
    seo: (topic, n) => `어린이 영어 단어 ${topic} ${n}개: 그림과 발음 | Tingle`,
    lead: (n, sample) => `그림과 뜻, 또렷한 발음이 있는 영어 단어 ${n}개예요. 예: ${sample}. 그림을 누르면 단어를 들을 수 있어요. 무료이고 광고와 회원가입이 없어요.`,
    hear: "{w} 듣기", play: "무료로 놀기", playText: "열 가지 작은 게임에서 이 단어들을 만들고 도시마다 도장을 모아요.", more: "다른 주제", all: "모든 단어 카드", home: "홈",
  },
  ja: {
    title: (topic) => `子どもの英単語：${topic}`,
    seo: (topic, n) => `子どもの英単語「${topic}」${n}語：絵と音声つき | Tingle`,
    lead: (n, sample) => `絵と意味、はっきりした音声がついた英単語${n}語です。例：${sample}。絵を押すと単語が聞けます。無料で、広告も登録もありません。`,
    hear: "{w} をきく", play: "むりょうで あそぶ", playText: "10この ちいさな ゲームで ことばを つくって、まちの スタンプを あつめよう。", more: "ほかの テーマ", all: "すべての ことばカード", home: "ホーム",
  },
};
/** The topic's name as the page title uses it. */
export const nameIn = (topic: Topic, lang: Lang) => (lang === "en" ? EN[topic.id] : lang === "vi" ? topic.name.vi.toLowerCase() : topic.name[lang]);
export const sampleOf = (topic: Topic, lang: Lang) => topic.words.slice(0, 3).map((w) => (lang === "en" ? w.word : `${w.word} (${w.meaning[lang]})`)).join(lang === "ja" ? "、" : ", ");
