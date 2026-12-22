import type { ReactNode } from "react";

/**
 * Folded on phones, always open on larger screens (see site.js). Written as open in the HTML,
 * so everything stays readable without JavaScript.
 */
export default function Fold({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
    return (
        <details className="fold" open>
            <summary>
                <h3 className="h-item">{title}</h3>
                {note && <p className="fold-note">{note}</p>}
            </summary>
            <div className="fold-body">{children}</div>
        </details>
    );
}
