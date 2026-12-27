export type Lang = "en" | "vi" | "ko" | "ja";

type StampInfo = { city: string; country: string; word: string; voice: number; shape: number; ink: number; fact: string };

/** Words to spell in the puzzle. `voice` is the number of the file in public/map/voice. */
export const WORDS: (StampInfo & { tray: string })[] = [
  { word: "cat", tray: "tca", city: "Cairo", country: "Egypt", voice: 13, shape: 4, ink: 1, fact: "Cats were very special in ancient Egypt." },
  { word: "panda", tray: "dapna", city: "Beijing", country: "China", voice: 8, shape: 2, ink: 0, fact: "You can see giant pandas at Beijing Zoo." },
  { word: "pizza", tray: "zpazi", city: "New York", country: "United States", voice: 21, shape: 6, ink: 3, fact: "New York is famous for big slices of pizza." },
  { word: "whale", tray: "lewha", city: "Perth", country: "Australia", voice: 4, shape: 1, ink: 2, fact: "Whales swim past Perth every year." },
];

/** Twelve of the 25 cities, with the word each one teaches first. */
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
export const SCREENS = ["jigsaw", "bubbles", "memory", "pack", "hunt", "story", "swap", "missing", "find", "peek"];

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
  title: string; lead: string; play: string; playShort: string; topicsTitle: string; gains: string[]; progress: string; motionOn: string; motionOff: string; tryIt: string; another: string; pictureLabel: string; letter: string;
  /** Meaning of each puzzle sentence, with the word in brackets. Empty in English. */
  facts: string[]; cities: string[];
  stampTitle: string; stampText: string; stampHint: string;
  gamesTitle: string; gamesText: string; games: [string, string][]; prev: string; next: string;
  paperTitle: string; paperText: string; paperSoon: string; paperMore: string; paperLink: string; paperJoin: string; paperMix: string;
  plansTitle: string; free: Plan; plus: Plan; plusNote: string;
  parentsTitle: string; parents: [string, string][];
  endTitle: string; endText: string; cards: string;
};

