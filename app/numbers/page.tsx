import type { Metadata } from "next";
import { totals } from "../../lib/count";
import { wishes } from "../../lib/wish";
import s from "./numbers.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Số người chơi | Tingle", robots: { index: false, follow: false } };

const GOAL = 10_000, PUZZLES = 500;

export default async function Numbers() {
  const [now, wish] = await Promise.all([totals(), wishes()]);
  const show = (n: number) => n.toLocaleString("vi-VN");
  return (
    <main className={s.page} lang="vi">
      <a href="/vi"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a>
      {now ? <>
        <h1>{show(now.players)} người chơi</h1>
        <div className={s.bar} role="img" aria-label={`${show(now.players)} trên ${show(GOAL)}`}><i style={{ width: `${Math.min(100, (now.players / GOAL) * 100)}%` }} /></div>
        <p>{now.players < GOAL ? `Còn ${show(GOAL - now.players)} nữa là tới ${show(GOAL)}.` : `Đã qua mốc ${show(GOAL)}.`}</p>
        <p>{show(now.games)} trò chơi đã chơi xong.</p>
      </> : <><h1>Chưa có số liệu</h1><p>Kho lưu số chưa được nối với trang, hoặc đang không trả lời.</p></>}
      {wish && <section>
        <h2>{show(wish.people)} người đăng ký nhận tin</h2>
        <p>Số người muốn có mỗi hình bằng giấy:</p>
        <ul className={s.wishes}>{wish.pictures.map(([word, n]) => <li key={word}><img src={`/archive-images/v1/cards/${word}.webp`} alt="" width={44} height={44} /><b>{word}</b><span>{show(n)} / {PUZZLES}</span></li>)}</ul>
      </section>}
      <p className={s.note}>Mỗi thiết bị tính là một người chơi, một lần duy nhất. Nhiều bé chung một máy vẫn là một. Bộ đếm không lưu tên, địa điểm hay thời gian của ai.</p>
    </main>
  );
}
