import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import LanguageLinks from "./LanguageLinks";
import NavLinks, { type NavItem } from "./NavLinks";

interface Props {
    lang: Lang;
    path: string;
    items: NavItem[];
    /** Shows only the icon, for the narrow bar that stays on screen. */
    compact?: boolean;
}

/** The phone menu. A native <details>, so it works before (and without) any JavaScript. */
export default function Menu({ lang, path, items, compact }: Props) {
    const t = ui[lang];
    return (
        <details className="menu">
            <summary>
                <span className={compact ? "sr-only" : undefined}>{t.menu}</span>
                <span className="menu-icon" aria-hidden="true" />
            </summary>
            <nav className="menu-panel" aria-label={t.mainNav}>
                <NavLinks items={items} />
                <LanguageLinks lang={lang} path={path} />
            </nav>
        </details>
    );
}
