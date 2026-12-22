import ExternalLink from "@/components/ExternalLink";
import { localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";
import { pageNav } from "@/lib/nav";

const LINKEDIN = "https://www.linkedin.com/in/sanderconstantin/";

export default function Footer({ lang }: { lang: Lang }) {
    const t = ui[lang];
    return (
        <footer id="contact" className="site-footer">
            <div className="wrap stack">
                <h2>{t.contact.title}</h2>
                <p className="lead">{t.contact.text}</p>
                <ExternalLink className="btn btn-primary" lang={lang} href={LINKEDIN}>
                    {t.contact.button}
                </ExternalLink>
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
                        <ExternalLink lang={lang} href="https://github.com/SanderCC">
                            GitHub
                        </ExternalLink>
                        <ExternalLink lang={lang} href={LINKEDIN}>
                            LinkedIn
                        </ExternalLink>
                    </span>
                </div>
            </div>
        </footer>
    );
}
