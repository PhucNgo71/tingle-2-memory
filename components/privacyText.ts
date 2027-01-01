import type { Lang } from "./landingData";

/** Where grown-ups can write to us. */
export const CONTACT = "phuc.ngo@tingle.digital";
/** Change this date whenever the text below changes. */
const DATE: Record<Lang, string> = { en: "30 December 2026", vi: "30/12/2026", ko: "2026년 12월 30일", ja: "2026年12月30日" };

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
    short: ["Tingle only uses what you or your child enters: a nickname, colors and a first city. No real name is needed.", "Your child’s nickname and progress stay on your device, except in a class room that your child joins with a code.", "A grown-up can leave an email to get news from us. The game never asks for one.", "No account, no ads and no chat.", "We do not track location or visits, and we set no cookies."],
    parts: [
      ["What stays on your device", "The nickname, the name and colors of the wooden friend and what it wears, the words learned, points, stamps, saved cards, collected puzzle boxes and settings are saved in your own browser. They are not sent to us, so we cannot see them.", "To delete them, clear the data of tingle.digital in your browser."],
      ["How the first city is chosen", "Your child picks it from a list of 33 cities. The choice is saved on the device only. We do not read the time zone and never ask for the location of the device."],
      ["What we count, and what we do not collect", "We keep two totals: how many devices have started a game, and how many games have been finished. When that happens, the page only sends “one more”. We do not store who it was, where or when. Your browser remembers that it has been counted, so it counts once.", "Outside a class room we receive no nickname, no words and no progress of any child. We never receive a location, and no tool on the site follows visitors."],
      ["When a class plays in a room", "A teacher can open a room and give the class a code. A player who joins sends us the nickname and friend colors entered for that room, and how many words were right and how fast. The teacher and the other players in the room see this. There is no chat, and no account is needed.", "The room and everything in it is deleted when the teacher closes it, at the latest three hours after it was opened. We keep no copy and use it for nothing else."],
      ["When a grown-up signs up for news", "On the paper puzzle page, a person aged 18 or older can leave an email address and, if they like, the pictures they would want on paper. We store the address, the pictures, the language of the page and the date.", "We use this only to send news about the paper puzzles and the game, and to see which pictures to make. We keep it until you ask us to stop or to delete it: one line to the address below is enough. Your browser remembers the pictures, but not the address."],
      ["In the app for iPhone, iPad and Android", "The app holds all of its games, pictures and voices and works without a connection. It sends us nothing: no nickname, no progress and no counts, and it has no class rooms and no sign-up form. Progress is saved on the device only. If the backup of the device to iCloud or Google is switched on, it is included there. To delete everything, delete the app.", "Links that lead out of the app, such as the one to this page, open only after a grown-up has solved a sum."],
      ["Who helps us run the site", "Vercel hosts tingle.digital, and Upstash holds the two totals, the open class rooms and the sign-ups for news. Like any web host, it handles IP addresses to deliver the pages and keep them safe, and it may do so outside your country, including in the United States.", "The voices are recordings on our own site. If one cannot load, the browser reads the English text aloud, and some browsers send that text to their maker to do so.", "We do not sell data about anyone."],
    ],
    ask: "Questions", askText: "If you write to us, we use your address and message only to answer you. A parent or guardian can ask what we have about a child or about themselves, or ask us to delete it.", home: "Home", play: "Play free",
  },
  vi: {
    link: "Quyền riêng tư", title: "Quyền riêng tư ở Tingle", seo: "Quyền riêng tư | Tingle", about: "Tingle lưu gì về bé, lưu ở đâu, và chúng tôi không thu thập gì.", date: `Cập nhật ${DATE.vi}`,
    short: ["Tingle chỉ dùng những gì bé hoặc bố mẹ tự nhập: biệt danh, màu sắc và thành phố đầu tiên. Không cần tên thật.", "Biệt danh và tiến độ của bé chỉ nằm trên thiết bị của bạn, trừ khi bé dùng mã để vào phòng chơi của lớp.", "Người lớn có thể để lại email để nhận tin mới từ chúng tôi. Trò chơi không bao giờ hỏi email.", "Không tài khoản, không quảng cáo, không trò chuyện.", "Chúng tôi không theo dõi vị trí hay lượt truy cập, và không dùng cookie."],
    parts: [
      ["Những gì ở lại trên thiết bị của bạn", "Biệt danh của bé, tên, màu và đồ mặc của bạn gỗ, các từ đã học, điểm, con dấu, thẻ yêu thích, hộp ghép hình đã sưu tập và cài đặt được lưu trong chính trình duyệt của bạn. Chúng không được gửi về cho chúng tôi, nên chúng tôi không xem được.", "Muốn xóa, bạn xóa dữ liệu của tingle.digital trong trình duyệt."],
      ["Thành phố đầu tiên được chọn thế nào", "Bé tự chọn trong danh sách 33 thành phố. Lựa chọn này chỉ lưu trên thiết bị. Chúng tôi không đọc múi giờ và không bao giờ hỏi vị trí của thiết bị."],
      ["Những gì chúng tôi đếm và không thu thập", "Chúng tôi giữ hai con số tổng: bao nhiêu thiết bị đã bắt đầu chơi, và bao nhiêu trò chơi đã chơi xong. Khi đó trang chỉ gửi đi “thêm một”. Chúng tôi không lưu đó là ai, ở đâu hay lúc nào. Trình duyệt của bạn nhớ là đã được đếm, để chỉ đếm một lần.", "Ngoài phòng chơi của lớp, chúng tôi không nhận biệt danh, từ đã học hay tiến độ của bé nào. Chúng tôi không bao giờ nhận vị trí, và trang không có công cụ theo dõi người xem."],
      ["Khi cả lớp chơi trong một phòng", "Giáo viên có thể mở phòng và đưa mã cho lớp. Bạn nào vào phòng sẽ gửi cho chúng tôi biệt danh và màu bạn gỗ đã nhập cho phòng đó, cùng số từ đúng và thời gian hoàn thành. Giáo viên và các bạn trong phòng nhìn thấy những thông tin này. Không có trò chuyện và không cần tài khoản.", "Phòng và mọi thứ trong phòng bị xóa khi giáo viên đóng phòng, chậm nhất là ba giờ sau khi mở. Chúng tôi không giữ bản sao và không dùng vào việc nào khác."],
      ["Khi người lớn đăng ký nhận tin", "Ở trang thẻ ghép hình bằng giấy, người từ 18 tuổi trở lên có thể để lại địa chỉ email và, nếu thích, những hình mình muốn có bằng giấy. Chúng tôi lưu địa chỉ đó, các hình đã chọn, ngôn ngữ của trang và ngày đăng ký.", "Chúng tôi chỉ dùng để gửi tin về thẻ giấy và trò chơi, và để biết nên làm hình nào. Chúng tôi giữ cho tới khi bạn muốn ngừng hoặc muốn xóa: chỉ cần viết một dòng tới địa chỉ bên dưới. Trình duyệt của bạn nhớ các hình đã chọn, nhưng không nhớ địa chỉ email."],
      ["Trong ứng dụng cho iPhone, iPad và Android", "Ứng dụng có sẵn mọi trò chơi, hình và giọng đọc, nên chạy được khi không có mạng. Ứng dụng không gửi gì về cho chúng tôi: không biệt danh, không tiến độ, không con số đếm nào. Ứng dụng cũng không có phòng chơi của lớp và không có mẫu đăng ký. Tiến độ chỉ lưu trên thiết bị. Nếu bạn bật sao lưu thiết bị lên iCloud hoặc Google, bản sao lưu đó sẽ có cả tiến độ này. Muốn xóa tất cả, bạn xóa ứng dụng.", "Các liên kết dẫn ra ngoài ứng dụng, như liên kết tới trang này, chỉ mở sau khi người lớn giải một phép tính."],
      ["Ai giúp chúng tôi vận hành trang", "Vercel là nơi đặt trang tingle.digital, còn Upstash giữ hai con số tổng, các phòng chơi đang mở và danh sách đăng ký nhận tin. Như mọi dịch vụ lưu trữ web, Vercel xử lý địa chỉ IP để đưa trang tới bạn và giữ trang an toàn. Việc này có thể diễn ra ngoài nước bạn, kể cả ở Hoa Kỳ.", "Giọng đọc là bản ghi âm nằm trên trang của chúng tôi. Nếu một bản không tải được, trình duyệt sẽ tự đọc chữ tiếng Anh, và một số trình duyệt gửi chữ đó tới hãng làm ra chúng để đọc.", "Chúng tôi không bán dữ liệu của bất kỳ ai."],
    ],
    ask: "Câu hỏi", askText: "Nếu bạn viết cho chúng tôi, chúng tôi chỉ dùng địa chỉ và nội dung thư để trả lời bạn. Cha mẹ hoặc người giám hộ có thể hỏi chúng tôi đang có gì về bé hoặc về mình, hoặc yêu cầu xóa.", home: "Trang chủ", play: "Chơi miễn phí",
  },
  ko: {
    link: "개인정보", title: "Tingle의 개인정보 보호", seo: "개인정보 보호 | Tingle", about: "Tingle이 아이에 대해 무엇을 어디에 저장하고, 무엇을 수집하지 않는지 알려 드려요.", date: `${DATE.ko} 업데이트`,
    short: ["Tingle은 아이나 보호자가 직접 입력한 별명, 색깔, 첫 도시만 사용해요. 실명은 필요 없어요.", "아이의 별명과 진행 상황은 사용 중인 기기에만 있어요. 번호로 들어가는 수업용 방만 예외예요.", "어른은 새 소식을 받을 이메일을 남길 수 있어요. 게임에서는 이메일을 절대 묻지 않아요.", "계정, 광고, 채팅이 없어요.", "위치와 방문을 추적하지 않고, 쿠키도 쓰지 않아요."],
    parts: [
      ["기기에만 남는 것", "아이의 별명, 나무 친구의 이름과 색과 옷, 배운 단어, 점수, 도장, 저장한 카드, 모은 퍼즐 상자, 설정은 사용 중인 브라우저에 저장돼요. 저희에게 전송되지 않으므로 저희는 볼 수 없어요.", "지우려면 브라우저에서 tingle.digital의 데이터를 삭제하세요."],
      ["첫 도시를 고르는 방법", "아이가 33개 도시 목록에서 직접 골라요. 고른 도시는 기기에만 저장돼요. 시간대를 읽지 않으며, 기기의 위치도 절대 묻지 않아요."],
      ["저희가 세는 것과 수집하지 않는 것", "저희는 합계 두 개만 보관해요. 게임을 시작한 기기 수와 끝낸 게임 수예요. 그때 페이지는 “하나 추가”만 보내요. 누가, 어디서, 언제 했는지는 저장하지 않아요. 브라우저가 이미 센 것을 기억해서 한 번만 세요.", "수업용 방이 아니면 아이의 별명, 배운 단어, 진행 상황은 저희에게 전달되지 않아요. 위치는 절대 받지 않으며, 사이트에는 방문자를 추적하는 도구가 없어요."],
      ["반 전체가 방에서 놀 때", "선생님은 방을 만들고 반에 번호를 알려 줄 수 있어요. 방에 들어오면 그 방에서 입력한 별명과 친구의 색깔, 맞힌 단어 수와 걸린 시간이 저희에게 전송돼요. 선생님과 방에 있는 친구들이 볼 수 있어요. 채팅이 없고 계정도 필요 없어요.", "선생님이 방을 닫으면 방과 그 안의 모든 내용이 삭제되며, 늦어도 만든 지 세 시간 뒤에는 지워져요. 사본을 남기지 않고 다른 용도로 쓰지 않아요."],
      ["어른이 소식을 신청할 때", "종이 퍼즐 페이지에서 만 18세 이상인 분은 이메일 주소와, 원하시면 종이로 갖고 싶은 그림을 남길 수 있어요. 저희는 그 주소, 고른 그림, 페이지의 언어, 신청한 날짜를 저장해요.", "종이 퍼즐과 게임 소식을 보내고 어떤 그림을 만들지 정하는 데에만 써요. 그만 받거나 삭제하기를 원하실 때까지 보관하며, 아래 주소로 한 줄만 보내 주시면 돼요. 브라우저는 고른 그림을 기억하지만 주소는 기억하지 않아요."],
      ["iPhone, iPad, Android 앱에서는", "앱에는 모든 게임, 그림, 음성이 들어 있어서 인터넷 없이도 돼요. 앱은 저희에게 아무것도 보내지 않아요. 별명도, 진행 상황도, 합계도 보내지 않고, 수업용 방과 신청 양식도 없어요. 진행 상황은 기기에만 저장돼요. iCloud나 Google 백업을 켜 두면 기기 백업에 함께 들어가요. 모두 지우려면 앱을 삭제하세요.", "이 페이지로 오는 링크처럼 앱 밖으로 나가는 링크는 어른이 계산 문제를 푼 뒤에만 열려요."],
      ["사이트 운영을 돕는 곳", "tingle.digital은 Vercel에서 호스팅하고, 합계 두 개와 열려 있는 수업용 방, 소식 신청은 Upstash에 저장돼요. 다른 웹 호스팅처럼 페이지를 전달하고 안전하게 지키기 위해 IP 주소를 처리하며, 미국을 포함한 해외에서 처리될 수 있어요.", "음성은 저희 사이트에 있는 녹음이에요. 녹음을 불러오지 못하면 브라우저가 영어 글을 읽어 주는데, 일부 브라우저는 이를 위해 그 글을 제조사로 보내요.", "저희는 누구의 데이터도 판매하지 않아요."],
    ],
    ask: "문의", askText: "저희에게 메일을 보내시면 주소와 내용은 답장하는 데에만 사용해요. 보호자는 아이나 본인에 대해 저희가 가진 정보를 묻거나 삭제를 요청할 수 있어요.", home: "홈", play: "무료로 놀기",
  },
  ja: {
    link: "プライバシー", title: "Tingleのプライバシー", seo: "プライバシー | Tingle", about: "Tingleがお子さまについて何をどこに保存し、何を集めないかをご説明します。", date: `${DATE.ja}更新`,
    short: ["Tingleが使うのは、お子さまや保護者の方が入力したニックネーム、色、最初の街だけです。本名は必要ありません。", "お子さまのニックネームと記録は、お使いの端末の中だけにあります。番号で入るクラスの部屋だけは例外です。", "大人の方は、お知らせ用にメールアドレスを残せます。ゲームの中でたずねることはありません。", "アカウント、広告、チャットはありません。", "位置や訪問は追跡せず、Cookieも使いません。"],
    parts: [
      ["端末の中だけに残るもの", "お子さまのニックネーム、木の友だちの名前・色・着ているもの、学んだ単語、ポイント、スタンプ、保存したカード、集めたパズルの箱、設定は、お使いのブラウザに保存されます。私たちには送られないため、見ることはできません。", "消すときは、ブラウザで tingle.digital のデータを削除してください。"],
      ["最初の街の選び方", "お子さまが33の街の一覧から選びます。選んだ街は端末の中だけに保存されます。タイムゾーンは読み取らず、端末の位置情報を求めることもありません。"],
      ["私たちが数えるものと、集めないもの", "保存するのは2つの合計だけです。ゲームを始めた端末の数と、終わったゲームの数です。そのとき、ページは「1つ追加」とだけ送ります。だれが、どこで、いつ遊んだかは保存しません。一度だけ数えるために、数えたことをブラウザが覚えています。", "クラスの部屋以外で、お子さまのニックネーム、学んだ単語、記録が私たちに届くことはありません。位置を受け取ることは決してなく、訪問者を追跡するツールもありません。"],
      ["クラスで部屋を使うとき", "先生は部屋を作り、クラスに番号を伝えることができます。部屋に入ると、その部屋で入力したニックネームとともだちの色、正解した単語の数とかかった時間が私たちに送られます。先生と部屋にいる人が見ることができます。チャットはなく、アカウントもいりません。", "部屋とその中身は、先生が部屋を閉じたときに削除されます。遅くとも作ってから3時間後には消えます。写しは残さず、ほかの目的には使いません。"],
      ["大人の方がお知らせに申し込むとき", "紙のパズルのページでは、18歳以上の方がメールアドレスと、ご希望があれば紙でほしい絵を残せます。保存するのは、そのアドレス、選んだ絵、ページの言語、申し込みの日付です。", "紙のパズルとゲームのお知らせをお送りすることと、どの絵を作るか決めることだけに使います。停止や削除を希望されるまで保存します。下のアドレスに一行お送りいただくだけで結構です。ブラウザは選んだ絵を覚えますが、アドレスは覚えません。"],
      ["iPhone、iPad、Androidのアプリでは", "アプリには、すべてのゲーム、絵、音声が入っていて、インターネットがなくても遊べます。アプリから当方へは何も送信しません。ニックネームも、記録も、回数の合計も送りません。クラスの部屋と申し込みフォームもありません。記録は端末の中だけに保存されます。iCloudやGoogleへのバックアップをオンにしている場合は、端末のバックアップに含まれます。すべて消すには、アプリを削除してください。", "このページへのリンクなど、アプリの外に出るリンクは、大人の方が計算問題に答えたあとにだけ開きます。"],
      ["サイトの運営を支える会社", "tingle.digital は Vercel が配信し、2つの合計、開いているクラスの部屋、お知らせの申し込みは Upstash に保存されます。ほかのホスティング会社と同じように、ページを届けて安全に保つためにIPアドレスを扱います。処理は米国を含む国外で行われることがあります。", "音声は私たちのサイトにある録音です。録音を読み込めないときはブラウザが英語の文を読み上げ、一部のブラウザはそのために文を開発元へ送ります。", "どなたのデータも販売しません。"],
    ],
    ask: "お問い合わせ", askText: "メールをいただいた場合、アドレスと内容はお返事のためだけに使います。保護者の方は、お子さまやご自身について私たちが持っている情報を問い合わせたり、削除を求めたりできます。", home: "ホーム", play: "無料で遊ぶ",
  },
};
