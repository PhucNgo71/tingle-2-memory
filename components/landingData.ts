import totals from "../content/word-totals.json";

export type Lang = "en" | "vi" | "ko" | "ja";

type StampInfo = { city: string; country: string; word: string; voice: number; shape: number; ink: number; fact: string };

/** Words to spell in the puzzle. `voice` is the number of the file in public/map/voice. */
export const WORDS: (StampInfo & { tray: string })[] = [
  { word: "cat", tray: "tca", city: "Cairo", country: "Egypt", voice: 13, shape: 4, ink: 1, fact: "Cats were very special in ancient Egypt." },
  { word: "panda", tray: "dapna", city: "Beijing", country: "China", voice: 8, shape: 2, ink: 0, fact: "You can see giant pandas at Beijing Zoo." },
  { word: "pizza", tray: "zpazi", city: "Rome", country: "Italy", voice: 23, shape: 7, ink: 3, fact: "Pizza comes from Italy, and Rome loves it thin and crispy." },
  { word: "whale", tray: "lewha", city: "Perth", country: "Australia", voice: 4, shape: 1, ink: 2, fact: "Whales swim past Perth every year." },
];

/** Twelve of the 33 cities, with the word each one teaches first. */
export const CITIES: (StampInfo & { turn: number })[] = [
  { city: "Hanoi", country: "Vietnam", word: "pho", voice: 1, shape: 0, ink: 0, turn: -8, fact: "Pho is Hanoi’s famous noodle soup." },
  { city: "Seoul", country: "South Korea", word: "kimbap", voice: 25, shape: 2, ink: 3, turn: 6, fact: "Families in Seoul take kimbap on picnics." },
  { city: "Tokyo", country: "Japan", word: "sushi", voice: 7, shape: 2, ink: 2, turn: -5, fact: "Tokyo is famous for its sushi." },
  { city: "Sydney", country: "Australia", word: "singer", voice: 5, shape: 1, ink: 0, turn: 9, fact: "Singers perform at the Sydney Opera House." },
  { city: "Kathmandu", country: "Nepal", word: "mountain", voice: 10, shape: 3, ink: 2, turn: -7, fact: "Mount Everest, the highest mountain on Earth, is in Nepal." },
  { city: "Cairo", country: "Egypt", word: "cat", voice: 13, shape: 4, ink: 1, turn: 5, fact: "Cats were very special in ancient Egypt." },
  { city: "Nairobi", country: "Kenya", word: "giraffe", voice: 14, shape: 4, ink: 0, turn: -10, fact: "You can feed giraffes in Nairobi." },
  { city: "Cape Town", country: "South Africa", word: "penguin", voice: 15, shape: 4, ink: 3, turn: 7, fact: "Penguins live on a beach near Cape Town." },
  { city: "Lima", country: "Peru", word: "potato", voice: 18, shape: 5, ink: 1, turn: -4, fact: "Peru grows thousands of kinds of potato." },
  { city: "Mexico City", country: "Mexico", word: "taco", voice: 19, shape: 6, ink: 0, turn: 10, fact: "Tacos are a favorite food in Mexico City." },
  { city: "Paris", country: "France", word: "cheese", voice: 22, shape: 7, ink: 2, turn: -9, fact: "France makes hundreds of kinds of cheese." },
  { city: "Stockholm", country: "Sweden", word: "island", voice: 24, shape: 7, ink: 1, turn: 4, fact: "Stockholm is built on 14 islands." },
];

/** Films of the real games in public/home: a short clip and one still picture of each. */
export const SCREENS = ["jigsaw", "bubbles", "fish", "memory", "maze", "pack", "shadow", "hunt", "train", "story", "link", "swap", "sort", "missing", "wheel", "find", "order", "peek", "listen", "odd"];

/** The home page in each language. */
export const HOME: Record<Lang, string> = { en: "/", vi: "/vi", ko: "/ko", ja: "/ja" };

