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
                <a className="btn btn-primary" href={LINKEDIN}>{t.contact.button}</a>
                <nav className="footer-nav" aria-label={t.allPages}>
                    {pageNav(lang).map((item) => (
                        <a key={item.href} href={item.href}>{item.label}</a>
                    ))}
                </nav>
                <div className="footer-row">
                    <span>© {new Date().getFullYear()} Sander Constantin, {t.country}</span>
                    <span className="footer-social">
                        <a href="https://github.com/SanderCC">GitHub</a>
                        <a href={LINKEDIN}>LinkedIn</a>
                    </span>
                </div>
            </div>
        </footer>
    );
}
