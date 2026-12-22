import type { ReactNode } from "react";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

interface Props {
    href: string;
    lang: Lang;
    className?: string;
    children: ReactNode;
}

/** Every link to another website goes through here: it opens in a new tab and tells screen readers so. */
export default function ExternalLink({ href, lang, className, children }: Props) {
    return (
        <a href={href} className={className} target="_blank" rel="noopener">
            {children}
            <span className="sr-only"> {ui[lang].newTab}</span>
        </a>
    );
}
