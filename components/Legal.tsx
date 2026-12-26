import type { Metadata } from "next";
import type { ReactNode } from "react";
import { seller, sellerReady } from "../content/seller";
import s from "./Legal.module.css";

const PAGES = [["/terms", "Terms"], ["/refunds", "Refunds"], ["/privacy", "Privacy"]];

export const legalMetadata = (title: string, description: string): Metadata => ({
  title: `${title} | Tingle`,
  description,
  robots: sellerReady ? undefined : { index: false, follow: false },
});

/** A value from content/seller.ts, or a marked blank while it is empty. */
export const Fill = ({ value, blank }: { value: string; blank: string }) => (value ? <>{value}</> : <mark className={s.blank}>{blank}</mark>);
export const SellerName = () => <Fill value={seller.name} blank="your full legal name" />;
export const SellerAddress = () => <Fill value={seller.address} blank="your address" />;
export const Price = () => <Fill value={seller.price} blank="price in USD" />;
export const Email = () => (seller.email ? <a href={`mailto:${seller.email}`}>{seller.email}</a> : <mark className={s.blank}>your contact email</mark>);

export default function Legal({ title, current, children }: { title: string; current: string; children: ReactNode }) {
  return (
    <main className={s.page}>
      <header className={s.header}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <a href="/" aria-label="Tingle home"><img src="/tingle-wordmark-official.png" alt="Tingle" width={90} height={30} /></a>
        <nav aria-label="Legal pages">{PAGES.map(([href, label]) => <a key={href} href={href} aria-current={href === current ? "page" : undefined}>{label}</a>)}</nav>
      </header>
      <article className={s.text}>
        <h1>{title}</h1>
        <p className={s.date}>Last updated {seller.updated}</p>
        {children}
      </article>
    </main>
  );
}
