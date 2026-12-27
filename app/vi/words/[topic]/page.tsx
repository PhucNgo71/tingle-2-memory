import { topicMeta, topicPage, topicParams } from "../../../topicPage";

export const dynamicParams = false;
export const generateStaticParams = topicParams;
export const generateMetadata = topicMeta("vi");
export default topicPage("vi");
