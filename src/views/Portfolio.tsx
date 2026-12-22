import ExternalLink from "@/components/ExternalLink";
import Screenshot from "@/components/Screenshot";
import SubPage from "@/components/SubPage";
import Tags from "@/components/Tags";
import { projects } from "@/data/projects";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function Portfolio({ lang }: { lang: Lang }) {
    const t = ui[lang];
    return (
        <SubPage page="portfolio" lang={lang}>
            <section className="section">
                <div className="wrap projects">
                    {projects[lang].map((p, i) => (
                        <article key={p.url} className="card">
                            <Screenshot
                                image={p.image}
                                alt={p.internal ? p.name : `${t.screenshotOf} ${p.name}`}
                                eager={i === 0}
                                sizes="(min-width: 1160px) 520px, (min-width: 860px) 46vw, calc(100vw - 40px)"
                            />
                            <h2 className="h-project">{p.name}</h2>
                            <p>{p.description}</p>
                            <Tags items={p.tags} />
                            <ExternalLink className="link" lang={lang} href={p.url}>
                                {t.visit} {p.name}
                            </ExternalLink>
                        </article>
                    ))}
                </div>
            </section>
        </SubPage>
    );
}
