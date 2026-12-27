import Landing from "../../components/Landing";
import { homeData, homeMeta } from "../homeMeta";

export const metadata = homeMeta("ja");

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: homeData("ja") }} />
      <Landing start="ja" />
    </>
  );
}
