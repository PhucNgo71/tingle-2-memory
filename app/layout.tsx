import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { MOTION } from "./motion";

const nunito = Nunito({
  subsets: ["latin", "vietnamese"],
  display: "swap",
  variable: "--font-nunito",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tingle.digital"),
  title: "Tingle — Discover it. Play it. Remember it.",
  description:
    "Learn English in your browser with sketch cards, short vocabulary games, and daily recall.",
  openGraph: { siteName: "Tingle", type: "website", images: [{ url: "/map/share.jpg", width: 1200, height: 630, alt: "Tingle Map" }] },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: MOTION }} />
      </head>
      <body className={nunito.variable}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
