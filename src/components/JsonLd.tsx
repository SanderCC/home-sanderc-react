import { structuredData, type PageKey } from "@/lib/seo";
import type { Lang } from "@/i18n/routes";

export default function JsonLd({ page, lang }: { page: PageKey; lang: Lang }) {
    const json = JSON.stringify(structuredData(page, lang)).replace(/</g, "\\u003c");
    return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
