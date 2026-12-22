import type { ReactNode } from "react";
import { localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import LanguageLinks from "./LanguageLinks";
import Menu from "./Menu";
import NavLinks, { type NavItem } from "./NavLinks";

interface Props {
    lang: Lang;
    path: string;
    items: NavItem[];
    children: ReactNode;
}

export default function Header({ lang, path, items, children }: Props) {
    return (
        <header className="site-header">
            <div className="wrap topbar">
                <a className="brand" href={localizePath("/", lang)}>
                    Sander Constantin
                </a>
                <nav className="nav-wide" aria-label={ui[lang].mainNav}>
                    <NavLinks items={items} />
                </nav>
                <div className="langs-wide">
                    <LanguageLinks lang={lang} path={path} />
                </div>
                <Menu lang={lang} path={path} items={items} />
            </div>
            {children}
        </header>
    );
}
