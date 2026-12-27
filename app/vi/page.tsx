import Landing from "../../components/Landing";
import { homeMeta } from "../homeMeta";

export const metadata = homeMeta("vi");

export default function Home() {
  return <Landing start="vi" />;
}
