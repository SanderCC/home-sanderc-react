import type { HomeText } from "@/data/home";
import { localizePath, type Lang } from "@/i18n/routes";

export default function AboutSection({ lang, text }: { lang: Lang; text: HomeText["about"] }) {
    return (
        <section id="about" className="section">
            <div className="wrap about">
                <div className="stack">
                    <h2>{text.title}</h2>
                    {text.paragraphs.map((p) => (
                        <p key={p}>{p}</p>
                    ))}
                </div>
                <div>
                    {/* Hidden on phones: the Experience page has the full list */}
                    <ul className="lines timeline">
                        {text.timeline.map((item) => (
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
                        <a className="link" href={localizePath("/experience", lang)}>
                            {text.allExperience}
                        </a>
                        <a className="link" href={localizePath("/education", lang)}>
                            {text.allEducation}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
