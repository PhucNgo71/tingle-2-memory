import type { Metadata } from "next";
import { totals } from "../../lib/count";
import s from "./numbers.module.css";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Số người chơi | Tingle", robots: { index: false, follow: false } };

const GOAL = 10_000;

export default async function Numbers() {
  const now = await totals();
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
      <p className={s.note}>Mỗi thiết bị tính là một người chơi, một lần duy nhất. Nhiều bé chung một máy vẫn là một. Trang không lưu tên, địa điểm hay thời gian của ai.</p>
    </main>
  );
}
