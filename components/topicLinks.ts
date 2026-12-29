import type { Lang } from "./landingData";

/** Twelve topics of the word cards that children ask for, for the home page. */
export const TOPIC_LINKS: { id: string; picture: string; name: Record<Lang, string> }[] = [
  { id: "animals", picture: "panda", name: { en: "Animals", vi: "Con vật", ko: "동물", ja: "どうぶつ" } },
  { id: "dinosaurs", picture: "ai/trex", name: { en: "Dinosaurs", vi: "Khủng long", ko: "공룡", ja: "きょうりゅう" } },
  { id: "space", picture: "ai/rocket", name: { en: "Space", vi: "Vũ trụ", ko: "우주", ja: "うちゅう" } },
  { id: "fruits", picture: "ai/mango", name: { en: "Fruits", vi: "Trái cây", ko: "과일", ja: "くだもの" } },
  { id: "food", picture: "sushi", name: { en: "Food", vi: "Đồ ăn", ko: "음식", ja: "たべもの" } },
  { id: "transport", picture: "ai/firetruck", name: { en: "Transport", vi: "Xe cộ, tàu, máy bay", ko: "교통수단", ja: "のりもの" } },
  { id: "sea", picture: "ai/orca", name: { en: "Sea life", vi: "Sinh vật biển", ko: "바다 생물", ja: "うみの いきもの" } },
  { id: "birds", picture: "ai/toucan", name: { en: "Birds", vi: "Chim", ko: "새", ja: "とり" } },
  { id: "toys", picture: "ai/teddybear", name: { en: "Toys", vi: "Đồ chơi", ko: "장난감", ja: "おもちゃ" } },
  { id: "careers", picture: "ai/baker", name: { en: "Careers", vi: "Nghề nghiệp", ko: "직업", ja: "しごと" } },
  { id: "sports", picture: "ai/soccer", name: { en: "Sports", vi: "Thể thao", ko: "스포츠", ja: "スポーツ" } },
  { id: "colors", picture: "purple", name: { en: "Colors", vi: "Màu sắc", ko: "색깔", ja: "いろ" } },
];
export const topicPath = (lang: Lang, id: string) => `${lang === "en" ? "" : `/${lang}`}/words/${id}`;
/** The page that lists the topics. */
export const HUB: Record<Lang, string> = { en: "/words", vi: "/vi/words", ko: "/ko/words", ja: "/ja/words" };
export const HUB_LINK: Record<Lang, string> = { en: "Words by topic", vi: "Từ theo chủ đề", ko: "주제별 단어", ja: "テーマ別の ことば" };
