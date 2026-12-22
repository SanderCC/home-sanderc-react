import { favorites } from "@/data/skills";
import type { Lang } from "@/i18n/routes";

export default function Strengths({ lang, title }: { lang: Lang; title: string }) {
    return (
        <section className="section tint">
            <div className="wrap stack-lg">
                <h2>{title}</h2>
                <dl className="strengths">
                    {favorites[lang].map((f) => (
                        <div key={f.label}>
                            <dt>{f.label}</dt>
                            <dd>{f.value}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
