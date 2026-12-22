import type { Metadata } from "next";
import { GITHUB_URL, LINKEDIN_URL } from "./links";
import { pathOf } from "./nav";
import { localizePath, DEFAULT_LANG, LANGS, type Lang } from "@/i18n/routes";

export const SITE_URL = "https://sanderc.net";
const SITE_NAME = "Sander Constantin";

export const PAGES = ["experience", "education", "skills", "portfolio", "about", "privacy"] as const;
export type PageSlug = (typeof PAGES)[number];
export type PageKey = PageSlug | "home";

const OG_LOCALE: Record<Lang, string> = { en: "en_GB", nl: "nl_BE", fr: "fr_BE" };

/** Per page and language: [title, description]. Keep titles under ~60 and descriptions under ~160 characters. */
const COPY: Record<Lang, Record<PageKey, [string, string]>> = {
    en: {
        home: [
            "Sander Constantin | Software engineer in Belgium",
            "Sander Constantin builds web applications, websites and dashboards with .NET, React and Azure. Based in Belgium and looking for part-time freelance projects.",
        ],
        experience: [
            "Experience | Sander Constantin",
            "Where Sander Constantin has worked as a full stack developer and analyst: 3P, Bel'Maison, Xplore Group and WorldEscrow.",
        ],
        education: [
            "Education and languages | Sander Constantin",
            "Bachelor in Applied Computer Science at Karel de Grote Hogeschool, earlier studies, and the languages Sander Constantin speaks: Dutch, English and French.",
        ],
        skills: [
            "Skills: .NET, React, Azure and more | Sander Constantin",
            "The languages, frameworks and tools Sander Constantin builds with: .NET, React, Vue, Java, SQL Server, Docker, Azure, DevOps and SEO.",
        ],
        portfolio: [
            "Portfolio | Sander Constantin",
            "Live projects by Sander Constantin: route planning, meal planning, IoT monitoring, real estate, sports federation and radio platforms.",
        ],
        about: [
            "About | Sander Constantin",
            "Who Sander Constantin is: a software engineer in Belgium who works with .NET and React, and uses AI to build larger applications in less time.",
        ],
        privacy: [
            "Privacy | Sander Constantin",
            "What sanderc.net measures about your visit, what is not kept, where the data is stored and for how long. No cookies and no advertising.",
        ],
    },
    nl: {
        home: [
            "Sander Constantin | Software engineer in België",
            "Sander Constantin bouwt webapplicaties, websites en dashboards met .NET, React en Azure. Vanuit België, op zoek naar eerste projecten in bijberoep.",
        ],
        experience: [
            "Ervaring | Sander Constantin",
            "Waar Sander Constantin werkte als full stack developer en analist: 3P, Bel'Maison, Xplore Group en WorldEscrow.",
        ],
        education: [
            "Opleiding en talen | Sander Constantin",
            "Bachelor Toegepaste Informatica aan Karel de Grote Hogeschool, eerdere opleidingen en de talen die Sander Constantin spreekt: Nederlands, Engels en Frans.",
        ],
        skills: [
            "Vaardigheden: .NET, React, Azure en meer | Sander Constantin",
            "De talen, frameworks en tools waarmee Sander Constantin bouwt: .NET, React, Vue, Java, SQL Server, Docker, Azure, DevOps en SEO.",
        ],
        portfolio: [
            "Portfolio | Sander Constantin",
            "Live projecten van Sander Constantin: routeplanning, maaltijdplanning, IoT-monitoring, vastgoed, een sportfederatie en een radioplatform.",
        ],
        about: [
            "Over mij | Sander Constantin",
            "Wie is Sander Constantin? Een software engineer in België die met .NET en React werkt en met AI grotere applicaties bouwt in minder tijd.",
        ],
        privacy: [
            "Privacy | Sander Constantin",
            "Wat sanderc.net over je bezoek meet, wat niet bewaard wordt, waar de gegevens staan en hoelang. Zonder cookies en zonder reclame.",
        ],
    },
    fr: {
        home: [
            "Sander Constantin | Ingénieur logiciel en Belgique",
            "Sander Constantin crée des applications web, des sites et des tableaux de bord avec .NET, React et Azure. En Belgique, pour projets à titre complémentaire.",
        ],
        experience: [
            "Expérience | Sander Constantin",
            "Le parcours de Sander Constantin comme développeur full stack et analyste : 3P, Bel'Maison, Xplore Group et WorldEscrow.",
        ],
        education: [
            "Formation et langues | Sander Constantin",
            "Bachelier en informatique appliquée à la Karel de Grote Hogeschool, études antérieures et langues parlées : néerlandais, anglais et français.",
        ],
        skills: [
            "Compétences : .NET, React, Azure | Sander Constantin",
            "Les langages, frameworks et outils de Sander Constantin : .NET, React, Vue, Java, SQL Server, Docker, Azure, DevOps et SEO.",
        ],
        portfolio: [
            "Portfolio | Sander Constantin",
            "Projets en ligne de Sander Constantin : itinéraires, planning des repas, suivi IoT, immobilier, fédération sportive et plateforme radio.",
        ],
        about: [
            "À propos | Sander Constantin",
            "Qui est Sander Constantin ? Un ingénieur logiciel en Belgique qui travaille avec .NET et React et utilise l'IA pour développer plus vite.",
        ],
        privacy: [
            "Confidentialité | Sander Constantin",
            "Ce que sanderc.net mesure lors de votre visite, ce qui n'est pas conservé, où sont les données et pour combien de temps. Sans cookies ni publicité.",
        ],
    },
};

