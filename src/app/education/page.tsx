import PageView from "@/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("education", "en");

export default function Page() {
    return <PageView page="education" lang="en" />;
}
