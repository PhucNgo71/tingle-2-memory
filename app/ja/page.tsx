import Landing from "../../components/Landing";
import { homeMeta } from "../homeMeta";

export const metadata = homeMeta("ja");

export default function Home() {
  return <Landing start="ja" />;
}
