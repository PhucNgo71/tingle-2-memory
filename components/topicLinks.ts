import type { Lang } from "./landingData";

/** The topics of the word pages, without their words, for the home page. */
export const TOPIC_LINKS: { id: string; picture: string; name: Record<Lang, string> }[] = [
  { id: "animals", picture: "panda", name: { en: "Animals", vi: "Con vật", ko: "동물", ja: "どうぶつ" } },
  { id: "food", picture: "sushi", name: { en: "Food", vi: "Đồ ăn", ko: "음식", ja: "たべもの" } },
  { id: "people", picture: "pilot", name: { en: "People", vi: "Con người", ko: "사람", ja: "ひと" } },
  { id: "body", picture: "arm", name: { en: "Body", vi: "Cơ thể", ko: "몸", ja: "からだ" } },
  { id: "clothes", picture: "hat", name: { en: "Clothes", vi: "Quần áo", ko: "옷", ja: "ふく" } },
  { id: "things", picture: "teapot", name: { en: "Things", vi: "Đồ vật", ko: "물건", ja: "もの" } },
  { id: "places", picture: "museum", name: { en: "Places", vi: "Nơi chốn", ko: "장소", ja: "ばしょ" } },
  { id: "nature", picture: "mountain", name: { en: "Nature", vi: "Thiên nhiên", ko: "자연", ja: "しぜん" } },
  { id: "space", picture: "earth", name: { en: "Space", vi: "Vũ trụ", ko: "우주", ja: "うちゅう" } },
  { id: "colors", picture: "purple", name: { en: "Colors", vi: "Màu sắc", ko: "색깔", ja: "いろ" } },
  { id: "numbers", picture: "zero", name: { en: "Numbers", vi: "Số đếm", ko: "숫자", ja: "すうじ" } },
  { id: "days", picture: "monday", name: { en: "Days", vi: "Ngày trong tuần", ko: "요일", ja: "ようび" } },
  { id: "months", picture: "january", name: { en: "Months", vi: "Tháng", ko: "달", ja: "つき" } },
];
export const topicPath = (lang: Lang, id: string) => `${lang === "en" ? "" : `/${lang}`}/words/${id}`;
/** The page that lists the topics. */
export const HUB: Record<Lang, string> = { en: "/words", vi: "/vi/words", ko: "/ko/words", ja: "/ja/words" };
export const HUB_LINK: Record<Lang, string> = { en: "Words by topic", vi: "Từ theo chủ đề", ko: "주제별 단어", ja: "テーマ別の ことば" };