export const urlOf = (page: PageKey, lang: Lang) => SITE_URL + localizePath(pathOf(page), lang);

/** hreflang map: every language version plus the fallback for everyone else. */
export function languageUrls(page: PageKey): Record<string, string> {
    const urls: Record<string, string> = Object.fromEntries(LANGS.map((l) => [l, urlOf(page, l)]));
    urls["x-default"] = urlOf(page, DEFAULT_LANG);
    return urls;
}

export function pageMetadata(page: PageKey, lang: Lang): Metadata {
    const [title, description] = COPY[lang][page];
    return {
        title: { absolute: title },
        description,
        alternates: { canonical: urlOf(page, lang), languages: languageUrls(page) },
        openGraph: {
            type: "website",
            siteName: SITE_NAME,
            title,
            description,
            url: urlOf(page, lang),
            locale: OG_LOCALE[lang],
            alternateLocale: LANGS.filter((l) => l !== lang).map((l) => OG_LOCALE[l]),
            images: [{ url: "/og.jpg", width: 512, height: 512, alt: SITE_NAME }],
        },
        twitter: { card: "summary", title, description, images: ["/og.jpg"] },
    };
}

/** schema.org data: who Sander is on every page, plus a breadcrumb on subpages. */
export function structuredData(page: PageKey, lang: Lang) {
    const [title, description] = COPY[lang][page];
    const personId = `${SITE_URL}/#person`;
    const siteId = `${SITE_URL}/#website`;
    const graph: object[] = [
        {
            "@type": "Person",
            "@id": personId,
            name: SITE_NAME,
            url: `${SITE_URL}/`,
            image: `${SITE_URL}/img/sander-540.png`,
            jobTitle: "Software Engineer",
            worksFor: { "@type": "Organization", name: "3P" },
            alumniOf: { "@type": "CollegeOrUniversity", name: "Karel de Grote Hogeschool" },
            address: { "@type": "PostalAddress", addressCountry: "BE" },
            knowsLanguage: ["nl", "en", "fr"],
            knowsAbout: [
                ".NET",
                "C#",
                "React",
                "Next.js",
                "Vue",
                "TypeScript",
                "Java",
                "SQL Server",
                "Azure",
                "Docker",
                "DevOps",
                "SEO",
            ],
            sameAs: [GITHUB_URL, LINKEDIN_URL],
        },
        {
            "@type": "WebSite",
            "@id": siteId,
            url: `${SITE_URL}/`,
            name: SITE_NAME,
            inLanguage: LANGS,
            publisher: { "@id": personId },
        },
        {
            "@type": page === "home" || page === "about" ? "ProfilePage" : "WebPage",
            "@id": `${urlOf(page, lang)}#page`,
            url: urlOf(page, lang),
            name: title,
            description,
            inLanguage: lang,
            isPartOf: { "@id": siteId },
            ...(page === "home" || page === "about"
                ? { mainEntity: { "@id": personId } }
                : { about: { "@id": personId } }),
        },
    ];
    if (page !== "home") {
        graph.push({
            "@type": "BreadcrumbList",
            itemListElement: [
                { "@type": "ListItem", position: 1, name: SITE_NAME, item: urlOf("home", lang) },
                { "@type": "ListItem", position: 2, name: title.split(" | ")[0], item: urlOf(page, lang) },
            ],
        });
    }
    return { "@context": "https://schema.org", "@graph": graph };
}
