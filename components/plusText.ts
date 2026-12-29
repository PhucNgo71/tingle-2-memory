import type { Lang } from "./landingData";

export { PLUS_HOME, PLUS_ON, PLUS_PAGE, PLUS_PAGES } from "./plusHome";

type Text = {
  seo: string; about: string; title: string; lead: string; once: string; buy: string; have: string; mine: string; keep: string;
  freeTitle: string; free: string[]; plusTitle: string; plus: string[]; parts: [string, string][];
};

export const PLUS_TEXT: Record<Lang, Text> = {
  en: {
    seo: "Tingle Plus: the Hard level and 666 more word cards", about: "Tingle Plus opens the Hard level in all 33 cities and 666 more word cards. Paid once, with no subscription.",
    title: "Tingle Plus", lead: "For children who have finished Easy and Medium and want more.", once: "Paid once, yours for good. Not a subscription.", buy: "Get Tingle Plus", have: "I have a code", mine: "Tingle Plus is open on this device. This is your code:", keep: "Type it on your other devices to open Tingle Plus there too.",
    freeTitle: "Free for everyone", free: ["Easy and Medium levels in all 33 cities", "Five words in every city, with pictures and voices", "All twenty games and every stamp", "339 word cards", "Class rooms, at every level"],
    plusTitle: "With Tingle Plus", plus: ["Hard level in all 33 cities", "666 more word cards in 50 topics", "New cards that we add to Plus later"],
    parts: [["How do I get it?", "Pay with a card or another way that is offered in your country. A code with 10 letters and numbers appears right away, and Tingle Plus opens on that device."], ["How do I open it on a tablet or phone?", "Press “I have a code” on that device and type the code. One code opens up to 10 devices of your family. You do not need an account."], ["Can I get my money back?", "Yes, within 30 days, without giving a reason. The code then stops working."], ["Who takes the payment?", "Paddle.com sells Tingle Plus for us. We never see your card. Tax may be added in your country, and you see the full price before you pay."]],
  },
  vi: {
    seo: "Tingle Plus: cấp Khó và thêm 666 thẻ từ vựng", about: "Tingle Plus mở cấp Khó ở cả 33 thành phố và thêm 666 thẻ từ vựng. Trả một lần, không phải gói thuê bao.",
    title: "Tingle Plus", lead: "Cho bé đã chơi xong cấp Dễ và Vừa và muốn học thêm.", once: "Trả một lần, dùng mãi. Không phải gói thuê bao.", buy: "Mua Tingle Plus", have: "Tôi đã có mã", mine: "Tingle Plus đã mở trên thiết bị này. Đây là mã của bạn:", keep: "Nhập mã này trên thiết bị khác để mở Tingle Plus ở đó.",
    freeTitle: "Miễn phí cho mọi người", free: ["Cấp Dễ và cấp Vừa ở cả 33 thành phố", "Năm từ ở mỗi thành phố, có hình và tiếng đọc", "Đủ hai mươi trò chơi và mọi con dấu", "339 thẻ từ vựng", "Phòng chơi cho lớp, ở mọi cấp độ"],
    plusTitle: "Có thêm với Tingle Plus", plus: ["Cấp Khó ở cả 33 thành phố", "Thêm 666 thẻ từ vựng thuộc 50 chủ đề", "Các thẻ mới chúng tôi thêm vào Plus sau này"],
    parts: [["Mua thế nào?", "Bạn trả bằng thẻ hoặc cách khác có ở nước của bạn. Một mã gồm 10 chữ cái và số hiện ra ngay, và Tingle Plus mở trên thiết bị đó."], ["Mở trên máy tính bảng hay điện thoại khác thế nào?", "Trên thiết bị đó, bấm “Tôi đã có mã” rồi nhập mã. Một mã mở được tối đa 10 thiết bị trong nhà. Không cần tài khoản."], ["Có được hoàn tiền không?", "Có, trong 30 ngày, không cần nêu lý do. Sau đó mã sẽ ngừng hoạt động."], ["Ai nhận thanh toán?", "Paddle.com bán Tingle Plus thay chúng tôi. Chúng tôi không bao giờ thấy số thẻ của bạn. Có thể cộng thêm thuế ở nước của bạn, và bạn thấy giá đầy đủ trước khi trả."]],
  },
  ko: {
    seo: "Tingle Plus: 어려움 레벨과 단어 카드 666개 추가", about: "Tingle Plus는 33개 도시의 어려움 레벨과 단어 카드 666개를 더 열어 줘요. 한 번만 결제하고 구독이 아니에요.",
    title: "Tingle Plus", lead: "쉬움과 보통 레벨을 마치고 더 배우고 싶은 아이를 위해 만들었어요.", once: "한 번만 결제하면 계속 쓸 수 있어요. 구독이 아니에요.", buy: "Tingle Plus 구매", have: "코드가 있어요", mine: "이 기기에서 Tingle Plus가 열려 있어요. 내 코드는 다음과 같아요.", keep: "다른 기기에 이 코드를 입력하면 거기서도 Tingle Plus가 열려요.",
    freeTitle: "누구나 무료", free: ["33개 도시의 쉬움과 보통 레벨", "도시마다 단어 5개, 그림과 음성 포함", "게임 20가지와 모든 도장", "단어 카드 339개", "모든 레벨의 학급 방"],
    plusTitle: "Tingle Plus에 있는 것", plus: ["33개 도시의 어려움 레벨", "50개 주제의 단어 카드 666개 추가", "나중에 Plus에 더해질 새 카드"],
    parts: [["어떻게 구매하나요?", "카드나 사용하시는 나라에서 가능한 방법으로 결제하세요. 영문자와 숫자 10자리 코드가 바로 나오고, 그 기기에서 Tingle Plus가 열려요."], ["다른 태블릿이나 휴대폰에서는 어떻게 여나요?", "그 기기에서 ‘코드가 있어요’를 누르고 코드를 입력하세요. 코드 하나로 가족 기기를 최대 10대까지 열 수 있어요. 계정은 필요 없어요."], ["환불할 수 있나요?", "네, 30일 안에는 이유를 말하지 않아도 환불돼요. 그 뒤에는 코드를 쓸 수 없어요."], ["결제는 누가 처리하나요?", "Paddle.com이 Tingle Plus를 대신 판매해요. 저희는 카드 정보를 볼 수 없어요. 나라에 따라 세금이 더해질 수 있고, 결제 전에 전체 금액이 나와요."]],
  },
  ja: {
    seo: "Tingle Plus：むずかしいレベルと単語カード666枚", about: "Tingle Plusで、33の街すべての「むずかしい」レベルと、さらに666枚の単語カードがひらきます。お支払いは1回だけで、定期購入ではありません。",
    title: "Tingle Plus", lead: "「やさしい」と「ふつう」を終えて、もっと学びたいお子さまのために。", once: "お支払いは1回だけで、ずっと使えます。定期購入ではありません。", buy: "Tingle Plusを購入", have: "コードを持っています", mine: "この端末でTingle Plusがひらいています。コードはこちらです。", keep: "ほかの端末でこのコードを入力すると、そちらでもTingle Plusがひらきます。",
    freeTitle: "どなたでも無料", free: ["33の街すべての「やさしい」と「ふつう」", "街ごとに単語5つ、絵と音声つき", "20のゲームと、すべてのスタンプ", "単語カード339枚", "クラスの部屋（すべてのレベル）"],
    plusTitle: "Tingle Plusで増えるもの", plus: ["33の街すべての「むずかしい」レベル", "50テーマの単語カードをさらに666枚", "今後Plusに追加する新しいカード"],
    parts: [["購入方法は？", "カードなど、お住まいの国で使える方法でお支払いください。英数字10文字のコードがすぐに表示され、その端末でTingle Plusがひらきます。"], ["ほかのタブレットやスマホで使うには？", "その端末で「コードを持っています」を押し、コードを入力してください。1つのコードでご家族の端末10台まで使えます。アカウントは不要です。"], ["返金できますか？", "はい。30日以内なら理由をうかがわずに返金します。返金後、コードは使えなくなります。"], ["決済はだれが行いますか？", "Tingle PlusはPaddle.comが販売します。カード情報が私たちに届くことはありません。国によっては税金が加わり、お支払い前に合計金額が表示されます。"]],
  },
};

