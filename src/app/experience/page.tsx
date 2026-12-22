import PageView from "@/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("experience", "en");

export default function Page() {
    return <PageView page="experience" lang="en" />;
}
