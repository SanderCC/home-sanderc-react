import PageView from "@/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("privacy", "en");

export default function Page() {
    return <PageView page="privacy" lang="en" />;
}
