import Explain from "@/components/Explain";
import Fold from "@/components/Fold";
import type { HomeText } from "@/data/home";

export default function SeoSection({ text }: { text: HomeText["seo"] }) {
    return (
        <section id="seo" className="section sky">
            <div className="wrap stack-lg">
                <div className="stack">
                    <h2>{text.title}</h2>
                    <p className="lead">{text.intro}</p>
                </div>
                <ul className="thirds">
                    {text.items.map((item) => (
                        <li key={item.title}>
                            <Fold title={item.title}>
                                <Explain {...item} />
                            </Fold>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
