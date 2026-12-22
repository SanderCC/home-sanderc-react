import type { Lang } from "@/i18n/routes";
import type { ImageName } from "./images";

export interface Project {
    name: string;
    url: string;
    linkLabel: string;
    description: string;
    tags: string[];
    image: ImageName;
    /** The screenshot shows an internal start screen instead of a public home page. */
    internal?: boolean;
}

export const projects: Record<Lang, Project[]> = {
    en: [
        {
            name: "Traces",
            url: "https://traces.sanderc.net",
            linkLabel: "traces.sanderc.net",
            image: "traces",
            description:
                "Our own observability platform for our projects: OpenTelemetry ingest, traces, errors, logs, browser monitoring, infrastructure metrics and dashboards.",
            tags: ["Observability", "Monitoring", "OpenTelemetry", "Dashboards", ".NET", "PWA"],
        },
        {
            name: "KBFKB",
            url: "https://kbfkb.be",
            linkLabel: "kbfkb.be",
            image: "kbfkb",
            description:
                "The official website of the Royal Billiards Federation Klein-Brabant, with clubs, calendar, results and rankings.",
            tags: ["Billiards", "Rankings", "Website"],
        },
        {
            name: "HaspelPlanner",
            url: "https://haspelplanner.sanderc.net",
            linkLabel: "haspelplanner.sanderc.net",
            image: "haspelplanner",
            description:
                "Plan customer visits, calculate the best route and register sales on the road.",
            tags: ["Route planning", "Field sales", "PWA"],
        },
        {
            name: "W&M Tent Service",
            url: "https://wmtentservice.sanderc.net",
            linkLabel: "wmtentservice.sanderc.net",
            image: "wm-tent-service",
            description:
                "A monitoring dashboard that keeps an eye on the heating devices of W&M Tent Service.",
            tags: ["IoT", "Monitoring", "Forecasting", "PWA"],
        },
        {
            name: "Dinner Picker",
            url: "https://dinnerpicker.eu",
            linkLabel: "dinnerpicker.eu",
            image: "dinner-picker",
            description:
                "Decide together what's for dinner: everyone at home swipes through meals, and Dinner Picker plans the week and writes the shopping list.",
            tags: ["Meal planning", "Shopping list", "Recipe import", "Households"],
        },
        {
            name: "Bel'Maison",
            url: "https://belmaison-seo.sanderc.net/en",
            linkLabel: "belmaison-seo.sanderc.net",
            image: "belmaison",
            description:
                "A French real estate search portal: browse listings on a map or in a list, request a free valuation and get in touch, in French, Dutch and English.",
            tags: ["Map search", "SEO", "Emails", "Statistics"],
        },
        {
            name: "Bel'Maison Integrations",
            url: "https://belmaison.sanderc.net",
            linkLabel: "belmaison.sanderc.net",
            image: "belmaison-backoffice",
            internal: true,
            description: "An internal integrations dashboard supporting the Bel'Maison real estate platform.",
            tags: ["Data Processing", "Statistics", "Dashboard", "BackOffice"],
        },
        {
            name: "CITRadio DJ Platform",
            url: "https://dj.citradio.net",
            linkLabel: "dj.citradio.net",
            image: "citradio",
            description:
                "A platform built for CITRadio, giving DJs the tools they need to manage their shows and schedule.",
            tags: ["Radio", "Scheduling", "Team management", "Monitoring"],
        },
    ],
    nl: [
        {
            name: "Traces",
            url: "https://traces.sanderc.net",
            linkLabel: "traces.sanderc.net",
            image: "traces",
            description:
                "Ons eigen observability-platform voor onze projecten: OpenTelemetry-ingest, traces, fouten, logs, browsermonitoring, infrastructuurmetrics en dashboards.",
            tags: ["Observability", "Monitoring", "OpenTelemetry", "Dashboards", ".NET", "PWA"],
        },
        {
            name: "KBFKB",
            url: "https://kbfkb.be",
            linkLabel: "kbfkb.be",
            image: "kbfkb",
            description:
                "De officiële website van de Koninklijke Biljartfederatie Klein-Brabant, met clubs, kalender, uitslagen en rangschikking.",
            tags: ["Biljart", "Rangschikking", "Website"],
        },
        {
            name: "HaspelPlanner",
            url: "https://haspelplanner.sanderc.net",
            linkLabel: "haspelplanner.sanderc.net",
            image: "haspelplanner",
            description:
                "Plan je klantbezoeken, bereken de beste route en registreer je verkoop onderweg.",
            tags: ["Routeplanning", "Buitendienst", "PWA"],
        },
        {
            name: "W&M Tent Service",
            url: "https://wmtentservice.sanderc.net",
            linkLabel: "wmtentservice.sanderc.net",
            image: "wm-tent-service",
            description:
                "Een monitoringdashboard dat de verwarmingstoestellen van W&M Tent Service in de gaten houdt.",
            tags: ["IoT", "Monitoring", "Voorspelling", "PWA"],
        },
        {
            name: "Dinner Picker",
            url: "https://dinnerpicker.eu",
            linkLabel: "dinnerpicker.eu",
            image: "dinner-picker",
            description:
                "Beslis samen wat jullie eten: iedereen thuis swipet door maaltijden, en Dinner Picker plant de week en schrijft de boodschappenlijst.",
            tags: ["Maaltijdplanning", "Boodschappenlijst", "Recepten importeren", "Huishoudens"],
        },
        {
            name: "Bel'Maison",
            url: "https://belmaison-seo.sanderc.net/nl",
            linkLabel: "belmaison-seo.sanderc.net",
            image: "belmaison",
            description:
                "Een Frans vastgoedzoekportaal: bekijk panden op de kaart of in een lijst, vraag een gratis schatting aan en neem contact op, in het Frans, Nederlands en Engels.",
            tags: ["Zoeken op kaart", "SEO", "Mails", "Statistieken"],
        },
        {
            name: "Bel'Maison Integraties",
            url: "https://belmaison.sanderc.net",
            linkLabel: "belmaison.sanderc.net",
            image: "belmaison-backoffice",
            internal: true,
            description: "Een intern integratiedashboard ter ondersteuning van het Bel'Maison vastgoedplatform.",
            tags: ["Gegevensverwerking", "Statistieken", "Dashboard", "BackOffice"],
        },
        {
            name: "CITRadio DJ-platform",
            url: "https://dj.citradio.net",
            linkLabel: "dj.citradio.net",
            image: "citradio",
            description: "Een platform gebouwd voor CITRadio, dat dj's de tools geeft om hun shows en planning te beheren.",
            tags: ["Radio", "Planning", "Teambeheer", "Monitoring"],
        },
    ],
    fr: [
        {
            name: "Traces",
            url: "https://traces.sanderc.net",
            linkLabel: "traces.sanderc.net",
            image: "traces",
            description:
                "Notre propre plateforme d'observabilité pour nos projets : ingestion OpenTelemetry, traces, erreurs, logs, suivi navigateur, métriques d'infrastructure et tableaux de bord.",
            tags: ["Observabilité", "Suivi", "OpenTelemetry", "Tableaux de bord", ".NET", "PWA"],
        },
        {
            name: "KBFKB",
            url: "https://kbfkb.be",
            linkLabel: "kbfkb.be",
            image: "kbfkb",
            description:
                "Le site officiel de la Fédération Royale de Billard Klein-Brabant, avec clubs, calendrier, résultats et classement.",
            tags: ["Billard", "Classement", "Site web"],
        },
        {
            name: "HaspelPlanner",
            url: "https://haspelplanner.sanderc.net",
            linkLabel: "haspelplanner.sanderc.net",
            image: "haspelplanner",
            description:
                "Planifiez vos visites clients, calculez le meilleur itinéraire et enregistrez vos ventes en déplacement.",
            tags: ["Itinéraires", "Ventes terrain", "PWA"],
        },
        {
            name: "W&M Tent Service",
            url: "https://wmtentservice.sanderc.net",
            linkLabel: "wmtentservice.sanderc.net",
            image: "wm-tent-service",
            description:
                "Un tableau de bord de suivi qui surveille les appareils de chauffage de W&M Tent Service.",
            tags: ["IoT", "Suivi", "Prévisions", "PWA"],
        },
        {
            name: "Dinner Picker",
            url: "https://dinnerpicker.eu",
            linkLabel: "dinnerpicker.eu",
            image: "dinner-picker",
            description:
                "Décidez ensemble du dîner : toute la maison fait défiler les repas, puis Dinner Picker planifie la semaine et rédige la liste de courses.",
            tags: ["Planning des repas", "Liste de courses", "Import de recettes", "Foyers"],
        },
        {
            name: "Bel'Maison",
            url: "https://belmaison-seo.sanderc.net/fr",
            linkLabel: "belmaison-seo.sanderc.net",
            image: "belmaison",
            description:
                "Un portail de recherche immobilière : consultez les biens sur une carte ou en liste, demandez une estimation gratuite et contactez l'agence, en français, néerlandais et anglais.",
            tags: ["Recherche sur carte", "SEO", "E-mails", "Statistiques"],
        },
        {
            name: "Intégrations Bel'Maison",
            url: "https://belmaison.sanderc.net",
            linkLabel: "belmaison.sanderc.net",
            image: "belmaison-backoffice",
            internal: true,
            description: "Un tableau de bord d'intégrations interne au service de la plateforme immobilière Bel'Maison.",
            tags: ["Traitement des données", "Statistiques", "Tableau de bord", "BackOffice"],
        },
        {
            name: "Plateforme DJ CITRadio",
            url: "https://dj.citradio.net",
            linkLabel: "dj.citradio.net",
            image: "citradio",
            description:
                "Une plateforme conçue pour CITRadio, donnant aux DJ les outils nécessaires pour gérer leurs émissions et leur planning.",
            tags: ["Radio", "Planification", "Gestion d'équipe", "Suivi"],
        },
    ],
};
