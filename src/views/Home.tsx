import ExplainBar from "@/components/ExplainBar";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Portrait from "@/components/Portrait";
import { home } from "@/data/home";
import type { Lang } from "@/i18n/routes";
import AboutSection from "./home/AboutSection";
import HelpSection from "./home/HelpSection";
import KnowledgeSection from "./home/KnowledgeSection";
import ProcessSection from "./home/ProcessSection";
import ProjectsSection from "./home/ProjectsSection";
import SeoSection from "./home/SeoSection";

export default function Home({ lang }: { lang: Lang }) {
    const t = home[lang];
    const nav = [
        { href: "#help", label: t.nav.help },
        { href: "#projects", label: t.nav.projects },
        { href: "#process", label: t.nav.process },
        { href: "#knowledge", label: t.nav.knowledge },
        { href: "#about", label: t.nav.about },
    ];
    return (
        <>
            <Header lang={lang} path="/" items={nav}>
                <div className="wrap hero">
                    <div className="hero-text">
                        <h1>{t.hero.title}</h1>
                        <p className="lead">{t.hero.text}</p>
                        <div className="hero-actions">
                            <a className="btn btn-primary" href="#contact">
                                {t.hero.contact}
                            </a>
                            <a className="btn" href="#projects">
                                {t.hero.work}
                            </a>
                        </div>
                        <p className="hero-note">{t.hero.note}</p>
                    </div>
                    <div className="hero-photo">
                        <Portrait priority sizes="(min-width: 1000px) 500px, (min-width: 760px) 42vw, 290px" />
                    </div>
                </div>
            </Header>
            <ExplainBar lang={lang} text={t.explain} items={nav} />
            <main id="main">
                <HelpSection text={t.help} />

                <ProjectsSection lang={lang} text={t.projects} />

                <ProcessSection lang={lang} text={t.process} />

                <SeoSection text={t.seo} />

                <KnowledgeSection text={t.knowledge} />

                <AboutSection lang={lang} text={t.about} />
            </main>
            <Footer lang={lang} />
        </>
    );
}
