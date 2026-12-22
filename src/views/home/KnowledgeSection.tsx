import Fold from "@/components/Fold";
import type { HomeText } from "@/data/home";

export default function KnowledgeSection({ text }: { text: HomeText["knowledge"] }) {
    return (
        <section id="knowledge" className="section dark">
            <div className="wrap stack-lg">
                <div className="stack">
                    <h2>{text.title}</h2>
                    <p className="lead">{text.intro}</p>
                </div>
                <ul className="stack-list">
                    {text.rows.map((row) => (
                        <li key={row.title}>
                            <Fold title={row.title} note={row.explanation}>
                                {row.items}
                            </Fold>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
