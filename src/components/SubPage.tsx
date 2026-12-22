import type { ReactNode } from "react";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { pageNav, pathOf } from "@/lib/nav";
import type { PageSlug } from "@/lib/seo";
import Footer from "./Footer";
import Header from "./Header";

export default function SubPage({ page, lang, children }: { page: PageSlug; lang: Lang; children: ReactNode }) {
    const { title, intro } = ui[lang].pages[page];
    return (
        <>
            <Header lang={lang} path={pathOf(page)} items={pageNav(lang, page)}>
                <div className="wrap page-intro">
                    <h1>{title}</h1>
                    <p className="lead">{intro}</p>
                </div>
            </Header>
            <main id="main">{children}</main>
            <Footer lang={lang} />
        </>
    );
}
