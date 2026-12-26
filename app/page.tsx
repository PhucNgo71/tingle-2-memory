import type { Metadata } from "next";
import Landing from "../components/Landing";

export const metadata: Metadata = {
  title: "Tingle: learn English, one city at a time",
  description: "A free game for kids. Spell a word, stamp your passport and fly to the next city. 25 cities, ten small games, no ads and no sign-up.",
  alternates: { canonical: "/" },
};

export default function Home() {
  return <Landing />;
}
