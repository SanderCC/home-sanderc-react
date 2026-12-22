import Portrait from "@/components/Portrait";
import Strengths from "@/components/Strengths";
import SubPage from "@/components/SubPage";
import type { Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

export default function About({ lang }: { lang: Lang }) {
    return (
        <SubPage page="about" lang={lang}>
            <section className="section">
                <div className="wrap bio">
                    <div className="stack">
                        {ui[lang].bio.map((p) => (
                            <p key={p} className="lead">
                                {p}
                            </p>
                        ))}
                    </div>
                    <div className="bio-photo">
                        <Portrait sizes="(min-width: 760px) 400px, 80vw" />
                    </div>
                </div>
            </section>
            <Strengths lang={lang} title={ui[lang].inShort} />
        </SubPage>
    );
}
