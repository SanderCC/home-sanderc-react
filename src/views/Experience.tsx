import Row from "@/components/Row";
import SubPage from "@/components/SubPage";
import { experience, otherExperience } from "@/data/experience";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function Experience({ lang }: { lang: Lang }) {
    const t = ui[lang];
    const period = (value: string) => value.replace("—", t.to);
    return (
        <SubPage page="experience" lang={lang}>
            <section className="section">
                <ul className="wrap lines">
                    {experience[lang].map((item) => (
                        <Row key={item.company} period={period(item.period)} title={item.company} subtitle={item.role}>
                            <ul className="bullets">
                                {item.bullets.map((b) => (
                                    <li key={b}>{b}</li>
                                ))}
                            </ul>
                        </Row>
                    ))}
                </ul>
            </section>
            <section className="section tint">
                <div className="wrap stack-lg">
                    <h2>{t.alsoDone}</h2>
                    <ul className="lines">
                        {otherExperience[lang].map((item) => (
                            <li key={item.title} className="row">
                                <span className="row-period">{period(item.period)}</span>
                                <h3 className="h-item">{item.title}</h3>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </SubPage>
    );
}
