import type { MetadataRoute } from "next";
import { PAGES, languageUrls, urlOf, type PageKey } from "@/lib/seo";
import { LANGS } from "@/i18n/routes";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages: PageKey[] = ["home", ...PAGES];
    return pages.flatMap((page) =>
        LANGS.map((lang) => ({ url: urlOf(page, lang), alternates: { languages: languageUrls(page) } })),
    );
}
