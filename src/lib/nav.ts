import { localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import type { PageKey } from "./seo";

const ORDER: PageKey[] = ["home", "experience", "education", "skills", "portfolio", "about"];

export const pathOf = (page: PageKey) => (page === "home" ? "/" : `/${page}`);

export function pageNav(lang: Lang, current?: PageKey) {
    return ORDER.map((page) => ({
        href: localizePath(pathOf(page), lang),
        label: ui[lang].nav[page],
        current: page === current,
    }));
}
