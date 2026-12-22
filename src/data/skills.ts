import type { Lang } from "@/i18n/routes";

export interface SkillGroup {
    category: string;
    items: string[];
}

const CLOUD_DEVOPS_ITEMS = [
    "Azure",
    "DevOps",
    "Infrastructure as Code (IaC)",
    "Server Deployment & Configuration",
    "Deployment & Cost Advisory",
    "Docker",
];

export const skillGroups: Record<Lang, SkillGroup[]> = {
    en: [
        { category: "Frontend", items: ["React", "Next.js", "Vue", "Angular", "JavaScript / TypeScript"] },
        { category: "Backend", items: ["C# / .NET", "Java / Spring", "Python", "PHP"] },
        { category: "Data & Messaging", items: ["SQL", "SQL Server", "MySQL", "MongoDB", "NoSQL", "RabbitMQ"] },
        { category: "Cloud & DevOps", items: CLOUD_DEVOPS_ITEMS },
        {
            category: "SEO & findability",
            items: [
                "Technical SEO",
                "Structured data (schema.org)",
                "Page titles & descriptions",
                "Sitemaps",
                "Multilingual SEO",
                "Page speed",
            ],
        },
    ],
    nl: [
        { category: "Front-end", items: ["React", "Next.js", "Vue", "Angular", "JavaScript / TypeScript"] },
        { category: "Back-end", items: ["C# / .NET", "Java / Spring", "Python", "PHP"] },
        { category: "Data & messaging", items: ["SQL", "SQL Server", "MySQL", "MongoDB", "NoSQL", "RabbitMQ"] },
        { category: "Cloud & DevOps", items: CLOUD_DEVOPS_ITEMS },
        {
            category: "SEO & vindbaarheid",
            items: [
                "Technische SEO",
                "Gestructureerde data (schema.org)",
                "Paginatitels & beschrijvingen",
                "Sitemaps",
                "Meertalige SEO",
                "Laadsnelheid",
            ],
        },
    ],
    fr: [
        { category: "Front-end", items: ["React", "Next.js", "Vue", "Angular", "JavaScript / TypeScript"] },
        { category: "Back-end", items: ["C# / .NET", "Java / Spring", "Python", "PHP"] },
        { category: "Données & messagerie", items: ["SQL", "SQL Server", "MySQL", "MongoDB", "NoSQL", "RabbitMQ"] },
        { category: "Cloud & DevOps", items: CLOUD_DEVOPS_ITEMS },
        {
            category: "SEO & visibilité",
            items: [
                "SEO technique",
                "Données structurées (schema.org)",
                "Titres & descriptions de page",
                "Sitemaps",
                "SEO multilingue",
                "Vitesse de chargement",
            ],
        },
    ],
};

export interface Favorite {
    label: string;
    value: string;
}

export const favorites: Record<Lang, Favorite[]> = {
    en: [
        { label: "Prefer to work with", value: ".NET & React" },
        { label: "Highly experienced in", value: ".NET & Vue.js" },
        { label: "Also strong in", value: "Azure, DevOps & server infrastructure" },
        { label: "Open to", value: "My first freelance projects alongside my day job, evenings & weekends" },
    ],
    nl: [
        { label: "Werk ik het liefst mee", value: ".NET & React" },
        { label: "Heel ervaren in", value: ".NET & Vue.js" },
        { label: "Ook sterk in", value: "Azure, DevOps & serverinfrastructuur" },
        { label: "Beschikbaar voor", value: "Mijn eerste projecten in bijberoep, ’s avonds en in het weekend" },
    ],
    fr: [
        { label: "Stack préféré", value: ".NET & React" },
        { label: "Très expérimenté en", value: ".NET & Vue.js" },
        { label: "Également solide en", value: "Azure, DevOps & infrastructure serveur" },
        {
            label: "Disponible pour",
            value: "Mes premiers projets comme indépendant complémentaire, en soirée et le week-end",
        },
    ],
};
