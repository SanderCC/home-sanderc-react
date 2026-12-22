import PageView from "@/views";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("skills", "en");

export default function Page() {
    return <PageView page="skills" lang="en" />;
}
