import type { HomeText } from "@/data/home";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import Menu from "./Menu";
import NavLinks, { type NavItem } from "./NavLinks";

interface Props {
    lang: Lang;
    text: HomeText["explain"];
    items: NavItem[];
}

/** Stays on screen while scrolling. The navigation joins in once the header is out of view (.stuck, see site.js). */
export default function ExplainBar({ lang, text, items }: Props) {
    return (
        <div className="explain-bar">
            <div className="wrap explain-inner">
                <span className="explain-label" aria-hidden="true">
                    {text.label}
                </span>
                <div className="explain-switch" role="group" aria-label={text.group}>
                    <button type="button" data-explain="plain" aria-pressed="true">
                        {text.plain}
                    </button>
                    <button type="button" data-explain="tech" aria-pressed="false">
                        {text.tech}
                    </button>
                </div>
                <nav className="nav-wide" aria-label={ui[lang].mainNav}>
                    <NavLinks items={items} />
                </nav>
                <Menu lang={lang} path="/" items={items} compact />
            </div>
        </div>
    );
}