/** Things in the sky and the sea that say their name. `voice` is the number of the file in public/map/voice. */
export type Creature = "sun" | "cloud" | "plane" | "seagull" | "whale" | "dolphin" | "turtle" | "hello";
export const CREATURES: Record<Creature, { voice: number } & Record<Exclude<Lang, "en">, string>> = {
  sun: { voice: 2, vi: "mặt trời", ko: "해", ja: "たいよう" },
  seagull: { voice: 6, vi: "hải âu", ko: "갈매기", ja: "カモメ" },
  whale: { voice: 4, vi: "cá voi", ko: "고래", ja: "クジラ" },
  dolphin: { voice: 4, vi: "cá heo", ko: "돌고래", ja: "イルカ" },
  turtle: { voice: 1, vi: "rùa", ko: "거북이", ja: "カメ" },
  cloud: { voice: 26, vi: "đám mây", ko: "구름", ja: "くも" },
  plane: { voice: 26, vi: "máy bay", ko: "비행기", ja: "ひこうき" },
  hello: { voice: 26, vi: "xin chào", ko: "안녕", ja: "こんにちは" },
};

export type Plan = { name: string; line: string; items: string[] };

export type Copy = {
  title: string; slogan: string; lead: string; play: string; playShort: string; topicsTitle: string; topicsText: string; topicsAll: string; counts: string; cardsGo: string; calm: string; gains: string[]; progress: string; motionOn: string; motionOff: string; tryIt: string; another: string; pictureLabel: string; letter: string;
  /** Meaning of each puzzle sentence, with the word in brackets. Empty in English. */
  facts: string[]; cities: string[];
  stampTitle: string; stampText: string; stampHint: string;
  gamesTitle: string; gamesText: string; games: [string, string][]; prev: string; next: string;
  paperTitle: string; paperText: string; paperSoon: string; paperMore: string; paperLink: string; paperJoin: string; paperMix: string;
  plansTitle: string; free: Plan; wishTitle: string; wishText: string; wishHint: string; wishSend: string;
  parentsTitle: string; parents: [string, string][];
  endTitle: string; endText: string; cards: string;
};

/** How many words have a card, as every page says it: 1000+. Counted by scripts/word-topics.mjs. */
const K = String(Math.floor(totals.words / 1000) * 1000), N = `${K}+`, TOPICS = totals.topics;

