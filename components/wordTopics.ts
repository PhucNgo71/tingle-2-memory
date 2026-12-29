import data from "../content/word-topics.json";
import ipa from "../content/word-ipa.json";
import groups from "../content/word-groups.json";
import type { Lang } from "./landingData";
import { MORE_HEADINGS } from "./topicHeadings";

export type TopicWord = { word: string; picture: string; voice: string[]; meaning: Record<Exclude<Lang, "en">, string>; sentence?: { en: string } & Partial<Record<Lang, string>> };
export type Topic = { id: string; color: string; name: Record<Lang, string>; words: TopicWord[] };
/** Made by scripts/word-topics.mjs. */
export const TOPICS = data as Topic[];
/** The topics in groups, as on the page of the word cards. */
export const GROUPS = groups as { picture: string; name: Record<Lang, string>; topics: string[] }[];
export { HUB, topicPath } from "./topicLinks";

type Text = {
  /** What the page is called: the words that parents type when they look for one. */
  heading: Record<string, string>; seo: (heading: string, n: number) => string; lead: (n: number, sample: string) => string;
  hear: string; play: string; playText: string; more: string; all: string; home: string; print: string;
  hub: { seo: string; title: string; lead: (n: string) => string; count: (n: number) => string };
};
export const TEXT: Record<Lang, Text> = {
  en: {
    heading: { animals: "Animal words", food: "Food words", people: "Words for people and jobs", body: "Body words", clothes: "Clothes words", things: "Words for things at home", places: "Words for places", nature: "Nature words", space: "Space words", colors: "Color words", numbers: "Number words", days: "Days of the week", months: "Months of the year" },
    seo: (heading, n) => `${heading} in English for kids: ${n} words with pictures and sound | Tingle`,
    lead: (n, sample) => `${n} English words with a picture and a clear voice, such as ${sample}. Tap a picture to hear the word. It is free, with no ads and no sign-up.`,
    hear: "Hear {w}", play: "Play free", playText: "Spell English words in twenty small games and collect a stamp from every city.", more: "More topics", all: "All words on puzzle cards", home: "Home", print: "Print the cards",
    hub: { seo: "English words for kids by topic, with pictures and sound | Tingle", title: "English words for kids, by topic", lead: (n) => `${n} English words with a picture and a clear voice. Choose a topic to see, hear and print its words. It is free, with no ads and no sign-up.`, count: (n) => `${n} words` },
  },
  vi: {
    heading: { animals: "Các con vật bằng tiếng Anh", food: "Đồ ăn và trái cây bằng tiếng Anh", people: "Con người và nghề nghiệp bằng tiếng Anh", body: "Các bộ phận cơ thể bằng tiếng Anh", clothes: "Quần áo bằng tiếng Anh", things: "Đồ vật quanh bé bằng tiếng Anh", places: "Các địa điểm bằng tiếng Anh", nature: "Thiên nhiên bằng tiếng Anh", space: "Vũ trụ và các hành tinh bằng tiếng Anh", colors: "Màu sắc bằng tiếng Anh", numbers: "Số đếm bằng tiếng Anh", days: "Các ngày trong tuần bằng tiếng Anh", months: "Các tháng trong năm bằng tiếng Anh" },
    seo: (heading, n) => `${heading} cho bé: ${n} từ có hình và phiên âm | Tingle`,
    lead: (n, sample) => `${n} từ tiếng Anh có hình, phiên âm, nghĩa tiếng Việt và tiếng đọc rõ ràng, như ${sample}. Bé chạm vào hình để nghe từ. Miễn phí, không quảng cáo, không cần đăng ký.`,
    hear: "Nghe từ {w}", play: "Chơi miễn phí", playText: "Ghép từ tiếng Anh trong hai mươi trò chơi nhỏ và nhận con dấu của từng thành phố.", more: "Chủ đề khác", all: "Tất cả thẻ từ vựng", home: "Trang chủ", print: "In bộ thẻ này",
    hub: { seo: "Từ vựng tiếng Anh cho bé theo chủ đề, có hình và phiên âm | Tingle", title: "Từ vựng tiếng Anh cho bé theo chủ đề", lead: (n) => `${n} từ tiếng Anh có hình, phiên âm, nghĩa tiếng Việt và tiếng đọc. Chọn một chủ đề để xem, nghe và in thẻ từ. Miễn phí, không quảng cáo, không cần đăng ký.`, count: (n) => `${n} từ` },
  },
  ko: {
    heading: { animals: "동물 영어 단어", food: "음식과 과일 영어 단어", people: "사람과 직업 영어 단어", body: "신체 부위 영어 단어", clothes: "옷 영어 단어", things: "생활용품 영어 단어", places: "장소 영어 단어", nature: "자연 영어 단어", space: "우주와 행성 영어 단어", colors: "색깔 영어 단어", numbers: "숫자 영어 단어", days: "요일 영어 단어", months: "월 영어 단어" },
    seo: (heading, n) => `어린이 ${heading} ${n}개: 그림과 발음기호 | Tingle`,
    lead: (n, sample) => `그림과 뜻, 발음기호, 또렷한 발음이 있는 영어 단어 ${n}개예요. 예: ${sample}. 그림을 누르면 단어를 들을 수 있어요. 무료이고 광고와 회원가입이 없어요.`,
    hear: "{w} 듣기", play: "무료로 놀기", playText: "스무 가지 작은 게임에서 영어 단어를 만들고 도시마다 도장을 모아요.", more: "다른 주제", all: "모든 단어 카드", home: "홈", print: "카드 인쇄하기",
    hub: { seo: "주제별 어린이 영어 단어: 그림과 발음 | Tingle", title: "주제별 어린이 영어 단어", lead: (n) => `그림과 뜻, 발음기호, 또렷한 발음이 있는 영어 단어 ${n}개예요. 주제를 골라 보고, 듣고, 인쇄하세요. 무료이고 광고와 회원가입이 없어요.`, count: (n) => `단어 ${n}개` },
  },
  ja: {
    heading: { animals: "動物の英単語", food: "食べ物と果物の英単語", people: "人と職業の英単語", body: "体の部分の英単語", clothes: "服の英単語", things: "身のまわりの物の英単語", places: "場所の英単語", nature: "自然の英単語", space: "宇宙と惑星の英単語", colors: "色の英単語", numbers: "数字の英単語", days: "曜日の英単語", months: "月の英単語" },
    seo: (heading, n) => `子ども向け${heading}${n}語：絵と発音記号つき | Tingle`,
    lead: (n, sample) => `絵と意味、発音記号、はっきりした音声がついた英単語${n}語です。例：${sample}。絵を押すと単語が聞けます。無料で、広告も登録もありません。`,
    hear: "{w} をきく", play: "むりょうで あそぶ", playText: "20この ちいさな ゲームで えいごの ことばを つくって、まちの スタンプを あつめよう。", more: "ほかの テーマ", all: "すべての ことばカード", home: "ホーム", print: "カードを印刷する",
    hub: { seo: "テーマ別 子どもの英単語：絵と音声つき | Tingle", title: "テーマ別 子どもの英単語", lead: (n) => `絵と意味、発音記号、音声がついた英単語${n}語です。テーマを選んで、見て、聞いて、印刷できます。無料で、広告も登録もありません。`, count: (n) => `${n}語` },
  },
};
/** The heading of a topic, and the longer one of its page. */
export const shortHeadingOf = (id: string, lang: Lang) => TEXT[lang].heading[id] ?? MORE_HEADINGS[id][lang];
export const headingOf = (id: string, lang: Lang) => (lang === "en" ? `${shortHeadingOf(id, lang)} in English` : shortHeadingOf(id, lang));
/** Numbers as each language writes them: 1.005 in Vietnamese. */
export const show = (n: number, lang: Lang) => n.toLocaleString(lang === "vi" ? "vi-VN" : "en-US");
/** How to say a word, in the letters that dictionaries use. Made by scripts/word-ipa.py. */
export const ipaOf = (word: string) => (ipa as Record<string, string>)[word];
export const sampleOf = (topic: Topic, lang: Lang) => topic.words.slice(0, 3).map((w) => (lang === "en" ? w.word : `${w.word} (${w.meaning[lang]})`)).join(lang === "ja" ? "、" : ", ");
