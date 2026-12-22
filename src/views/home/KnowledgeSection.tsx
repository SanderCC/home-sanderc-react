import type { HomeText } from "@/data/home";

export default function KnowledgeSection({ text }: { text: HomeText["knowledge"] }) {
    return (
        <section id="knowledge" className="section dark">
            <div className="wrap stack-lg">
                <div className="stack">
                    <h2>{text.title}</h2>
                    <p className="lead">{text.intro}</p>
                </div>
                <dl className="stack-list">
                    {text.rows.map((row) => (
                        <div key={row.title}>
                            <dt>
                                <span className="h-item">{row.title}</span>
                                <span>{row.explanation}</span>
                            </dt>
                            <dd>{row.items}</dd>
                        </div>
                    ))}
                </dl>
            </div>
        </section>
    );
}
