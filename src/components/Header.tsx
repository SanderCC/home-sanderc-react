import type { ReactNode } from "react";
import { localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import LanguageLinks from "./LanguageLinks";

export interface NavItem {
    href: string;
    label: string;
    current?: boolean;
}

interface Props {
    lang: Lang;
    path: string;
    items: NavItem[];
    children: ReactNode;
}

/** Phones get a native <details> menu, so it works before (and without) any JavaScript. */
export default function Header({ lang, path, items, children }: Props) {
    const t = ui[lang];
    const links = items.map((item) => (
        <a key={item.href} href={item.href} aria-current={item.current ? "page" : undefined}>
            {item.label}
        </a>
    ));
    return (
        <header className="site-header">
            <div className="wrap topbar">
                <a className="brand" href={localizePath("/", lang)}>
                    Sander Constantin
                </a>
                <nav className="nav-wide" aria-label={t.mainNav}>
                    {links}
                </nav>
                <div className="langs-wide">
                    <LanguageLinks lang={lang} path={path} />
                </div>
                <details className="menu">
                    <summary>
                        {t.menu}
                        <span className="menu-icon" aria-hidden="true" />
                    </summary>
                    <nav className="menu-panel" aria-label={t.mainNav}>
                        {links}
                        <LanguageLinks lang={lang} path={path} />
                    </nav>
                </details>
            </div>
            {children}
        </header>
    );
}
