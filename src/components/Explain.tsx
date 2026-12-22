import type { ReactNode } from "react";

/** Both explanations are in the page; CSS shows the one picked in the ExplainSwitch. */
export default function Explain({ plain, tech, children }: { plain: string; tech: string; children?: ReactNode }) {
    return (
        <>
            <p className="only-plain">{plain}</p>
            <div className="only-tech">
                <p>{tech}</p>
                {children}
            </div>
        </>
    );
}