export const COPY: Record<Lang, Copy> = {
  en: {
    title: "Learn English, one city at a time",
    lead: "Tingle is a free game for kids aged 4 to 9. Spell a word, stamp your passport and fly to the next city.",
    play: "Play free", playShort: "Play", gains: ["75 words at the Easy level, 125 in all three", "Hears, spells and understands every word", "Missed words come back until they stick"], progress: "See what your child has learned", topicsTitle: "339 words by topic", motionOn: "Turn on motion", motionOff: "Pause motion", tryIt: "Try it. Tap the letters to spell the word.", another: "Another word",
    pictureLabel: "A picture in puzzle pieces", letter: "Letter {x}", facts: ["", "", "", ""],
    cities: CITIES.map((c) => c.city),
    stampTitle: "Every city leaves a stamp", stampText: "There are 25 cities to visit, and each one teaches words that belong there. Finish its games and the stamp is yours.",
    stampHint: "Tap a city to stamp it and hear its word.",
    gamesTitle: "Ten small games", gamesText: "Every city has two of them, so each visit feels a little different.",
    games: [["Jigsaw", "Spell to fix the picture"], ["Bubble pop", "Pop letters in order"], ["Memory", "Match words and pictures"], ["Pack the bags", "Which city is it from?"], ["Word hunt", "Find words in the letters"], ["City story", "Finish the sentence"], ["Letter swap", "Swap blocks to fix the word"], ["Missing letters", "Fill in the gaps"], ["Find it", "Hear a word, tap its picture"], ["Peek", "Uncover and guess"]],
    prev: "Previous games", next: "More games",
    paperTitle: "The same puzzle, on paper", paperText: "We are making printed word cards that are cut like a jigsaw. Put the pieces together, and the picture and its word appear.",
    paperSoon: "Not on sale yet.", paperMore: "How to get one", paperLink: "Paper puzzles", paperJoin: "Put it together", paperMix: "Mix the pieces",
    plansTitle: "Play for free, go further with Plus",
    free: { name: "Free", line: "For every child, for as long as they like", items: ["The Easy level in all 25 cities", "Three words in every city, with pictures and voices", "All ten games and a stamp from every city"] },
    plus: { name: "Tingle Plus", line: "For children who want a challenge", items: ["The Medium and Hard levels in all 25 cities", "Five words in every city, extra letters and hidden pictures", "More word cards as we add them"] },
    plusNote: "Planned price: 3.99 USD, not a monthly fee. Nothing to pay for now: the harder levels are free to try.",
    parentsTitle: "For grown-ups",
    parents: [
      ["No sign-up", "Open the page and play. There is no app to install."],
      ["No ads and no chat", "The game has no links that lead children to other sites."],
      ["Nobody loses", "A wrong letter wobbles and waits. Missed words come back in a later city."],
      ["Three levels", "Easy has three words and shows the picture. Hard hides it and adds extra letters."],
      ["A real voice for every word", "Children hear each word and a sentence about the city."],
      ["Progress stays with you", "It is saved only on your own device. We count page visits, never names."],
    ],
    endTitle: "Your first city is close to home", endText: "The trip starts in the city nearest to you. We use your time zone and never ask for your location.",
    cards: "Word cards",
  },
  vi: {
    title: "Học tiếng Anh qua từng thành phố",
    lead: "Tingle là trò chơi miễn phí cho bé 4–9 tuổi. Ghép chữ, đóng dấu hộ chiếu rồi bay tới thành phố tiếp theo.",
    play: "Chơi miễn phí", playShort: "Chơi", gains: ["75 từ ở cấp Dễ, 125 từ khi chơi cả ba cấp", "Nghe, ghép chữ và hiểu nghĩa từng từ", "Từ chưa nhớ sẽ quay lại để bé ôn"], progress: "Xem tiến bộ của bé", topicsTitle: "339 từ vựng theo chủ đề", motionOn: "Bật hình động", motionOff: "Dừng hình động", tryIt: "Thử nhé: chạm các chữ cái để ghép thành từ.", another: "Từ khác",
    pictureLabel: "Bức hình bị chia thành các mảnh ghép", letter: "Chữ {x}",
    facts: ["Ở Ai Cập cổ đại, [mèo] là loài vật rất đặc biệt.", "Bạn có thể gặp [gấu trúc] ở Sở thú Bắc Kinh.", "New York nổi tiếng với những miếng [pizza] thật to.", "Năm nào [cá voi] cũng bơi ngang qua Perth."],
    cities: ["Hà Nội", "Seoul", "Tokyo", "Sydney", "Kathmandu", "Cairo", "Nairobi", "Cape Town", "Lima", "Mexico City", "Paris", "Stockholm"],
    stampTitle: "Mỗi thành phố một con dấu", stampText: "Có 25 thành phố để ghé thăm. Mỗi nơi dạy những từ gắn với chính nơi đó. Chơi xong các trò ở đó, bé nhận được con dấu.",
    stampHint: "Chạm vào một thành phố để đóng dấu và nghe từ tiếng Anh.",
    gamesTitle: "Mười trò chơi nhỏ", gamesText: "Mỗi thành phố có hai trò, nên lần ghé nào cũng có điều mới.",
    games: [["Ghép hình", "Ghép chữ để sửa hình"], ["Bong bóng", "Chạm vỡ theo thứ tự"], ["Trí nhớ", "Ghép từ với hình"], ["Xếp hành lý", "Đến từ thành phố nào?"], ["Săn từ", "Tìm từ trong bảng chữ"], ["Chuyện thành phố", "Hoàn thành câu"], ["Đổi chữ", "Đổi chỗ để đúng từ"], ["Chữ bị thiếu", "Điền vào chỗ trống"], ["Tìm hình", "Nghe từ, chạm vào hình"], ["Nhìn trộm", "Mở dần rồi đoán"]],
    prev: "Trò trước", next: "Trò tiếp theo",
    paperTitle: "Thẻ ghép hình bằng giấy", paperText: "Chúng tôi đang làm những tấm thẻ từ vựng in giấy, cắt thành mảnh như bộ xếp hình. Ghép các mảnh lại, bức hình và từ tiếng Anh sẽ hiện ra.",
    paperSoon: "Chưa mở bán.", paperMore: "Xem cách đặt trước", paperLink: "Thẻ ghép hình bằng giấy", paperJoin: "Ghép lại", paperMix: "Trộn mảnh",
    plansTitle: "Chơi miễn phí, muốn khó hơn đã có Plus",
    free: { name: "Miễn phí", line: "Cho mọi bé, chơi bao lâu tùy thích", items: ["Cấp Dễ ở cả 25 thành phố", "Ba từ ở mỗi thành phố, có hình và tiếng đọc", "Đủ mười trò chơi và con dấu của mọi thành phố"] },
    plus: { name: "Tingle Plus", line: "Cho bé thích thử thách", items: ["Cấp Vừa và Khó ở cả 25 thành phố", "Năm từ ở mỗi thành phố, thêm chữ gây nhiễu, giấu hình", "Thêm thẻ từ mới mỗi khi chúng tôi làm xong"] },
    plusNote: "Giá dự kiến 3,99 USD, không thu theo tháng. Hiện chưa thu tiền: bé chơi thử các cấp khó miễn phí.",
    parentsTitle: "Dành cho phụ huynh",
    parents: [
      ["Không cần đăng ký", "Mở trang là chơi được. Không phải cài ứng dụng."],
      ["Không quảng cáo, không trò chuyện", "Trong trò chơi không có liên kết dẫn bé sang trang khác."],
      ["Không bé nào bị thua", "Chọn sai, chữ chỉ lắc nhẹ rồi chờ bé thử lại. Từ chưa nhớ sẽ gặp lại ở thành phố sau."],
      ["Ba cấp độ", "Dễ có ba từ kèm hình. Khó thì giấu hình và thêm chữ gây nhiễu."],
      ["Từ nào cũng có tiếng đọc", "Bé nghe từng từ và một câu tiếng Anh về thành phố đó."],
      ["Tiến độ ở lại với bạn", "Chỉ lưu trên chính thiết bị của bạn. Chúng tôi chỉ đếm lượt mở trang, không lấy tên bé."],
    ],
    endTitle: "Thành phố đầu tiên ở ngay gần nhà", endText: "Chuyến đi bắt đầu từ thành phố gần bạn nhất. Chúng tôi chỉ dùng múi giờ của máy và không hỏi vị trí.",
    cards: "Thẻ từ vựng",
  },
  ko: {
    title: "도시를 여행하며 영어 단어를 배워요",
    lead: "Tingle은 4~9세 아이를 위한 무료 게임이에요. 단어를 만들고, 여권에 도장을 찍고, 다음 도시로 날아가요.",
    play: "무료로 놀기", playShort: "놀기", gains: ["쉬움 단계 75단어, 세 단계 모두 125단어", "단어마다 듣고, 만들고, 뜻을 익혀요", "틀린 단어는 다시 나와 복습해요"], progress: "아이의 학습 기록 보기", topicsTitle: "주제별 영어 단어 339개", motionOn: "움직임 켜기", motionOff: "움직임 끄기", tryIt: "글자를 순서대로 눌러 단어를 만들어 보세요.", another: "다른 단어",
    pictureLabel: "퍼즐 조각으로 나뉜 그림", letter: "글자 {x}",
    facts: ["고대 이집트에서 [고양이]는 아주 특별했어요.", "베이징 동물원에서는 [판다]를 볼 수 있어요.", "뉴욕은 커다란 조각 [피자]로 유명해요.", "해마다 [고래]가 퍼스 앞바다를 지나가요."],
    cities: ["하노이", "서울", "도쿄", "시드니", "카트만두", "카이로", "나이로비", "케이프타운", "리마", "멕시코시티", "파리", "스톡홀름"],
    stampTitle: "도시마다 도장이 하나씩", stampText: "25개 도시에서 그곳과 어울리는 단어를 배워요. 도시의 게임을 마치면 도장을 받아요.",
    stampHint: "도시를 누르면 도장이 찍히고 단어가 들려요.",
    gamesTitle: "작은 게임 10가지", gamesText: "도시마다 게임이 두 개씩 있어서 갈 때마다 새로워요.",
    games: [["그림 퍼즐", "글자를 맞춰 그림 완성"], ["방울 터뜨리기", "순서대로 글자 터뜨리기"], ["기억 카드", "단어와 그림 짝 맞추기"], ["가방 싸기", "어느 도시에서 왔을까?"], ["단어 찾기", "글자 속 단어 찾기"], ["도시 이야기", "문장 완성하기"], ["글자 바꾸기", "블록을 바꿔 단어 완성"], ["빠진 글자", "빈칸 채우기"], ["그림 찾기", "듣고 그림 누르기"], ["살짝 보기", "조금씩 열어 맞히기"]],
    prev: "이전 게임", next: "다음 게임",
    paperTitle: "같은 퍼즐을 종이 카드로도", paperText: "직소 퍼즐처럼 조각난 단어 카드를 만들고 있어요. 조각을 맞추면 그림과 단어가 나타나요.",
    paperSoon: "아직 판매하지 않아요.", paperMore: "신청 방법 보기", paperLink: "종이 퍼즐", paperJoin: "조각 맞추기", paperMix: "다시 섞기",
    plansTitle: "무료로 놀고, 더 어려운 건 Plus로",
    free: { name: "무료", line: "모든 아이가 원하는 만큼", items: ["25개 도시의 쉬움 레벨", "도시마다 단어 3개, 그림과 음성 포함", "게임 10가지와 모든 도시의 도장"] },
    plus: { name: "Tingle Plus", line: "도전을 좋아하는 아이에게", items: ["25개 도시의 보통·어려움 레벨", "도시마다 단어 5개, 섞인 글자와 숨은 그림", "새로 만드는 단어 카드 추가"] },
    plusNote: "예정 가격은 3.99 USD이고 매달 내는 요금이 아니에요. 지금은 돈을 받지 않으며, 어려운 레벨도 무료로 해 볼 수 있어요.",
    parentsTitle: "보호자께",
    parents: [
      ["회원가입 없음", "페이지를 열면 바로 놀 수 있어요. 앱을 설치하지 않아도 돼요."],
      ["광고와 채팅 없음", "게임 안에는 다른 사이트로 가는 링크가 없어요."],
      ["지는 아이가 없어요", "틀린 글자는 살짝 흔들리고 기다려 줘요. 놓친 단어는 다음 도시에서 다시 나와요."],
      ["세 가지 레벨", "쉬움은 단어 3개와 그림이 함께 나와요. 어려움은 그림을 숨기고 글자를 더 섞어요."],
      ["모든 단어를 소리로", "단어와 도시 이야기를 영어로 들려줘요."],
      ["기록은 내 기기에만", "진행 상황은 사용 중인 기기에만 저장돼요. 저희는 페이지 방문 수만 세고 이름은 받지 않아요."],
    ],
    endTitle: "첫 도시는 집에서 가까운 곳", endText: "가장 가까운 도시에서 여행을 시작해요. 기기의 시간대만 사용하고 위치 정보는 묻지 않아요.",
    cards: "단어 카드",
  },
  ja: {
    title: "まちを めぐって、えいごを おぼえよう",
    lead: "Tingle は 4〜9さいの こどもの ための むりょうゲームです。ことばを つくって、パスポートに スタンプを おして、つぎの まちへ とんでいこう。",
    play: "むりょうで あそぶ", playShort: "あそぶ", gains: ["かんたんレベルで75語、3つのレベルで125語", "聞いて、つづって、意味がわかる", "まちがえた単語は、また出てきて復習"], progress: "学習の記録を見る", topicsTitle: "テーマべつの ことば 339", motionOn: "うごきを つける", motionOff: "うごきを とめる", tryIt: "もじを じゅんばんに おして、ことばを つくってみよう。", another: "べつの ことば",
    pictureLabel: "パズルの ピースに わかれた え", letter: "もじ {x}",
    facts: ["おおむかしの エジプトで、[ネコ]は とても とくべつでした。", "ペキンの どうぶつえんでは、[パンダ]に あえます。", "ニューヨークは、おおきな [ピザ]で ゆうめいです。", "まいとし、[クジラ]が パースの うみを とおります。"],
    cities: ["ハノイ", "ソウル", "とうきょう", "シドニー", "カトマンズ", "カイロ", "ナイロビ", "ケープタウン", "リマ", "メキシコシティ", "パリ", "ストックホルム"],
    stampTitle: "まちごとに スタンプが ひとつ", stampText: "25の まちで、その まちに ぴったりの ことばを おぼえます。まちの ゲームを クリアすると、スタンプが もらえます。",
    stampHint: "まちを おすと、スタンプが おされて ことばが きこえるよ。",
    gamesTitle: "10この ちいさな ゲーム", gamesText: "まちごとに ゲームが 2つ。いくたびに ちがう あそびが まっています。",
    games: [["ジグソー", "もじを ならべて えを かんせい"], ["あわ わり", "じゅんばんに もじを わる"], ["しんけいすいじゃく", "ことばと えの ペアさがし"], ["かばんづめ", "どの まちの ものかな？"], ["ことば さがし", "もじの なかから さがす"], ["まちの おはなし", "ぶんを かんせい"], ["もじ いれかえ", "ブロックを いれかえて ことばに"], ["ぬけた もじ", "あいている ところを うめる"], ["えを さがせ", "きいて えを えらぶ"], ["ちらっと クイズ", "すこしずつ あけて あてる"]],
    prev: "まえの ゲーム", next: "つぎの ゲーム",
    paperTitle: "おなじ パズルを、かみの カードで", paperText: "ジグソーパズルのように きりわけた、ことばカードを つくっています。ピースを あわせると、えと ことばが あらわれます。",
    paperSoon: "まだ はんばいは していません。", paperMore: "もうしこみの しかた", paperLink: "かみの パズル", paperJoin: "ピースを あわせる", paperMix: "もういちど まぜる",
    plansTitle: "むりょうで あそんで、もっと むずかしくは Plus",
    free: { name: "無料", line: "どの子も、好きなだけ", items: ["25の街すべての「やさしい」", "街ごとに単語3つ、絵と音声つき", "10のゲームと、すべての街のスタンプ"] },
    plus: { name: "Tingle Plus", line: "もっと挑戦したい子に", items: ["25の街すべての「ふつう」と「むずかしい」", "街ごとに単語5つ、よぶんな文字とかくれた絵", "新しい単語カードを順次追加"] },
    plusNote: "予定価格は3.99 USDで、毎月の料金ではありません。いまは料金をいただいていません。むずかしいレベルも無料でためせます。",
    parentsTitle: "保護者の方へ",
    parents: [
      ["会員登録なし", "ページを開けばすぐに遊べます。アプリのインストールも不要です。"],
      ["広告もチャットもなし", "ゲームの中に、ほかのサイトへのリンクはありません。"],
      ["負ける子はいません", "まちがえた文字は少しゆれて待ってくれます。覚えきれなかった単語は、あとの街でまた出てきます。"],
      ["3つのレベル", "「やさしい」は単語3つと絵つき。「むずかしい」は絵をかくし、よぶんな文字が増えます。"],
      ["すべての単語に音声", "単語と、その街についての文を英語で聞けます。"],
      ["記録は端末の中だけ", "進み具合は、お使いの端末にだけ保存されます。数えるのはページの訪問数だけで、お名前は受け取りません。"],
    ],
    endTitle: "さいしょの まちは、おうちの ちかく", endText: "いちばん ちかい まちから たびが はじまります。つかうのは 端末の タイムゾーンだけ。位置情報は 求めません。",
    cards: "ことばカード",
  },
};
