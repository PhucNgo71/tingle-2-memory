import plus from "../content/plus.json";
import type { Lang } from "./landingData";

/** The switch of Tingle Plus: see lib/plus.ts. */
export const PLUS_ON = plus.stage === "on";
/** The pages about Plus can be read on the live site. */
export const PLUS_PAGES = plus.stage !== "off";
export const PLUS_PAGE: Record<Lang, string> = { en: "/plus", vi: "/vi/plus", ko: "/ko/plus", ja: "/ja/plus" };

/** The few texts that the home page needs, apart from the rest so that it stays light. plans, levels and words replace its own while Plus is on sale. */
export const PLUS_HOME: Record<Lang, { price: string; terms: string; refunds: string; plans: string; levels: string; words: string; line: string; more: string }> = {
  en: { price: plus.price, terms: "Terms", refunds: "Refunds", plans: "Free to play, more with Plus", levels: "Easy and Medium levels in all 33 cities", words: "99 words at the Easy level, 165 at Medium", line: "Hard level and 666 more word cards", more: "See Tingle Plus" },
  vi: { price: plus.price.replace(".", ","), terms: "Điều khoản", refunds: "Hoàn tiền", plans: "Chơi miễn phí, học thêm với Plus", levels: "Cấp Dễ và cấp Vừa ở cả 33 thành phố", words: "99 từ ở cấp Dễ, 165 từ ở cấp Vừa", line: "Cấp Khó và thêm 666 thẻ từ vựng", more: "Xem Tingle Plus" },
  ko: { price: plus.price, terms: "이용약관", refunds: "환불", plans: "무료로 놀고, Plus로 더 배워요", levels: "33개 도시의 쉬움과 보통 레벨", words: "쉬움 단계 99단어, 보통 단계 165단어", line: "어려움 레벨과 단어 카드 666개 추가", more: "Tingle Plus 보기" },
  ja: { price: plus.price, terms: "利用規約", refunds: "返金", plans: "無料であそべて、Plusでもっと", levels: "33の街すべての「やさしい」と「ふつう」", words: "やさしいレベルで99語、ふつうレベルで165語", line: "「むずかしい」レベルと単語カード666枚", more: "Tingle Plusを見る" },
};
