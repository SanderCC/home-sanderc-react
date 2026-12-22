import PageView from "@/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("portfolio", "en");

export default function Page() {
    return <PageView page="portfolio" lang="en" />;
}
