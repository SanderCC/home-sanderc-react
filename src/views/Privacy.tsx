import SubPage from "@/components/SubPage";
import { PRIVACY } from "@/data/privacy";
import type { Lang } from "@/i18n/routes";

export default function Privacy({ lang }: { lang: Lang }) {
    return (
        <SubPage page="privacy" lang={lang}>
            <div className="section">
                <div className="wrap prose">
                    {PRIVACY[lang].map(({ title, text }) => (
                        <section key={title}>
                            <h2>{title}</h2>
                            <p>{text}</p>
                        </section>
                    ))}
                </div>
            </div>
        </SubPage>
    );
}
