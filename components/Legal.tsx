import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { seller, sellerReady } from "../content/seller";
import { pagesOpen } from "../lib/plus";
import { PLUS_HOME, PLUS_PAGES } from "./plusHome";
import w from "./WordTopic.module.css";
import p from "./Privacy.module.css";
import s from "./Legal.module.css";

// A buyer must be able to read who sells.
if (PLUS_PAGES && !sellerReady) throw new Error('content/seller.ts: the name and the address of the seller are missing. Fill them in before "stage" in content/plus.json leaves "off".');

const PAGES = [["/plus", "Tingle Plus"], ["/terms", "Terms"], ["/refunds", "Refunds"], ["/privacy", "Privacy"]];
export const legalMetadata = (title: string, description: string): Metadata => ({ title: `${title} | Tingle`, description, robots: PLUS_PAGES ? undefined : { index: false, follow: false } });

const Fill = ({ value, blank }: { value: string; blank: string }) => (value ? <>{value}</> : <mark className={s.blank}>{blank}</mark>);
export const SellerName = () => <Fill value={seller.name} blank="full legal name" />;
export const SellerAddress = () => <Fill value={seller.address} blank="address" />;
export const Price = () => <>{PLUS_HOME.en.price}</>;
export const Email = () => <a className={s.inline} href={`mailto:${seller.email}`}>{seller.email}</a>;

export default function Legal({ title, current, children }: { title: string; current: string; children: ReactNode }) {
  if (!pagesOpen) notFound();
  return (
    <main className={w.page} lang="en">
      <header className={w.header}><a href="/" aria-label="Tingle"><img src="/tingle-logo.png" alt="Tingle" width={85} height={30} /></a></header>
      <section className={w.top}>
        <h1>{title}</h1>
        <nav className={w.langs} aria-label="About buying">{PAGES.map(([href, label]) => <a key={href} href={href} aria-current={href === current ? "page" : undefined}>{label}</a>)}</nav>
      </section>
      <article className={`${p.text} ${s.text}`}>{children}<p className={p.date}>Updated {seller.updated}</p></article>
    </main>
  );
}
