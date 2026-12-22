import ContactButton from "@/components/ContactButton";
import ExternalLink from "@/components/ExternalLink";
import Explain from "@/components/Explain";
import Screenshot from "@/components/Screenshot";
import Tags from "@/components/Tags";
import type { HomeText } from "@/data/home";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function ProjectsSection({ lang, text }: { lang: Lang; text: HomeText["projects"] }) {
    return (
        <section id="projects" className="section tint">
            <div className="wrap stack-lg">
                <div className="stack">
                    <h2>{text.title}</h2>
                    <p className="lead muted">{text.intro}</p>
                </div>
                <div className="featured">
                    {text.featured.map((p) => (
                        <article key={p.url} className="feature">
                            <Screenshot
                                image={p.image}
                                alt={`${ui[lang].screenshotOf} ${p.title}`}
                                sizes="(min-width: 1160px) 620px, (min-width: 900px) 55vw, calc(100vw - 40px)"
                            />
                            <div className="feature-text">
                                <h3 className="h-project">{p.title}</h3>
                                <Explain {...p}>{p.tags && <Tags items={p.tags} />}</Explain>
                                <ExternalLink className="link" lang={lang} href={p.url}>
                                    {ui[lang].visit} {p.title}
                                </ExternalLink>
                            </div>
                        </article>
                    ))}
                </div>
                {/* Without screenshots on phones: those are on the portfolio page */}
                <div className="cards">
                    {text.more.map((p) => (
                        <article key={p.url} className="card">
                            <Screenshot
                                image={p.image}
                                alt={`${ui[lang].screenshotOf} ${p.title}`}
                                sizes="(min-width: 1160px) 340px, 45vw"
                            />
                            <h3 className="h-item">{p.title}</h3>
                            <Explain {...p} />
                            <ExternalLink className="link" lang={lang} href={p.url}>
                                {ui[lang].visit} {p.title}
                            </ExternalLink>
                        </article>
                    ))}
                </div>
                <div className="phone-only">
                    <ContactButton lang={lang} />
                </div>
            </div>
        </section>
    );
}
