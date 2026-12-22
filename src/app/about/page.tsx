import PageView from "@/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("about", "en");

export default function Page() {
    return <PageView page="about" lang="en" />;
}