export const COPY: Record<Lang, Copy> = {
  en: {
    title: "Learn English, one city at a time", slogan: "Learning new words in a new way",
    lead: "Tingle is a free game for kids aged 4 to 9. Spell a word, stamp your passport and fly to the next city.",
    play: "Play free", playShort: "Play", gains: [`Learn, play and review ${TOPICS} topics of cards`, "Hears, spells and understands every word", "Missed words come back until they stick"], progress: "See what your child has learned", topicsTitle: `${N} word cards by topic`, topicsText: "Topic by topic: learn the words, play, build sentences and review.", topicsAll: `See all ${TOPICS} topics`, counts: `33 cities · 20 games · ${N} word cards`, cardsGo: "Explore the word cards", calm: "Free for ages 4 to 9. No ads and no sign-up.", motionOn: "Turn on motion", motionOff: "Pause motion", tryIt: "Try it. Tap the letters to spell the word.", another: "Another word",
    pictureLabel: "A picture in puzzle pieces", letter: "Letter {x}", facts: ["", "", "", ""],
    cities: CITIES.map((c) => c.city),
    stampTitle: "Every city leaves a stamp", stampText: "There are 33 cities to visit, and each one teaches words that belong there. Finish its games and the stamp is yours.",
    stampHint: "Tap a city to stamp it and hear its word.",
    gamesTitle: "Mini games for recall", gamesText: "Every city has two of them, so each visit feels a little different.",
    games: [["Jigsaw", "Spell to fix the picture"], ["Bubble pop", "Pop letters in order"], ["Letter fishing", "Catch the letters in order"], ["Memory", "Match words and pictures"], ["Letter maze", "Fly from letter to letter"], ["Pack the bags", "Which city is it from?"], ["Shadows", "Guess what is in the dark"], ["Word hunt", "Find words in the letters"], ["Letter train", "Which letter comes first?"], ["City story", "Finish the sentence"], ["Connect the dots", "Join the letters in order"], ["Letter swap", "Swap blocks to fix the word"], ["Baskets", "Put each word where it belongs"], ["Missing letters", "Fill in the gaps"], ["Letter wheels", "Turn the wheels to make the word"], ["Find it", "Hear a word, tap its picture"], ["Build a sentence", "Put the words in order"], ["Peek", "Uncover and guess"], ["Listen and spell", "No picture, just your ears"], ["Odd one out", "Find the one that is different"]],
    prev: "Previous games", next: "More games",
    paperTitle: "The same puzzle, on paper", paperText: "We are making printed word cards that are cut like a jigsaw. Put the pieces together, and the picture and its word appear.",
    paperSoon: "Coming soon.", paperMore: "Sign up for news", paperLink: "Paper puzzles", paperJoin: "Put it together", paperMix: "Mix the pieces",
    plansTitle: "Enjoy it free now",
    free: { name: "Tingle Map", line: "For every child, for as long as they like", items: ["All three levels in all 33 cities", `${N} word cards with pictures and voices`, "All twenty games and a stamp from every city"] },
    wishTitle: "Which word should Tingle make next?", wishText: "If you like an animal or a word that is not here yet, leave us a comment. A grown-up can send it by email.", wishHint: "An animal or a word", wishSend: "Send to Tingle",
    parentsTitle: "For grown-ups",
    parents: [
      ["No sign-up", "Open the page and play. There is no app to install."],
      ["No ads and no chat", "The game has no links that lead children to other sites."],
      ["Nobody loses", "A wrong letter turns red, then the game gives a hint, so your child can try again. Missed words come back in a later city."],
      ["Three levels", "Easy has three words and shows the picture. Hard hides it and adds extra letters."],
      ["A real voice for every word", "Children hear each word and a sentence about the city."],
      ["Progress stays with you", "It is saved only on your own device. We do not track visits or location."],
    ],
    endTitle: "Where will your trip start?", endText: "Your child picks a nickname and the first city, from Hanoi to New York. We do not track where you are.",
    cards: "Word cards",
  },
  vi: {
    title: "Khám phá thế giới qua tiếng Anh", slogan: "Học từ mới theo cách mới",
    lead: "Tingle là trò chơi miễn phí cho bé 4–9 tuổi. Ghép chữ, đóng dấu hộ chiếu rồi bay tới thành phố tiếp theo.",
    play: "Chơi miễn phí", playShort: "Chơi", gains: [`Học, chơi và ôn lại thẻ từ theo ${TOPICS} chủ đề`, "Nghe, ghép chữ và hiểu nghĩa từng từ", "Từ chưa nhớ sẽ quay lại để bé ôn"], progress: "Xem tiến bộ của bé", topicsTitle: `${N} thẻ từ vựng theo chủ đề`, topicsText: "Theo từng chủ đề: học từ, chơi, ghép câu rồi ôn lại.", topicsAll: `Xem cả ${TOPICS} chủ đề`, counts: `33 thành phố · 20 trò chơi · ${N} thẻ từ vựng`, cardsGo: "Khám phá thẻ từ", calm: "Miễn phí cho bé 4 đến 9 tuổi. Không quảng cáo, không cần đăng ký.", motionOn: "Bật hình động", motionOff: "Dừng hình động", tryIt: "Thử nhé: chạm các chữ cái để ghép thành từ.", another: "Từ khác",
    pictureLabel: "Bức hình bị chia thành các mảnh ghép", letter: "Chữ {x}",
    facts: ["Ở Ai Cập cổ đại, [mèo] là loài vật rất đặc biệt.", "Bạn có thể gặp [gấu trúc] ở Sở thú Bắc Kinh.", "[Pizza] là món ăn của nước Ý, và người Rome thích đế thật mỏng, thật giòn.", "Năm nào [cá voi] cũng bơi ngang qua Perth."],
    cities: ["Hà Nội", "Seoul", "Tokyo", "Sydney", "Kathmandu", "Cairo", "Nairobi", "Cape Town", "Lima", "Mexico City", "Paris", "Stockholm"],
    stampTitle: "Mỗi thành phố một con dấu", stampText: "Có 33 thành phố để ghé thăm. Mỗi nơi dạy những từ gắn với chính nơi đó. Chơi xong các trò ở đó, bé nhận được con dấu.",
    stampHint: "Chạm vào một thành phố để đóng dấu và nghe từ tiếng Anh.",
    gamesTitle: "Trò chơi nhỏ giúp bé nhớ từ", gamesText: "Mỗi thành phố có hai trò, nên lần ghé nào cũng có điều mới.",
    games: [["Ghép hình", "Ghép chữ để sửa hình"], ["Bong bóng", "Chạm vỡ theo thứ tự"], ["Câu chữ", "Câu chữ theo đúng thứ tự"], ["Trí nhớ", "Ghép từ với hình"], ["Mê cung chữ", "Lái máy bay qua từng chữ"], ["Xếp hành lý", "Đến từ thành phố nào?"], ["Đoán bóng hình", "Đoán xem ai trong bóng tối"], ["Săn từ", "Tìm từ trong bảng chữ"], ["Tàu chữ cái", "Từ bắt đầu bằng chữ nào?"], ["Chuyện thành phố", "Hoàn thành câu"], ["Nối chấm", "Nối các chữ theo thứ tự"], ["Đổi chữ", "Đổi chỗ để đúng từ"], ["Phân loại vào giỏ", "Từ nào vào giỏ nấy"], ["Chữ bị thiếu", "Điền vào chỗ trống"], ["Vòng xoay chữ", "Xoay cho thành từ"], ["Tìm hình", "Nghe từ, chạm vào hình"], ["Xếp câu", "Đặt các từ đúng chỗ"], ["Nhìn trộm", "Mở dần rồi đoán"], ["Nghe rồi ghép", "Không có hình, chỉ nghe thôi"], ["Khác loại", "Tìm hình không cùng nhóm"]],
    prev: "Trò trước", next: "Trò tiếp theo",
    paperTitle: "Thẻ ghép hình bằng giấy", paperText: "Chúng tôi đang làm những tấm thẻ từ vựng in giấy, cắt thành mảnh như bộ xếp hình. Ghép các mảnh lại, bức hình và từ tiếng Anh sẽ hiện ra.",
    paperSoon: "Sắp ra mắt.", paperMore: "Đăng ký nhận tin", paperLink: "Thẻ ghép hình bằng giấy", paperJoin: "Ghép lại", paperMix: "Trộn mảnh",
    plansTitle: "Chơi miễn phí ngay",
    free: { name: "Tingle Map", line: "Cho mọi bé, chơi bao lâu tùy thích", items: ["Cả ba cấp độ ở 33 thành phố", `${N} thẻ từ vựng có hình và giọng đọc`, "Đủ hai mươi trò chơi và con dấu của mọi thành phố"] },
    wishTitle: "Bạn muốn Tingle làm thêm từ nào?", wishText: "Nếu bạn thích con vật hoặc từ nào chưa có ở đây, hãy để lại lời nhắn nhé. Nhờ người lớn gửi giúp qua email.", wishHint: "Con vật hoặc từ bạn thích", wishSend: "Gửi cho Tingle",
    parentsTitle: "Dành cho phụ huynh",
    parents: [
      ["Không cần đăng ký", "Mở trang là chơi được. Không phải cài ứng dụng."],
      ["Không quảng cáo, không trò chuyện", "Trong trò chơi không có liên kết dẫn bé sang trang khác."],
      ["Không bé nào bị thua", "Chọn sai, chữ đỏ lên rồi trò chơi gợi ý dần để bé thử lại. Từ chưa nhớ sẽ gặp lại ở thành phố sau."],
      ["Ba cấp độ", "Dễ có ba từ kèm hình. Khó thì giấu hình và thêm chữ gây nhiễu."],
      ["Từ nào cũng có tiếng đọc", "Bé nghe từng từ và một câu tiếng Anh về thành phố đó."],
      ["Tiến độ ở lại với bạn", "Chỉ lưu trên chính thiết bị của bạn. Chúng tôi không theo dõi lượt truy cập hay vị trí."],
    ],
    endTitle: "Bạn muốn bắt đầu ở đâu?", endText: "Bé tự đặt biệt danh và chọn thành phố đầu tiên, từ Hà Nội tới New York. Chúng tôi không theo dõi vị trí.",
    cards: "Thẻ từ vựng",
  },
  ko: {
    title: "도시를 여행하며 영어 단어를 배워요", slogan: "새로운 단어를 새로운 방법으로",
    lead: "Tingle은 4~9세 아이를 위한 무료 게임이에요. 단어를 만들고, 여권에 도장을 찍고, 다음 도시로 날아가요.",
    play: "무료로 놀기", playShort: "놀기", gains: [`${TOPICS}개 주제의 카드로 배우고, 놀고, 복습해요`, "단어마다 듣고, 만들고, 뜻을 익혀요", "틀린 단어는 다시 나와 복습해요"], progress: "아이의 학습 기록 보기", topicsTitle: `주제별 단어 카드 ${K}개 이상`, topicsText: "주제별로 단어를 배우고, 놀고, 문장을 만들고, 복습해요.", topicsAll: `${TOPICS}개 주제 모두 보기`, counts: `도시 33곳 · 게임 20가지 · 단어 카드 ${K}개 이상`, cardsGo: "단어 카드 보기", calm: "4~9세 아이에게 무료예요. 광고와 회원가입이 없어요.", motionOn: "움직임 켜기", motionOff: "움직임 끄기", tryIt: "글자를 순서대로 눌러 단어를 만들어 보세요.", another: "다른 단어",
    pictureLabel: "퍼즐 조각으로 나뉜 그림", letter: "글자 {x}",
    facts: ["고대 이집트에서 [고양이]는 아주 특별했어요.", "베이징 동물원에서는 [판다]를 볼 수 있어요.", "[피자]는 이탈리아 음식이에요. 로마에서는 얇고 바삭하게 즐겨요.", "해마다 [고래]가 퍼스 앞바다를 지나가요."],
    cities: ["하노이", "서울", "도쿄", "시드니", "카트만두", "카이로", "나이로비", "케이프타운", "리마", "멕시코시티", "파리", "스톡홀름"],
    stampTitle: "도시마다 도장이 하나씩", stampText: "33개 도시에서 그곳과 어울리는 단어를 배워요. 도시의 게임을 마치면 도장을 받아요.",
    stampHint: "도시를 누르면 도장이 찍히고 단어가 들려요.",
    gamesTitle: "단어가 기억나는 미니 게임", gamesText: "도시마다 게임이 두 개씩 있어서 갈 때마다 새로워요.",
    games: [["그림 퍼즐", "글자를 맞춰 그림 완성"], ["방울 터뜨리기", "순서대로 글자 터뜨리기"], ["글자 낚시", "순서대로 글자 낚기"], ["기억 카드", "단어와 그림 짝 맞추기"], ["글자 미로", "비행기로 글자 따라가기"], ["가방 싸기", "어느 도시에서 왔을까?"], ["그림자 맞히기", "어둠 속 그림 맞히기"], ["단어 찾기", "글자 속 단어 찾기"], ["글자 기차", "첫 글자는 무엇일까?"], ["도시 이야기", "문장 완성하기"], ["점 잇기", "글자를 순서대로 잇기"], ["글자 바꾸기", "블록을 바꿔 단어 완성"], ["바구니에 담기", "알맞은 바구니에 넣기"], ["빠진 글자", "빈칸 채우기"], ["글자 돌리기", "돌려서 단어 만들기"], ["그림 찾기", "듣고 그림 누르기"], ["문장 만들기", "단어를 차례대로 놓기"], ["살짝 보기", "조금씩 열어 맞히기"], ["듣고 맞추기", "그림 없이 귀로만"], ["다른 하나 찾기", "혼자 다른 그림 찾기"]],
    prev: "이전 게임", next: "다음 게임",
    paperTitle: "같은 퍼즐을 종이 카드로도", paperText: "직소 퍼즐처럼 조각난 단어 카드를 만들고 있어요. 조각을 맞추면 그림과 단어가 나타나요.",
    paperSoon: "곧 만나요.", paperMore: "소식 받기", paperLink: "종이 퍼즐", paperJoin: "조각 맞추기", paperMix: "다시 섞기",
    plansTitle: "지금 무료로 즐겨요",
    free: { name: "Tingle Map", line: "모든 아이가 원하는 만큼", items: ["33개 도시의 세 가지 레벨 모두", `그림과 음성이 있는 단어 카드 ${K}개 이상`, "게임 20가지와 모든 도시의 도장"] },
    wishTitle: "다음에는 어떤 단어를 만들까요?", wishText: "아직 여기 없는 동물이나 단어가 있다면 의견을 남겨 주세요. 어른이 이메일로 보내 주면 돼요.", wishHint: "좋아하는 동물이나 단어", wishSend: "Tingle에 보내기",
    parentsTitle: "보호자께",
    parents: [
      ["회원가입 없음", "페이지를 열면 바로 놀 수 있어요. 앱을 설치하지 않아도 돼요."],
      ["광고와 채팅 없음", "게임 안에는 다른 사이트로 가는 링크가 없어요."],
      ["지는 아이가 없어요", "틀린 글자는 빨갛게 바뀌고, 다시 해 볼 수 있게 힌트를 줘요. 놓친 단어는 다음 도시에서 다시 나와요."],
      ["세 가지 레벨", "쉬움은 단어 3개와 그림이 함께 나와요. 어려움은 그림을 숨기고 글자를 더 섞어요."],
      ["모든 단어를 소리로", "단어와 도시 이야기를 영어로 들려줘요."],
      ["기록은 내 기기에만", "진행 상황은 사용 중인 기기에만 저장돼요. 방문이나 위치를 추적하지 않아요."],
    ],
    endTitle: "어디에서 시작할까요?", endText: "아이가 별명을 짓고 하노이부터 뉴욕까지 첫 도시를 직접 골라요. 위치는 추적하지 않아요.",
    cards: "단어 카드",
  },
  ja: {
    title: "まちを めぐって、えいごを おぼえよう", slogan: "あたらしい ことばを、あたらしい まなびかたで",
    lead: "Tingle は 4〜9さいの こどもの ための むりょうゲームです。ことばを つくって、パスポートに スタンプを おして、つぎの まちへ とんでいこう。",
    play: "むりょうで あそぶ", playShort: "あそぶ", gains: [`${TOPICS}テーマのカードで、まなぶ・あそぶ・ふくしゅう`, "聞いて、つづって、意味がわかる", "まちがえた単語は、また出てきて復習"], progress: "学習の記録を見る", topicsTitle: `テーマべつの ことばカード ${K}まい いじょう`, topicsText: "テーマごとに、ことばを まなんで、あそんで、ぶんを つくって、ふくしゅう。", topicsAll: `${TOPICS}テーマを ぜんぶ みる`, counts: `33の街 · 20のゲーム · ことばカード${K}枚以上`, cardsGo: "ことばカードを みる", calm: "4〜9さい むけ、むりょう。こうこくも とうろくも ありません。", motionOn: "うごきを つける", motionOff: "うごきを とめる", tryIt: "もじを じゅんばんに おして、ことばを つくってみよう。", another: "べつの ことば",
    pictureLabel: "パズルの ピースに わかれた え", letter: "もじ {x}",
    facts: ["おおむかしの エジプトで、[ネコ]は とても とくべつでした。", "ペキンの どうぶつえんでは、[パンダ]に あえます。", "[ピザ]は イタリアの たべものです。ローマでは うすくて パリパリが にんきです。", "まいとし、[クジラ]が パースの うみを とおります。"],
    cities: ["ハノイ", "ソウル", "とうきょう", "シドニー", "カトマンズ", "カイロ", "ナイロビ", "ケープタウン", "リマ", "メキシコシティ", "パリ", "ストックホルム"],
    stampTitle: "まちごとに スタンプが ひとつ", stampText: "33の まちで、その まちに ぴったりの ことばを おぼえます。まちの ゲームを クリアすると、スタンプが もらえます。",
    stampHint: "まちを おすと、スタンプが おされて ことばが きこえるよ。",
    gamesTitle: "ことばを おぼえる ミニゲーム", gamesText: "まちごとに ゲームが 2つ。いくたびに ちがう あそびが まっています。",
    games: [["ジグソー", "もじを ならべて えを かんせい"], ["あわ わり", "じゅんばんに もじを わる"], ["もじ つり", "じゅんばんに もじを つる"], ["しんけいすいじゃく", "ことばと えの ペアさがし"], ["もじ めいろ", "ひこうきで もじを たどる"], ["かばんづめ", "どの まちの ものかな？"], ["かげ あてクイズ", "くらやみの えを あてる"], ["ことば さがし", "もじの なかから さがす"], ["もじ れっしゃ", "さいしょの もじは なに？"], ["まちの おはなし", "ぶんを かんせい"], ["てんつなぎ", "もじを じゅんばんに つなぐ"], ["もじ いれかえ", "ブロックを いれかえて ことばに"], ["かごに いれよう", "なかまの かごに いれる"], ["ぬけた もじ", "あいている ところを うめる"], ["もじ くるくる", "まわして ことばに する"], ["えを さがせ", "きいて えを えらぶ"], ["ぶんを つくろう", "ことばを じゅんに ならべる"], ["ちらっと クイズ", "すこしずつ あけて あてる"], ["きいて つくろう", "えは なし、みみだけで"], ["なかま はずれ", "ひとつだけ ちがう えを さがす"]],
    prev: "まえの ゲーム", next: "つぎの ゲーム",
    paperTitle: "おなじ パズルを、かみの カードで", paperText: "ジグソーパズルのように きりわけた、ことばカードを つくっています。ピースを あわせると、えと ことばが あらわれます。",
    paperSoon: "もうすぐ とうじょう。", paperMore: "お知らせを うけとる", paperLink: "かみの パズル", paperJoin: "ピースを あわせる", paperMix: "もういちど まぜる",
    plansTitle: "いますぐ むりょうで たのしもう",
    free: { name: "Tingle Map", line: "どの子も、好きなだけ", items: ["33の街で3つのレベルすべて", `絵と音声つきの単語カード${K}枚以上`, "20のゲームと、すべての街のスタンプ"] },
    wishTitle: "つぎは どんな ことばが いい？", wishText: "まだ ない どうぶつや ことばで すきな ものが あれば、コメントを のこしてね。おとなの ひとに メールで おくって もらおう。", wishHint: "すきな どうぶつや ことば", wishSend: "Tingleに おくる",
    parentsTitle: "保護者の方へ",
    parents: [
      ["会員登録なし", "ページを開けばすぐに遊べます。アプリのインストールも不要です。"],
      ["広告もチャットもなし", "ゲームの中に、ほかのサイトへのリンクはありません。"],
      ["負ける子はいません", "まちがえた文字は赤くなり、もう一度ためせるようにヒントが出ます。覚えきれなかった単語は、あとの街でまた出てきます。"],
      ["3つのレベル", "「やさしい」は単語3つと絵つき。「むずかしい」は絵をかくし、よぶんな文字が増えます。"],
      ["すべての単語に音声", "単語と、その街についての文を英語で聞けます。"],
      ["記録は端末の中だけ", "進み具合は、お使いの端末にだけ保存されます。訪問や位置は追跡しません。"],
    ],
    endTitle: "どこから はじめる？", endText: "ニックネームと さいしょの まちは、おこさまが えらびます。ハノイから ニューヨークまで。位置は 追跡しません。",
    cards: "ことばカード",
  },
};
