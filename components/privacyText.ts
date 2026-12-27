import type { Lang } from "./landingData";

/** Where grown-ups can write to us. */
export const CONTACT = "phuc.ngo@tingle.digital";
/** Change this date whenever the text below changes. */
const DATE: Record<Lang, string> = { en: "27 December 2026", vi: "27/12/2026", ko: "2026년 12월 27일", ja: "2026年12月27日" };

export const PRIVACY: Record<Lang, string> = { en: "/privacy", vi: "/vi/privacy", ko: "/ko/privacy", ja: "/ja/privacy" };

type Text = {
  link: string; title: string; seo: string; about: string; date: string; short: string[];
  /** Heading, then its paragraphs. */
  parts: [string, ...string[]][];
  ask: string; askText: string; home: string; play: string;
};

/** Says what the site really does. When the site starts to save or collect something new, change this first. */
export const PRIVACY_TEXT: Record<Lang, Text> = {
  en: {
    link: "Privacy", title: "Privacy at Tingle", seo: "Privacy | Tingle", about: "What Tingle saves about a child, where it stays and what we do not collect.", date: `Updated ${DATE.en}`,
    short: ["Tingle only uses what you or your child enters: a nickname, colors and a first city. No real name is needed.", "Your child’s nickname and progress stay on your device.", "No account, no ads and no chat.", "We do not track location or visits, and we set no cookies."],
    parts: [
      ["What stays on your device", "The nickname and colors your child picks, the words learned, points, stamps, collected puzzle boxes and settings are saved in your own browser. They are not sent to us, so we cannot see them.", "To delete them, clear the data of tingle.digital in your browser."],
      ["How the first city is chosen", "Your child picks it from a list of 33 cities. The choice is saved on the device only. We do not read the time zone and never ask for the location of the device."],
      ["What we count, and what we do not collect", "We keep two totals: how many devices have started a game, and how many games have been finished. When that happens, the page only sends “one more”. We do not store who it was, where or when. Your browser remembers that it has been counted, so it counts once.", "We receive no nickname, no words, no progress and no location of any child, and no tool on the site follows visitors."],
      ["Who helps us run the site", "Vercel hosts tingle.digital. Like any web host, it handles IP addresses to deliver the pages and keep them safe, and it may do so outside your country, including in the United States.", "The voices are recordings on our own site. If one cannot load, the browser reads the English text aloud, and some browsers send that text to their maker to do so.", "We do not sell data about anyone."],
    ],
    ask: "Questions", askText: "If you write to us, we use your address and message only to answer you. A parent or guardian can ask what we have about a child, or ask us to delete it.", home: "Home", play: "Play free",
  },
  vi: {
    link: "Quyền riêng tư", title: "Quyền riêng tư ở Tingle", seo: "Quyền riêng tư | Tingle", about: "Tingle lưu gì về bé, lưu ở đâu, và chúng tôi không thu thập gì.", date: `Cập nhật ${DATE.vi}`,
    short: ["Tingle chỉ dùng những gì bé hoặc bố mẹ tự nhập: biệt danh, màu sắc và thành phố đầu tiên. Không cần tên thật.", "Biệt danh và tiến độ của bé chỉ nằm trên thiết bị của bạn.", "Không tài khoản, không quảng cáo, không trò chuyện.", "Chúng tôi không theo dõi vị trí hay lượt truy cập, và không dùng cookie."],
    parts: [
      ["Những gì ở lại trên thiết bị của bạn", "Biệt danh và màu bé chọn, các từ đã học, điểm, con dấu, hộp ghép hình đã sưu tập và cài đặt được lưu trong chính trình duyệt của bạn. Chúng không được gửi về cho chúng tôi, nên chúng tôi không xem được.", "Muốn xóa, bạn xóa dữ liệu của tingle.digital trong trình duyệt."],
      ["Thành phố đầu tiên được chọn thế nào", "Bé tự chọn trong danh sách 33 thành phố. Lựa chọn này chỉ lưu trên thiết bị. Chúng tôi không đọc múi giờ và không bao giờ hỏi vị trí của thiết bị."],
      ["Những gì chúng tôi đếm và không thu thập", "Chúng tôi giữ hai con số tổng: bao nhiêu thiết bị đã bắt đầu chơi, và bao nhiêu trò chơi đã chơi xong. Khi đó trang chỉ gửi đi “thêm một”. Chúng tôi không lưu đó là ai, ở đâu hay lúc nào. Trình duyệt của bạn nhớ là đã được đếm, để chỉ đếm một lần.", "Chúng tôi không nhận biệt danh, từ đã học, tiến độ hay vị trí của bé nào, và trang không có công cụ theo dõi người xem."],
      ["Ai giúp chúng tôi vận hành trang", "Vercel là nơi đặt trang tingle.digital. Như mọi dịch vụ lưu trữ web, Vercel xử lý địa chỉ IP để đưa trang tới bạn và giữ trang an toàn. Việc này có thể diễn ra ngoài nước bạn, kể cả ở Hoa Kỳ.", "Giọng đọc là bản ghi âm nằm trên trang của chúng tôi. Nếu một bản không tải được, trình duyệt sẽ tự đọc chữ tiếng Anh, và một số trình duyệt gửi chữ đó tới hãng làm ra chúng để đọc.", "Chúng tôi không bán dữ liệu của bất kỳ ai."],
    ],
    ask: "Câu hỏi", askText: "Nếu bạn viết cho chúng tôi, chúng tôi chỉ dùng địa chỉ và nội dung thư để trả lời bạn. Cha mẹ hoặc người giám hộ có thể hỏi chúng tôi đang có gì về bé, hoặc yêu cầu xóa.", home: "Trang chủ", play: "Chơi miễn phí",
  },
  ko: {
    link: "개인정보", title: "Tingle의 개인정보 보호", seo: "개인정보 보호 | Tingle", about: "Tingle이 아이에 대해 무엇을 어디에 저장하고, 무엇을 수집하지 않는지 알려 드려요.", date: `${DATE.ko} 업데이트`,
    short: ["Tingle은 아이나 보호자가 직접 입력한 별명, 색깔, 첫 도시만 사용해요. 실명은 필요 없어요.", "아이의 별명과 진행 상황은 사용 중인 기기에만 있어요.", "계정, 광고, 채팅이 없어요.", "위치와 방문을 추적하지 않고, 쿠키도 쓰지 않아요."],
    parts: [
      ["기기에만 남는 것", "아이가 고른 별명과 색깔, 배운 단어, 점수, 도장, 모은 퍼즐 상자, 설정은 사용 중인 브라우저에 저장돼요. 저희에게 전송되지 않으므로 저희는 볼 수 없어요.", "지우려면 브라우저에서 tingle.digital의 데이터를 삭제하세요."],
      ["첫 도시를 고르는 방법", "아이가 33개 도시 목록에서 직접 골라요. 고른 도시는 기기에만 저장돼요. 시간대를 읽지 않으며, 기기의 위치도 절대 묻지 않아요."],
      ["저희가 세는 것과 수집하지 않는 것", "저희는 합계 두 개만 보관해요. 게임을 시작한 기기 수와 끝낸 게임 수예요. 그때 페이지는 “하나 추가”만 보내요. 누가, 어디서, 언제 했는지는 저장하지 않아요. 브라우저가 이미 센 것을 기억해서 한 번만 세요.", "아이의 별명, 배운 단어, 진행 상황, 위치는 저희에게 전달되지 않으며, 사이트에는 방문자를 추적하는 도구가 없어요."],
      ["사이트 운영을 돕는 곳", "tingle.digital은 Vercel에서 호스팅해요. 다른 웹 호스팅처럼 페이지를 전달하고 안전하게 지키기 위해 IP 주소를 처리하며, 미국을 포함한 해외에서 처리될 수 있어요.", "음성은 저희 사이트에 있는 녹음이에요. 녹음을 불러오지 못하면 브라우저가 영어 글을 읽어 주는데, 일부 브라우저는 이를 위해 그 글을 제조사로 보내요.", "저희는 누구의 데이터도 판매하지 않아요."],
    ],
    ask: "문의", askText: "저희에게 메일을 보내시면 주소와 내용은 답장하는 데에만 사용해요. 보호자는 아이에 대해 저희가 가진 정보를 묻거나 삭제를 요청할 수 있어요.", home: "홈", play: "무료로 놀기",
  },
  ja: {
    link: "プライバシー", title: "Tingleのプライバシー", seo: "プライバシー | Tingle", about: "Tingleがお子さまについて何をどこに保存し、何を集めないかをご説明します。", date: `${DATE.ja}更新`,
    short: ["Tingleが使うのは、お子さまや保護者の方が入力したニックネーム、色、最初の街だけです。本名は必要ありません。", "お子さまのニックネームと記録は、お使いの端末の中だけにあります。", "アカウント、広告、チャットはありません。", "位置や訪問は追跡せず、Cookieも使いません。"],
    parts: [
      ["端末の中だけに残るもの", "お子さまが選んだニックネームと色、学んだ単語、ポイント、スタンプ、集めたパズルの箱、設定は、お使いのブラウザに保存されます。私たちには送られないため、見ることはできません。", "消すときは、ブラウザで tingle.digital のデータを削除してください。"],
      ["最初の街の選び方", "お子さまが33の街の一覧から選びます。選んだ街は端末の中だけに保存されます。タイムゾーンは読み取らず、端末の位置情報を求めることもありません。"],
      ["私たちが数えるものと、集めないもの", "保存するのは2つの合計だけです。ゲームを始めた端末の数と、終わったゲームの数です。そのとき、ページは「1つ追加」とだけ送ります。だれが、どこで、いつ遊んだかは保存しません。一度だけ数えるために、数えたことをブラウザが覚えています。", "お子さまのニックネーム、学んだ単語、記録、位置が私たちに届くことはなく、訪問者を追跡するツールもありません。"],
      ["サイトの運営を支える会社", "tingle.digital は Vercel が配信しています。ほかのホスティング会社と同じように、ページを届けて安全に保つためにIPアドレスを扱います。処理は米国を含む国外で行われることがあります。", "音声は私たちのサイトにある録音です。録音を読み込めないときはブラウザが英語の文を読み上げ、一部のブラウザはそのために文を開発元へ送ります。", "どなたのデータも販売しません。"],
    ],
    ask: "お問い合わせ", askText: "メールをいただいた場合、アドレスと内容はお返事のためだけに使います。保護者の方は、お子さまについて私たちが持っている情報を問い合わせたり、削除を求めたりできます。", home: "ホーム", play: "無料で遊ぶ",
  },
};
