import type { ReactNode } from "react";

/** One dated line in a career or education list. */
export default function Row({
    period,
    title,
    subtitle,
    children,
}: {
    period: string;
    title: string;
    subtitle?: string;
    children?: ReactNode;
}) {
    return (
        <li className="row">
            <span className="row-period">{period}</span>
            <div className="row-body">
                <h2 className="h-item">{title}</h2>
                {subtitle && <p className="row-sub">{subtitle}</p>}
                {children}
            </div>
        </li>
    );
}
