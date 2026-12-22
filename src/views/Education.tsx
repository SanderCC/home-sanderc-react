import Row from "@/components/Row";
import SubPage from "@/components/SubPage";
import { education, languages } from "@/data/education";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function Education({ lang }: { lang: Lang }) {
    const t = ui[lang];
    return (
        <SubPage page="education" lang={lang}>
            <section className="section">
                <ul className="wrap lines">
                    {education[lang].map((item) => (
                        <Row
                            key={item.school}
                            period={item.period.replace("—", t.to)}
                            title={item.program}
                            subtitle={item.school}
                        />
                    ))}
                </ul>
            </section>
            <section className="section tint">
                <div className="wrap stack-lg">
                    <h2>{t.languages}</h2>
                    <ul className="languages">
                        {languages[lang].map((item) => (
                            <li key={item.name}>
                                <h3 className="h-item">{item.name}</h3>
                                {item.note && <p>{item.note}</p>}
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </SubPage>
    );
}
