import type { Metadata } from "next";
import { COPY, HOME, type Lang } from "../components/landingData";

/** Titles use the words that parents search for; the page itself keeps its own headline. */
const SEARCH: Record<Lang, [title: string, description: string]> = {
  en: ["Free English word games for kids | Tingle", "Kids learn English words by spelling them in ten small games. 25 cities, pictures, clear voices and passport stamps. Free, with no ads and no sign-up."],
  vi: ["Game học tiếng Anh cho bé 4–9 tuổi, miễn phí | Tingle", "Bé học từ vựng tiếng Anh qua mười trò chơi ghép chữ ở 25 thành phố, có hình, nghĩa tiếng Việt và tiếng đọc. Chơi ngay trên web, không quảng cáo, không cần đăng ký."],
  ko: ["무료 어린이 영어 단어 게임 | Tingle", "25개 도시를 여행하며 열 가지 작은 게임으로 영어 단어를 배워요. 그림과 뜻, 발음이 있어요. 무료이고 광고와 회원가입이 없어요."],
  ja: ["無料の子ども英語ゲーム、英単語を楽しく | Tingle", "25の街をめぐり、10種類の小さなゲームで英単語をおぼえます。絵と意味、音声つき。無料で、広告も登録もありません。"],
};

/** Title, description and links to the other languages, so that search engines show each reader the right page. */
export const homeMeta = (lang: Lang): Metadata => {
  const [title, description] = SEARCH[lang];
  return {
    title, description,
    alternates: { canonical: HOME[lang], languages: { ...HOME, "x-default": "/" } },
    openGraph: { siteName: "Tingle", type: "website", url: HOME[lang], title, description, images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  };
};

/** What the site is, in the form that search engines read. Only what the page itself says. */
export const homeData = (lang: Lang) => JSON.stringify([
  { "@context": "https://schema.org", "@type": "WebSite", name: "Tingle", url: "https://tingle.digital/", inLanguage: Object.keys(HOME) },
  { "@context": "https://schema.org", "@type": ["VideoGame", "WebApplication"], name: "Tingle Map", url: "https://tingle.digital/map", description: COPY[lang].lead, image: "https://tingle.digital/map/share.jpg", inLanguage: Object.keys(HOME), applicationCategory: "EducationalApplication", operatingSystem: "Any", gamePlatform: "Web browser", isAccessibleForFree: true, offers: { "@type": "Offer", price: 0, priceCurrency: "USD" } },
]).replace(/</g, "\\u003c");
