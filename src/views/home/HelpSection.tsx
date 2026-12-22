import Explain from "@/components/Explain";
import type { HomeText } from "@/data/home";

export default function HelpSection({ text }: { text: HomeText["help"] }) {
    return (
        <section id="help" className="section">
            <div className="wrap stack-lg">
                <div className="stack">
                    <h2>{text.title}</h2>
                    <p className="lead muted">{text.intro}</p>
                </div>
                <ul className="lines">
                    {text.items.map((item) => (
                        <li key={item.title} className="line">
                            <h3 className="h-item">{item.title}</h3>
                            <div>
                                <Explain {...item} />
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
