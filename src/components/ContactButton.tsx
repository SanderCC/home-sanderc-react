import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { LINKEDIN_URL } from "@/lib/links";
import ExternalLink from "./ExternalLink";

export default function ContactButton({ lang }: { lang: Lang }) {
    return (
        <ExternalLink className="btn btn-primary" lang={lang} href={LINKEDIN_URL}>
            {ui[lang].contact.button}
        </ExternalLink>
    );
}
