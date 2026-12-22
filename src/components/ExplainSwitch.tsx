import type { HomeText } from "@/data/home";

export default function ExplainSwitch({ text }: { text: HomeText["explain"] }) {
    return (
        <div className="explain-bar">
            <div className="wrap explain-inner">
                <span className="explain-label" aria-hidden="true">
                    {text.label}
                </span>
                <div className="explain-switch" role="group" aria-label={text.group}>
                    <button type="button" data-explain="plain" aria-pressed="true">
                        {text.plain}
                    </button>
                    <button type="button" data-explain="tech" aria-pressed="false">
                        {text.tech}
                    </button>
                </div>
            </div>
        </div>
    );
}
