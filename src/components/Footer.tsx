import ContactButton from "@/components/ContactButton";
import { GITHUB_URL, LINKEDIN_URL } from "@/lib/links";
import ExternalLink from "@/components/ExternalLink";
import { localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { pageNav, pathOf } from "@/lib/nav";

export default function Footer({ lang }: { lang: Lang }) {
    const t = ui[lang];
    return (
        <footer id="contact" className="site-footer">
            <div className="wrap stack">
                <h2>{t.contact.title}</h2>
                <p className="lead">{t.contact.text}</p>
                <ContactButton lang={lang} />
                <nav className="footer-nav" aria-label={t.allPages}>
                    {pageNav(lang).map((item) => (
                        <a key={item.href} href={item.href}>
                            {item.label}
                        </a>
                    ))}
                </nav>
                <div className="footer-row">
                    <span>
                        © {new Date().getFullYear()} Sander Constantin, {t.country}
                    </span>
                    <span className="footer-social">
                        <a href={localizePath(pathOf("privacy"), lang)}>{t.nav.privacy}</a>
                        <ExternalLink lang={lang} href={GITHUB_URL}>
                            GitHub
                        </ExternalLink>
                        <ExternalLink lang={lang} href={LINKEDIN_URL}>
                            LinkedIn
                        </ExternalLink>
                    </span>
                </div>
            </div>
        </footer>
    );
}
