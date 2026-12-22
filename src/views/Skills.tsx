import Strengths from "@/components/Strengths";
import SubPage from "@/components/SubPage";
import Tags from "@/components/Tags";
import { home } from "@/data/home";
import { skillGroups } from "@/data/skills";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function Skills({ lang }: { lang: Lang }) {
    return (
        <SubPage page="skills" lang={lang}>
            <section className="section">
                <ul className="wrap lines">
                    {skillGroups[lang].map((group, i) => (
                        <li key={group.category} className="line">
                            <div>
                                <h2 className="h-item">{group.category}</h2>
                                <p>{home[lang].knowledge.rows[i].explanation}</p>
                            </div>
                            <Tags items={group.items} />
                        </li>
                    ))}
                </ul>
            </section>
            <Strengths lang={lang} title={ui[lang].strengths} />
        </SubPage>
    );
}