/** What the privacy page adds as soon as the pages about Plus are on the live site. */
export const PLUS_PRIVACY: Record<Lang, [string, ...string[]]> = {
  en: ["When a grown-up buys Tingle Plus", "Paddle.com sells Tingle Plus for us and takes the payment. Paddle asks for an email address, a country and payment details, and uses them under its own privacy policy. The payment window opens only when a grown-up presses the button to buy, and Paddle may set cookies in it.", "Paddle tells us that a purchase was made or refunded. We store the number of that purchase, the date, the unlock code and how many devices were opened with it, for as long as the code works. We do not store the name, email or card of the buyer, and nothing about a child. The code is also saved in your browser."],
  vi: ["Khi người lớn mua Tingle Plus", "Paddle.com bán Tingle Plus thay chúng tôi và nhận thanh toán. Paddle hỏi địa chỉ email, quốc gia và thông tin thanh toán, và dùng chúng theo chính sách quyền riêng tư của họ. Cửa sổ thanh toán chỉ mở khi người lớn bấm nút mua, và Paddle có thể đặt cookie trong đó.", "Paddle báo cho chúng tôi biết có một lần mua hoặc hoàn tiền. Chúng tôi lưu số của lần mua đó, ngày mua, mã mở khóa và số thiết bị đã mở bằng mã, trong thời gian mã còn dùng được. Chúng tôi không lưu tên, email hay số thẻ của người mua, và không lưu gì về bé. Mã cũng được lưu trong trình duyệt của bạn."],
  ko: ["어른이 Tingle Plus를 구매할 때", "Paddle.com이 Tingle Plus를 대신 판매하고 결제를 처리해요. Paddle은 이메일 주소, 국가, 결제 정보를 묻고 자체 개인정보 처리방침에 따라 사용해요. 결제 창은 어른이 구매 버튼을 누를 때만 열리고, Paddle이 그 안에서 쿠키를 쓸 수 있어요.", "Paddle은 구매나 환불이 있었다는 것을 저희에게 알려 줘요. 저희는 구매 번호, 날짜, 코드, 그 코드로 연 기기 수를 코드가 유효한 동안 보관해요. 구매자의 이름, 이메일, 카드 정보와 아이에 관한 정보는 저장하지 않아요. 코드는 사용하시는 브라우저에도 저장돼요."],
  ja: ["おとながTingle Plusを購入するとき", "Tingle Plusの販売と決済はPaddle.comが行います。Paddleはメールアドレス、国、お支払い情報をたずね、Paddleのプライバシーポリシーにしたがって使います。決済画面は、おとなが購入ボタンを押したときだけひらき、その中でPaddleがCookieを使うことがあります。", "Paddleは、購入や返金があったことを私たちに知らせます。私たちは購入番号、日付、コード、そのコードでひらいた端末の数を、コードが有効なあいだ保存します。購入者の名前、メールアドレス、カード情報や、お子さまの情報は保存しません。コードはお使いのブラウザにも保存されます。"],
};
