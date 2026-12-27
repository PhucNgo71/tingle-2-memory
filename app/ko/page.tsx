import Landing from "../../components/Landing";
import { homeMeta } from "../homeMeta";

export const metadata = homeMeta("ko");

export default function Home() {
  return <Landing start="ko" />;
}
