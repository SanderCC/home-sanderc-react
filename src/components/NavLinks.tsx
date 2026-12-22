export interface NavItem {
    href: string;
    label: string;
    current?: boolean;
}

export default function NavLinks({ items }: { items: NavItem[] }) {
    return (
        <>
            {items.map((item) => (
                <a key={item.href} href={item.href} aria-current={item.current ? "page" : undefined}>
                    {item.label}
                </a>
            ))}
        </>
    );
}
