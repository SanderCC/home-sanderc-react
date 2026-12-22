import Explain from "@/components/Explain";
import type { HomeText } from "@/data/home";

export default function ProcessSection({ text }: { text: HomeText["process"] }) {
    return (
        <section id="process" className="section">
            <div className="wrap stack-lg">
                <h2>{text.title}</h2>
                <ol className="steps">
                    {text.steps.map((step, i) => (
                        <li key={step.title}>
                            <span className="step-nr" aria-hidden="true">
                                {i + 1}
                            </span>
                            <h3 className="h-item">{step.title}</h3>
                            <Explain {...step} />
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
