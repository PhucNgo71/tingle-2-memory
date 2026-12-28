import type { Lang } from "./landingData";

export const CLASS_PAGE: Record<Lang, string> = { en: "/class", vi: "/vi/class", ko: "/ko/class", ja: "/ja/class" };

/** Shared by the class page and by the links that lead to it. */
export const CLASS_LINK: Record<Lang, string> = { en: "For teachers", vi: "Cho giáo viên", ko: "선생님께", ja: "先生方へ" };
/** The button in the top bar of the home page, which speaks to the whole class. */
export const CLASS_CARD: Record<Lang, string> = { en: "Let’s play and learn together", vi: "Cùng chơi, cùng học nhé!", ko: "함께 놀며 배워요!", ja: "いっしょに あそんで まなぼう!" };

type Text = {
  seo: string; about: string; title: string; lead: string; pick: string; scan: string; words: string; open: string; print: string; copy: string; copied: string;
  /** The room where a class races: title, text, the button for the teacher, the link for the players. */
  room: [string, string, string, string]; roomHow: [string, string][];
  how: string; steps: [string, string][]; facts: string[];
};
export const CLASS_TEXT: Record<Lang, Text> = {
  en: {
    seo: "Free English word game for class: 10 minutes, one QR code | Tingle", about: "Pick a city, show the QR code, and the whole class learns English words about that city. Free, with no accounts and no student names.",
    title: "Ten minutes of English with the whole class", lead: "Everyone flies to the same city and learns the words that belong there. Free, with no accounts and no student names.",
    pick: "Where does the class fly today?", scan: "Scan to fly to", words: "Words from this city", open: "Open the game", print: "Print this sheet", copy: "Copy the link", copied: "Copied",
    room: ["Race together", "Pick your own words and open a room. Everybody joins with a six-number code and flies to the finish at the same time.", "Pick words and open a room", "I have a code"],
    roomHow: [["Pick", "Choose three to eight words and a level."], ["Join", "Players type the code or scan it and enter a nickname."], ["Go", "Press start. Your screen shows every friend flying to the finish."]],
    how: "How it goes", steps: [["Show the code", "Put it on the board or print it. One phone or tablet for two children is enough."], ["Play", "Children choose a nickname and play two short games with the first three words."], ["Say it together", "Close the screens. Ask the class to say the words and what they have to do with the city."]],
    facts: ["Works in the browser, nothing to install", "No ads and no chat", "Easy uses three words. Medium and Hard use all five"],
  },
  vi: {
    seo: "Trò chơi tiếng Anh trong lớp cho học sinh tiểu học: 10 phút, một mã QR | Tingle", about: "Chọn một thành phố, chiếu mã QR, cả lớp cùng học từ tiếng Anh về nơi đó. Miễn phí, không cần tài khoản, không lấy tên học sinh.",
    title: "Mười phút tiếng Anh cùng cả lớp", lead: "Cả lớp bay tới cùng một thành phố và học những từ gắn với nơi đó. Miễn phí, không cần tài khoản, không lấy tên học sinh.",
    pick: "Hôm nay cả lớp bay tới đâu?", scan: "Quét mã để bay tới", words: "Từ của thành phố này", open: "Mở trò chơi", print: "In tờ này", copy: "Chép link", copied: "Đã chép",
    room: ["Cả lớp cùng đua", "Bạn tự chọn từ rồi mở phòng. Cả lớp vào bằng mã sáu số và cùng bay về đích một lúc.", "Chọn từ và mở phòng", "Tôi có mã phòng"],
    roomHow: [["Chọn từ", "Lấy từ ba đến tám từ và một cấp độ."], ["Vào phòng", "Các bạn nhập mã hoặc quét mã, rồi đặt biệt danh."], ["Xuất phát", "Bấm xuất phát. Màn hình của bạn cho thấy từng bạn đang bay về đích."]],
    how: "Cách làm", steps: [["Chiếu mã", "Đưa mã lên bảng hoặc in ra. Hai bạn chung một điện thoại hoặc máy tính bảng là đủ."], ["Chơi", "Các bạn đặt biệt danh rồi chơi hai trò ngắn với ba từ đầu tiên."], ["Cùng đọc to", "Cất máy đi. Mời cả lớp đọc lại các từ và nói chúng liên quan gì tới thành phố."]],
    facts: ["Chơi ngay trên trình duyệt, không cài gì", "Không quảng cáo, không trò chuyện", "Cấp Dễ có ba từ. Cấp Vừa và Khó có đủ năm từ"],
  },
  ko: {
    seo: "수업용 무료 영어 단어 게임: 10분, QR 코드 하나 | Tingle", about: "도시를 고르고 QR 코드를 보여 주면 반 전체가 그 도시의 영어 단어를 배워요. 무료이고 계정과 학생 이름이 필요 없어요.",
    title: "반 전체가 함께하는 10분 영어", lead: "모두 같은 도시로 날아가 그곳의 단어를 배워요. 무료이고 계정과 학생 이름이 필요 없어요.",
    pick: "오늘은 어디로 날아갈까요?", scan: "스캔하고 날아가요:", words: "이 도시의 단어", open: "게임 열기", print: "이 종이 인쇄하기", copy: "링크 복사", copied: "복사했어요",
    room: ["다 함께 경주하기", "단어를 직접 고르고 방을 만드세요. 모두 여섯 자리 번호로 들어와 동시에 결승선까지 날아가요.", "단어 고르고 방 만들기", "방 번호가 있어요"],
    roomHow: [["고르기", "단어 세 개에서 여덟 개와 난이도를 고르세요."], ["들어오기", "번호를 입력하거나 스캔하고 별명을 써요."], ["출발", "출발을 누르세요. 선생님 화면에서 모두가 날아가는 모습을 볼 수 있어요."]],
    how: "수업 순서", steps: [["코드 보여 주기", "칠판에 띄우거나 인쇄하세요. 두 명이 휴대폰이나 태블릿 한 대를 함께 써도 돼요."], ["놀기", "별명을 정하고 처음 세 단어로 짧은 게임 두 개를 해요."], ["함께 말하기", "화면을 덮고 단어를 다 같이 말해 보세요. 그 도시와 어떤 관계인지도 물어보세요."]],
    facts: ["브라우저에서 바로, 설치가 필요 없어요", "광고와 채팅이 없어요", "쉬움은 단어 세 개, 보통과 어려움은 다섯 개 모두 나와요"],
  },
  ja: {
    seo: "授業で使える無料の英単語ゲーム：10分、QRコードひとつ | Tingle", about: "街を選んでQRコードを見せるだけ。クラス全員がその街の英単語を学べます。無料で、アカウントも児童の名前もいりません。",
    title: "クラスみんなで10分の英語", lead: "全員で同じ街へ飛び、その街の単語を学びます。無料で、アカウントも児童の名前もいりません。",
    pick: "今日はどこへ飛びますか？", scan: "スキャンして出発：", words: "この街の単語", open: "ゲームを開く", print: "この紙を印刷する", copy: "リンクをコピー", copied: "コピーしました",
    room: ["みんなでレース", "単語を自分で選んで部屋を作れます。全員が6けたの番号で入り、同時にゴールへ飛びます。", "単語を選んで部屋を作る", "番号を持っています"],
    roomHow: [["選ぶ", "単語を3〜8個とレベルを選びます。"], ["入る", "番号を入力するかスキャンして、ニックネームを書きます。"], ["スタート", "スタートを押すと、全員が飛ぶ様子が先生の画面に映ります。"]],
    how: "進め方", steps: [["コードを見せる", "黒板に映すか、印刷してください。スマートフォンやタブレットは2人に1台で十分です。"], ["遊ぶ", "ニックネームを決めて、最初の3つの単語で短いゲームを2つ遊びます。"], ["いっしょに言う", "画面を閉じて、みんなで単語を言いましょう。その街とどんな関係があるかも聞いてみてください。"]],
    facts: ["ブラウザですぐに遊べ、インストールはいりません", "広告もチャットもありません", "「やさしい」は3つ、「ふつう」と「むずかしい」は5つの単語すべてが出ます"],
  },
};
