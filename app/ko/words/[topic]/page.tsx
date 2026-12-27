import { topicMeta, topicPage, topicParams } from "../../../topicPage";

export const dynamicParams = false;
export const generateStaticParams = topicParams;
export const generateMetadata = topicMeta("ko");
export default topicPage("ko");
