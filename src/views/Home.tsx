import ExplainSwitch from "@/components/ExplainSwitch";
import Explain from "@/components/Explain";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Portrait from "@/components/Portrait";
import Screenshot from "@/components/Screenshot";
import Tags from "@/components/Tags";
import { home } from "@/data/home";
import { localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function Home({ lang }: { lang: Lang }) {
    const t = home[lang];
    const u = ui[lang];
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
                            <a className="btn btn-primary" href="#contact">{t.hero.contact}</a>
                            <a className="btn" href="#projects">{t.hero.work}</a>
                        </div>
                        <p className="hero-note">{t.hero.note}</p>
                    </div>
                    <div className="hero-photo">
                        <Portrait priority sizes="(min-width: 1000px) 500px, (min-width: 760px) 42vw, 290px" />
                    </div>
                </div>
            </Header>
            <ExplainSwitch text={t.explain} />
            <main id="main">
                <section id="help" className="section">
                    <div className="wrap stack-lg">
                        <div className="stack">
                            <h2>{t.help.title}</h2>
                            <p className="lead muted">{t.help.intro}</p>
                        </div>
                        <ul className="lines">
                            {t.help.items.map((item) => (
                                <li key={item.title} className="line">
                                    <h3 className="h-item">{item.title}</h3>
                                    <div><Explain {...item} /></div>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="projects" className="section tint">
                    <div className="wrap stack-lg">
                        <div className="stack">
                            <h2>{t.projects.title}</h2>
                            <p className="lead muted">{t.projects.intro}</p>
                        </div>
                        <div className="featured">
                            {t.projects.featured.map((p) => (
                                <article key={p.url} className="feature">
                                    <Screenshot image={p.image} alt={`${u.screenshotOf} ${p.title}`} sizes="(min-width: 1160px) 620px, (min-width: 900px) 55vw, calc(100vw - 40px)" />
                                    <div className="feature-text">
                                        <h3 className="h-project">{p.title}</h3>
                                        <Explain {...p}>{p.tags && <Tags items={p.tags} />}</Explain>
                                        <a className="link" href={p.url}>{u.visit} {p.title}</a>
                                    </div>
                                </article>
                            ))}
                        </div>
                        <div className="cards">
                            {t.projects.more.map((p) => (
                                <article key={p.url} className="card">
                                    <Screenshot image={p.image} alt={`${u.screenshotOf} ${p.title}`} sizes="(min-width: 1160px) 340px, (min-width: 700px) 45vw, calc(100vw - 40px)" />
                                    <h3 className="h-item">{p.title}</h3>
                                    <Explain {...p} />
                                    <a className="link" href={p.url}>{u.visit} {p.title}</a>
                                </article>
                            ))}
                        </div>
                    </div>
                </section>

                <section id="process" className="section">
                    <div className="wrap stack-lg">
                        <h2>{t.process.title}</h2>
                        <ol className="steps">
                            {t.process.steps.map((step, i) => (
                                <li key={step.title}>
                                    <span className="step-nr" aria-hidden="true">{i + 1}</span>
                                    <h3 className="h-item">{step.title}</h3>
                                    <Explain {...step} />
                                </li>
                            ))}
                        </ol>
                    </div>
                </section>

                <section id="seo" className="section sky">
                    <div className="wrap stack-lg">
                        <div className="stack">
                            <h2>{t.seo.title}</h2>
                            <p className="lead">{t.seo.intro}</p>
                        </div>
                        <ul className="thirds">
                            {t.seo.items.map((item) => (
                                <li key={item.title}>
                                    <h3 className="h-item">{item.title}</h3>
                                    <Explain {...item} />
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>

                <section id="knowledge" className="section dark">
                    <div className="wrap stack-lg">
                        <div className="stack">
                            <h2>{t.knowledge.title}</h2>
                            <p className="lead">{t.knowledge.intro}</p>
                        </div>
                        <dl className="stack-list">
                            {t.knowledge.rows.map((row) => (
                                <div key={row.title}>
                                    <dt><span className="h-item">{row.title}</span><span>{row.explanation}</span></dt>
                                    <dd>{row.items}</dd>
                                </div>
                            ))}
                        </dl>
                    </div>
                </section>

                <section id="about" className="section">
                    <div className="wrap about">
                        <div className="stack">
                            <h2>{t.about.title}</h2>
                            {t.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
                        </div>
                        <div>
                            <ul className="lines">
                                {t.about.timeline.map((item) => (
                                    <li key={item.title} className="brief">
                                        <span className="row-period">{item.period}</span>
                                        <div>
                                            <h3 className="h-small">{item.title}</h3>
                                            <p>{item.text}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                            <div className="more-links">
                                <a className="link" href={localizePath("/experience", lang)}>{t.about.allExperience}</a>
                                <a className="link" href={localizePath("/education", lang)}>{t.about.allEducation}</a>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer lang={lang} />
        </>
    );
}
