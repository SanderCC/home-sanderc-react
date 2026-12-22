import type { Lang } from "@/i18n/routes";
import type { ImageName } from "./images";

/** The same explanation twice: in plain language and for technical readers. */
export interface Dual {
    plain: string;
    tech: string;
}
interface Titled extends Dual {
    title: string;
}
export interface HomeProject extends Titled {
    url: string;
    image: ImageName;
    tags?: string[];
}

export interface HomeText {
    nav: { help: string; projects: string; process: string; knowledge: string; about: string };
    hero: { title: string; text: string; contact: string; work: string; note: string };
    explain: { label: string; group: string; plain: string; tech: string };
    help: { title: string; intro: string; items: Titled[] };
    projects: { title: string; intro: string; featured: HomeProject[]; more: HomeProject[] };
    process: { title: string; steps: Titled[] };
    seo: { title: string; intro: string; items: Titled[] };
    /** Same order as skillGroups in skills.ts: the Skills page reuses `explanation`. */
    knowledge: { title: string; intro: string; rows: { title: string; explanation: string; items: string }[] };
    about: {
        title: string;
        paragraphs: string[];
        timeline: { period: string; title: string; text: string }[];
        allExperience: string;
        allEducation: string;
    };
}

const URLS = {
    haspel: "https://haspelplanner.sanderc.net",
    dinner: "https://dinnerpicker.eu",
    tent: "https://wmtentservice.sanderc.net",
    kbfkb: "https://kbfkb.be",
    radio: "https://dj.citradio.net",
    traces: "https://traces.sanderc.net",
};

export const home: Record<Lang, HomeText> = {
    nl: {
        nav: {
            help: "Wat ik doe",
            projects: "Projecten",
            process: "Werkwijze",
            knowledge: "Kennis",
            about: "Over mij",
        },
        hero: {
            title: "Ik bouw software die je werk makkelijker maakt",
            text: "Ik ben Sander, software engineer in België. Jij vertelt hoe je werkt en waar het vastloopt. Ik maak er een website of app van die je elke dag wilt gebruiken.",
            contact: "Bespreek je idee",
            work: "Bekijk mijn projecten",
            note: "Naast mijn vaste job wil ik starten als zelfstandige in bijberoep. Ik zoek mijn eerste projecten, voor ’s\u00a0avonds en in het weekend.",
        },
        explain: {
            label: "Leg het me uit in",
            group: "Kies hoe de uitleg geschreven is",
            plain: "gewone taal",
            tech: "technische taal",
        },
        help: {
            title: "Herken je dit? Dan help ik je graag",
            intro: "Dit zijn de projecten waar ik het liefst aan werk.",
            items: [
                {
                    title: "“Klanten vinden ons niet op Google”",
                    plain: "Een snelle website met duidelijke teksten, die Google goed kan lezen. Zo kom je in beeld bij wie zoekt wat jij aanbiedt.",
                    tech: "Technische SEO: vooraf gerenderde pagina’s, gestructureerde data, metadata, sitemap en snelle laadtijden.",
                },
                {
                    title: "“We houden alles bij in Excel en verliezen het overzicht”",
                    plain: "Eén plek voor je klanten, leden, verkoop of planning. Iedereen ziet dezelfde, juiste gegevens.",
                    tech: "Webapplicatie op maat met rollen en rechten: .NET-API, React of Vue, SQL Server.",
                },
                {
                    title: "“Onze mensen zijn onderweg en werken nog op papier”",
                    plain: "Een app op de gsm die toont waar je moet zijn en meteen bewaart wat je doet, ook bij slecht bereik.",
                    tech: "Installeerbare PWA met offline-ondersteuning, routeberekening en synchronisatie.",
                },
                {
                    title: "“We merken een probleem pas als het te laat is”",
                    plain: "Een scherm dat live toont hoe je toestellen of systemen het doen, en je verwittigt voor het misloopt.",
                    tech: "IoT-data en telemetrie, dashboards, voorspellingen en meldingen. OpenTelemetry waar het past.",
                },
                {
                    title: "“Onze programma’s praten niet met elkaar”",
                    plain: "Ik verbind ze, zodat je niets meer dubbel hoeft in te typen.",
                    tech: "API-integraties, message queues met RabbitMQ en gegevensverwerking naar een datawarehouse.",
                },
            ],
        },
        projects: {
            title: "Projecten die vandaag online staan",
            intro: "Klik gerust door.",
            featured: [
                {
                    title: "HaspelPlanner",
                    url: URLS.haspel,
                    image: "haspelplanner",
                    plain: "Wie de baan op gaat, wil rijden en verkopen, niet puzzelen met adressen. HaspelPlanner zet je klantbezoeken in de slimste volgorde en je registreert je verkoop onderweg.",
                    tech: "Een PWA voor de buitendienst: route-optimalisatie over de geplande bezoeken, verkoopregistratie onderweg, navigatie via Waze of Google Maps en offline gebruik.",
                    tags: ["Routeplanning", "Buitendienst", "PWA", "Offline"],
                },
                {
                    title: "Dinner Picker",
                    url: URLS.dinner,
                    image: "dinner-picker",
                    plain: "Elke dag dezelfde vraag: wat eten we vandaag? Iedereen in huis swipet op de eigen telefoon door maaltijden. Dinner Picker plant de week en schrijft de boodschappenlijst.",
                    tech: "Webapp waarin een huishouden via een code dezelfde week deelt. Swipes en superlikes bepalen de planning, recepten importeer je via een link en ingrediënten worden opgeteld tot één boodschappenlijst.",
                    tags: ["Maaltijdplanning", "Boodschappenlijst", "Recepten importeren", "Huishoudens"],
                },
                {
                    title: "W&M Tent Service",
                    url: URLS.tent,
                    image: "wm-tent-service",
                    plain: "Een verwarming die stilvalt tijdens een feest, dat wil niemand. Dit dashboard toont van elk toestel of het werkt en hoelang de brandstof nog meegaat.",
                    tech: "IoT-monitoring van verwarmingstoestellen: live status, voorspelling van de resterende looptijd en directe meldingen.",
                    tags: ["IoT", "Monitoring", "Voorspelling", "PWA"],
                },
            ],
            more: [
                {
                    title: "KBFKB",
                    url: URLS.kbfkb,
                    image: "kbfkb",
                    plain: "De officiële website van de biljartfederatie Klein-Brabant. Spelers vinden er hun kalender, uitslagen en rangschikking.",
                    tech: "Federatiewebsite met clubs, kalender, uitslagen en rangschikking per seizoen, in meerdere talen.",
                },
                {
                    title: "CITRadio",
                    url: URLS.radio,
                    image: "citradio",
                    plain: "Dj’s van een online radio plannen hier hun shows en zien hoeveel mensen er luisteren.",
                    tech: "Platform voor planning en teambeheer, met monitoring van de streams en luistercijfers.",
                },
                {
                    title: "Traces",
                    url: URLS.traces,
                    image: "traces",
                    plain: "Mijn eigen bewakingssysteem. Het toont me wanneer iets traag wordt of fout loopt in de software die ik beheer.",
                    tech: "Eigen observability-platform in .NET: OpenTelemetry-ingest, traces, errors, logs, browsermonitoring en infrastructuurmetrics.",
                },
            ],
        },
        process: {
            title: "Van idee tot werkende software",
            steps: [
                {
                    title: "We praten",
                    plain: "Je vertelt wat je wilt bereiken en wat nu tijd kost. Je hoeft niets van techniek te kennen.",
                    tech: "Analyse van processen, gebruikers, bestaande systemen en randvoorwaarden.",
                },
                {
                    title: "We bekijken samen wat er nodig is",
                    plain: "Ik leg in gewone taal uit wat ik zou maken en hoe het werkt. Jij zegt wat wel en niet past.",
                    tech: "Scope, architectuur, hostingadvies en een inschatting van de cloudkosten.",
                },
                {
                    title: "Ik bouw, jij kijkt mee",
                    plain: "Je ziet snel een eerste versie en stuurt bij. Met AI werk ik sneller, zonder in te boeten op kwaliteit.",
                    tech: "Korte iteraties op een testomgeving, met geautomatiseerde deployments en AI-ondersteunde ontwikkeling.",
                },
                {
                    title: "Het gaat online",
                    plain: "Ik zet alles klaar en hou in de gaten of het blijft werken.",
                    tech: "Docker of Azure, infrastructure as code en monitoring via Traces.",
                },
            ],
        },
        seo: {
            title: "Een goede website moet je ook kunnen vinden",
            intro: "Dat heet SEO: ervoor zorgen dat je website opduikt als iemand in Google zoekt naar wat jij doet. Een eerste plaats kan niemand beloven, maar ik leg wel de juiste basis. Die bouw ik van bij de start mee in.",
            items: [
                {
                    title: "Google begrijpt je pagina’s",
                    plain: "Elke pagina krijgt een duidelijke titel en beschrijving. Dat is ook wat mensen zien in de zoekresultaten.",
                    tech: "Unieke titels en meta descriptions, correcte headings, canonical-URL’s en gestructureerde data via schema.org.",
                },
                {
                    title: "Je site laadt snel",
                    plain: "Bezoekers haken af als een pagina traag is, en Google let daar ook op. Ik hou je site licht, ook op de gsm.",
                    tech: "Statische of server-side rendering, geoptimaliseerde afbeeldingen en aandacht voor Core Web Vitals.",
                },
                {
                    title: "Je wordt gevonden in elke taal",
                    plain: "Heb je klanten in het Nederlands, Frans en Engels? Dan kan elke taal apart in Google verschijnen.",
                    tech: "Eigen URL per taal, hreflang-verwijzingen en een sitemap met alle taalversies.",
                },
            ],
        },
        knowledge: {
            title: "De techniek erachter",
            intro: "Mijn favoriete combinatie is .NET met React. Ik bouw het hele systeem, van scherm tot server.",
            rows: [
                {
                    title: "Front-end",
                    explanation: "Wat je ziet en aanklikt",
                    items: "React, Next.js, Vue, Angular, JavaScript en TypeScript",
                },
                {
                    title: "Back-end",
                    explanation: "De motor die het werk doet",
                    items: "C# en .NET, Java en Spring, Python, PHP",
                },
                {
                    title: "Data en messaging",
                    explanation: "Waar je gegevens veilig staan en hoe systemen ze doorgeven",
                    items: "SQL Server, MySQL, MongoDB, RabbitMQ",
                },
                {
                    title: "Cloud en DevOps",
                    explanation: "Hoe alles online komt en blijft",
                    items: "Azure, Docker, infrastructure as code, serverbeheer, deployment- en kostenadvies",
                },
                {
                    title: "SEO en vindbaarheid",
                    explanation: "Hoe mensen je terugvinden in Google",
                    items: "Technische SEO, gestructureerde data, sitemaps, meertalige SEO, laadsnelheid",
                },
            ],
        },
        about: {
            title: "Over mij",
            paragraphs: [
                "Overdag bouw ik bedrijfssoftware bij 3P, en dat blijf ik ook doen. ’s\u00a0Avonds en in het weekend werk ik aan projecten voor clubs, ondernemers en mezelf.",
                "Ik ben ontwikkelaar én analist. Ik zoek dus eerst uit wat je nodig hebt, en begin dan pas te bouwen.",
                "Ik spreek Nederlands, Engels en Frans.",
            ],
            timeline: [
                {
                    period: "2023 tot nu",
                    title: "3P",
                    text: "Full stack developer en analist. Ik bouw modules, los architecturale problemen op en denk mee in de analyse, voor verschillende soorten bedrijfssoftware.",
                },
                {
                    period: "2023",
                    title: "Xplore Group",
                    text: "Stage. Een nieuw project van nul opgebouwd met Java en React.",
                },
                {
                    period: "2017 tot 2023",
                    title: "WorldEscrow",
                    text: "Als student het interne ERP-systeem en een industriële planningstool gebouwd en onderhouden.",
                },
                {
                    period: "2019 tot 2023",
                    title: "Karel de Grote Hogeschool",
                    text: "Bachelor Toegepaste Informatica.",
                },
            ],
            allExperience: "Alle ervaring",
            allEducation: "Alle opleidingen en talen",
        },
    },
    en: {
        nav: {
            help: "What I do",
            projects: "Projects",
            process: "How I work",
            knowledge: "Know-how",
            about: "About me",
        },
        hero: {
            title: "I build software that makes your work easier",
            text: "I’m Sander, a software engineer in Belgium. You tell me how you work and where you get stuck. I turn it into a website or app you’ll want to use every day.",
            contact: "Discuss your idea",
            work: "See my projects",
            note: "Alongside my permanent job I want to start a side business as a freelancer. I’m looking for my first projects, for evenings and weekends.",
        },
        explain: {
            label: "Explain it to me in",
            group: "Choose how the explanations are written",
            plain: "plain language",
            tech: "tech language",
        },
        help: {
            title: "Sound familiar? I’d love to help",
            intro: "These are the projects I enjoy most.",
            items: [
                {
                    title: "“Customers can’t find us on Google”",
                    plain: "A fast website with clear texts that Google can read well. That puts you in view of people looking for what you offer.",
                    tech: "Technical SEO: pre-rendered pages, structured data, metadata, a sitemap and fast load times.",
                },
                {
                    title: "“We keep everything in Excel and lose track”",
                    plain: "One place for your customers, members, sales or planning. Everyone sees the same, correct data.",
                    tech: "Custom web application with roles and permissions: .NET API, React or Vue, SQL Server.",
                },
                {
                    title: "“Our people are on the road and still use paper”",
                    plain: "An app on your phone that shows where you need to be and saves what you do right away, even with poor reception.",
                    tech: "Installable PWA with offline support, route calculation and synchronisation.",
                },
                {
                    title: "“We only notice a problem when it’s too late”",
                    plain: "A screen that shows live how your devices or systems are doing, and warns you before things go wrong.",
                    tech: "IoT data and telemetry, dashboards, forecasts and alerts. OpenTelemetry where it fits.",
                },
                {
                    title: "“Our programs don’t talk to each other”",
                    plain: "I connect them, so you never have to type anything twice.",
                    tech: "API integrations, message queues with RabbitMQ and data processing into a data warehouse.",
                },
            ],
        },
        projects: {
            title: "Projects that are online today",
            intro: "Feel free to click through.",
            featured: [
                {
                    title: "HaspelPlanner",
                    url: URLS.haspel,
                    image: "haspelplanner",
                    plain: "When you’re on the road you want to drive and sell, not puzzle with addresses. HaspelPlanner puts your customer visits in the smartest order, and you register your sales on the go.",
                    tech: "A PWA for field sales: route optimisation across planned visits, sales registration on the road, navigation through Waze or Google Maps, and offline use.",
                    tags: ["Route planning", "Field sales", "PWA", "Offline"],
                },
                {
                    title: "Dinner Picker",
                    url: URLS.dinner,
                    image: "dinner-picker",
                    plain: "The same question every day: what’s for dinner? Everyone at home swipes through meals on their own phone. Dinner Picker plans the week and writes the shopping list.",
                    tech: "Web app where a household shares one week through a code. Swipes and superlikes drive the planning, recipes are imported from a link, and ingredients are added up into one shopping list.",
                    tags: ["Meal planning", "Shopping list", "Recipe import", "Households"],
                },
                {
                    title: "W&M Tent Service",
                    url: URLS.tent,
                    image: "wm-tent-service",
                    plain: "Nobody wants the heating to stop in the middle of a party. This dashboard shows for each device whether it’s running and how long the fuel will last.",
                    tech: "IoT monitoring of heating devices: live status, forecast of the remaining runtime and instant alerts.",
                    tags: ["IoT", "Monitoring", "Forecasting", "PWA"],
                },
            ],
            more: [
                {
                    title: "KBFKB",
                    url: URLS.kbfkb,
                    image: "kbfkb",
                    plain: "The official website of the Klein-Brabant billiards federation. Players find their calendar, results and rankings here.",
                    tech: "Federation website with clubs, calendar, results and rankings per season, in several languages.",
                },
                {
                    title: "CITRadio",
                    url: URLS.radio,
                    image: "citradio",
                    plain: "DJs of an online radio station plan their shows here and see how many people are listening.",
                    tech: "Platform for scheduling and team management, with monitoring of the streams and listener numbers.",
                },
                {
                    title: "Traces",
                    url: URLS.traces,
                    image: "traces",
                    plain: "My own monitoring system. It shows me when something gets slow or breaks in the software I look after.",
                    tech: "My own observability platform in .NET: OpenTelemetry ingest, traces, errors, logs, browser monitoring and infrastructure metrics.",
                },
            ],
        },
        process: {
            title: "From idea to working software",
            steps: [
                {
                    title: "We talk",
                    plain: "You tell me what you want to achieve and what takes up time now. You don’t need to know anything about technology.",
                    tech: "Analysis of processes, users, existing systems and constraints.",
                },
                {
                    title: "We look at what’s needed",
                    plain: "I explain in plain language what I would make and how it works. You say what fits and what doesn’t.",
                    tech: "Scope, architecture, hosting advice and an estimate of the cloud costs.",
                },
                {
                    title: "I build, you watch along",
                    plain: "You quickly see a first version and steer it. With AI I work faster, without cutting corners on quality.",
                    tech: "Short iterations on a test environment, with automated deployments and AI-assisted development.",
                },
                {
                    title: "It goes online",
                    plain: "I set everything up and keep an eye on whether it keeps working.",
                    tech: "Docker or Azure, infrastructure as code and monitoring through Traces.",
                },
            ],
        },
        seo: {
            title: "People should be able to find a good website",
            intro: "That’s called SEO: making sure your website shows up when someone searches Google for what you do. Nobody can promise first place, but I do lay the right foundation, built in from the start.",
            items: [
                {
                    title: "Google understands your pages",
                    plain: "Every page gets a clear title and description. That’s also what people see in the search results.",
                    tech: "Unique titles and meta descriptions, correct headings, canonical URLs and structured data through schema.org.",
                },
                {
                    title: "Your site loads fast",
                    plain: "Visitors leave when a page is slow, and Google looks at that too. I keep your site light, on phones as well.",
                    tech: "Static or server-side rendering, optimised images and attention to Core Web Vitals.",
                },
                {
                    title: "You’re found in every language",
                    plain: "Do your customers speak Dutch, French and English? Then each language can appear in Google separately.",
                    tech: "A URL per language, hreflang references and a sitemap with all language versions.",
                },
            ],
        },
        knowledge: {
            title: "The technology behind it",
            intro: "My favourite combination is .NET with React. I build the whole system, from screen to server.",
            rows: [
                {
                    title: "Front-end",
                    explanation: "What you see and click",
                    items: "React, Next.js, Vue, Angular, JavaScript and TypeScript",
                },
                {
                    title: "Back-end",
                    explanation: "The engine that does the work",
                    items: "C# and .NET, Java and Spring, Python, PHP",
                },
                {
                    title: "Data and messaging",
                    explanation: "Where your data is kept safe and how systems pass it on",
                    items: "SQL Server, MySQL, MongoDB, RabbitMQ",
                },
                {
                    title: "Cloud and DevOps",
                    explanation: "How everything gets online and stays there",
                    items: "Azure, Docker, infrastructure as code, server management, deployment and cost advice",
                },
                {
                    title: "SEO and findability",
                    explanation: "How people find you on Google",
                    items: "Technical SEO, structured data, sitemaps, multilingual SEO, page speed",
                },
            ],
        },
        about: {
            title: "About me",
            paragraphs: [
                "By day I build business software at 3P, and I’ll keep doing that. In the evenings and at weekends I work on projects for clubs, entrepreneurs and myself.",
                "I’m a developer and an analyst. So I first find out what you need, and only then start building.",
                "I speak Dutch, English and French.",
            ],
            timeline: [
                {
                    period: "2023 to now",
                    title: "3P",
                    text: "Full stack developer and analyst. I build modules, solve architectural problems and contribute to the analysis, for various kinds of business software.",
                },
                {
                    period: "2023",
                    title: "Xplore Group",
                    text: "Internship. Built a new project from scratch with Java and React.",
                },
                {
                    period: "2017 to 2023",
                    title: "WorldEscrow",
                    text: "As a student, built and maintained the internal ERP system and an industrial planning tool.",
                },
                {
                    period: "2019 to 2023",
                    title: "Karel de Grote Hogeschool",
                    text: "Bachelor in Applied Computer Science.",
                },
            ],
            allExperience: "All experience",
            allEducation: "All education and languages",
        },
    },
    fr: {
        nav: {
            help: "Ce que je fais",
            projects: "Projets",
            process: "Méthode",
            knowledge: "Savoir-faire",
            about: "À propos",
        },
        hero: {
            title: "Je crée des logiciels qui facilitent votre travail",
            text: "Je suis Sander, ingénieur logiciel en Belgique. Vous me dites comment vous travaillez et où ça coince. J’en fais un site ou une application que vous aurez envie d’utiliser chaque jour.",
            contact: "Parlons-en",
            work: "Voir mes projets",
            note: "En plus de mon emploi fixe, je souhaite me lancer comme indépendant complémentaire. Je cherche mes premiers projets, en soirée et le week-end.",
        },
        explain: {
            label: "Expliquez-moi en",
            group: "Choisissez le style des explications",
            plain: "langage simple",
            tech: "langage technique",
        },
        help: {
            title: "Vous vous reconnaissez ? Je vous aide volontiers",
            intro: "Voici les projets que je préfère.",
            items: [
                {
                    title: "« Les clients ne nous trouvent pas sur Google »",
                    plain: "Un site rapide avec des textes clairs, que Google lit facilement. Vous êtes ainsi visible pour ceux qui cherchent ce que vous proposez.",
                    tech: "SEO technique : pages pré-rendues, données structurées, métadonnées, sitemap et chargement rapide.",
                },
                {
                    title: "« On note tout dans Excel et on s’y perd »",
                    plain: "Un seul endroit pour vos clients, membres, ventes ou plannings. Tout le monde voit les mêmes données correctes.",
                    tech: "Application web sur mesure avec rôles et droits : API .NET, React ou Vue, SQL Server.",
                },
                {
                    title: "« Nos équipes sont sur la route et travaillent sur papier »",
                    plain: "Une application sur le téléphone qui montre où aller et enregistre aussitôt ce que vous faites, même avec peu de réseau.",
                    tech: "PWA installable avec mode hors ligne, calcul d’itinéraire et synchronisation.",
                },
                {
                    title: "« On remarque les problèmes trop tard »",
                    plain: "Un écran qui montre en direct l’état de vos appareils ou systèmes, et vous avertit avant que ça tourne mal.",
                    tech: "Données IoT et télémétrie, tableaux de bord, prévisions et alertes. OpenTelemetry quand c’est utile.",
                },
                {
                    title: "« Nos programmes ne communiquent pas entre eux »",
                    plain: "Je les relie, pour que vous n’ayez plus rien à encoder deux fois.",
                    tech: "Intégrations API, files de messages avec RabbitMQ et traitement des données vers un data warehouse.",
                },
            ],
        },
        projects: {
            title: "Des projets en ligne aujourd’hui",
            intro: "N’hésitez pas à les visiter.",
            featured: [
                {
                    title: "HaspelPlanner",
                    url: URLS.haspel,
                    image: "haspelplanner",
                    plain: "Sur la route, on veut rouler et vendre, pas jongler avec des adresses. HaspelPlanner met vos visites dans l’ordre le plus malin et vous enregistrez vos ventes en chemin.",
                    tech: "Une PWA pour les commerciaux : optimisation de l’itinéraire des visites prévues, enregistrement des ventes, navigation via Waze ou Google Maps et usage hors ligne.",
                    tags: ["Itinéraires", "Ventes terrain", "PWA", "Hors ligne"],
                },
                {
                    title: "Dinner Picker",
                    url: URLS.dinner,
                    image: "dinner-picker",
                    plain: "Chaque jour la même question : on mange quoi ? Toute la maison fait défiler les repas sur son téléphone. Dinner Picker planifie la semaine et rédige la liste de courses.",
                    tech: "Application web où un foyer partage la même semaine grâce à un code. Les swipes et superlikes déterminent le planning, les recettes s’importent par lien et les ingrédients sont additionnés dans une seule liste.",
                    tags: ["Planning des repas", "Liste de courses", "Import de recettes", "Foyers"],
                },
                {
                    title: "W&M Tent Service",
                    url: URLS.tent,
                    image: "wm-tent-service",
                    plain: "Personne ne veut d’un chauffage qui s’arrête en pleine fête. Ce tableau de bord montre si chaque appareil fonctionne et combien de temps il reste de carburant.",
                    tech: "Suivi IoT d’appareils de chauffage : état en direct, prévision de l’autonomie restante et alertes immédiates.",
                    tags: ["IoT", "Suivi", "Prévisions", "PWA"],
                },
            ],
            more: [
                {
                    title: "KBFKB",
                    url: URLS.kbfkb,
                    image: "kbfkb",
                    plain: "Le site officiel de la fédération de billard Klein-Brabant. Les joueurs y trouvent leur calendrier, leurs résultats et leur classement.",
                    tech: "Site de fédération avec clubs, calendrier, résultats et classement par saison, en plusieurs langues.",
                },
                {
                    title: "CITRadio",
                    url: URLS.radio,
                    image: "citradio",
                    plain: "Les DJ d’une radio en ligne y planifient leurs émissions et voient combien de personnes écoutent.",
                    tech: "Plateforme de planning et de gestion d’équipe, avec suivi des flux et de l’audience.",
                },
                {
                    title: "Traces",
                    url: URLS.traces,
                    image: "traces",
                    plain: "Mon propre système de surveillance. Il me montre quand quelque chose ralentit ou tombe en panne dans les logiciels que je gère.",
                    tech: "Ma propre plateforme d’observabilité en .NET : ingestion OpenTelemetry, traces, erreurs, logs, suivi navigateur et métriques d’infrastructure.",
                },
            ],
        },
        process: {
            title: "De l’idée au logiciel qui fonctionne",
            steps: [
                {
                    title: "On discute",
                    plain: "Vous me dites ce que vous voulez atteindre et ce qui prend du temps. Aucune connaissance technique n’est nécessaire.",
                    tech: "Analyse des processus, des utilisateurs, des systèmes existants et des contraintes.",
                },
                {
                    title: "On regarde ensemble ce qu’il faut",
                    plain: "J’explique simplement ce que je ferais et comment cela fonctionne. Vous dites ce qui convient ou non.",
                    tech: "Périmètre, architecture, conseil d’hébergement et estimation des coûts cloud.",
                },
                {
                    title: "Je développe, vous suivez",
                    plain: "Vous voyez vite une première version et vous ajustez. Avec l’IA je travaille plus vite, sans sacrifier la qualité.",
                    tech: "Itérations courtes sur un environnement de test, déploiements automatisés et développement assisté par IA.",
                },
                {
                    title: "Mise en ligne",
                    plain: "Je prépare tout et je vérifie que cela continue de fonctionner.",
                    tech: "Docker ou Azure, infrastructure as code et suivi via Traces.",
                },
            ],
        },
        seo: {
            title: "Un bon site doit aussi se trouver",
            intro: "C’est ce qu’on appelle le SEO : faire apparaître votre site quand quelqu’un cherche sur Google ce que vous faites. Personne ne peut promettre la première place, mais je pose les bonnes bases dès le départ.",
            items: [
                {
                    title: "Google comprend vos pages",
                    plain: "Chaque page reçoit un titre et une description clairs. C’est aussi ce que les gens voient dans les résultats.",
                    tech: "Titres et meta descriptions uniques, titres hiérarchisés, URL canoniques et données structurées via schema.org.",
                },
                {
                    title: "Votre site se charge vite",
                    plain: "Les visiteurs partent si une page est lente, et Google en tient compte. Je garde votre site léger, aussi sur téléphone.",
                    tech: "Rendu statique ou côté serveur, images optimisées et attention aux Core Web Vitals.",
                },
                {
                    title: "On vous trouve dans chaque langue",
                    plain: "Vos clients parlent néerlandais, français et anglais ? Chaque langue peut apparaître séparément dans Google.",
                    tech: "Une URL par langue, des balises hreflang et un sitemap avec toutes les versions.",
                },
            ],
        },
        knowledge: {
            title: "La technique derrière",
            intro: "Ma combinaison préférée est .NET avec React. Je développe tout le système, de l’écran au serveur.",
            rows: [
                {
                    title: "Front-end",
                    explanation: "Ce que vous voyez et cliquez",
                    items: "React, Next.js, Vue, Angular, JavaScript et TypeScript",
                },
                {
                    title: "Back-end",
                    explanation: "Le moteur qui fait le travail",
                    items: "C# et .NET, Java et Spring, Python, PHP",
                },
                {
                    title: "Données et messagerie",
                    explanation: "Où vos données sont en sécurité et comment les systèmes se les transmettent",
                    items: "SQL Server, MySQL, MongoDB, RabbitMQ",
                },
                {
                    title: "Cloud et DevOps",
                    explanation: "Comment tout est mis et reste en ligne",
                    items: "Azure, Docker, infrastructure as code, gestion de serveurs, conseil en déploiement et en coûts",
                },
                {
                    title: "SEO et visibilité",
                    explanation: "Comment on vous trouve sur Google",
                    items: "SEO technique, données structurées, sitemaps, SEO multilingue, vitesse de chargement",
                },
            ],
        },
        about: {
            title: "À propos de moi",
            paragraphs: [
                "En journée, je développe des logiciels d’entreprise chez 3P, et je continuerai à le faire. En soirée et le week-end, je travaille sur des projets pour des clubs, des entrepreneurs et moi-même.",
                "Je suis développeur et analyste. Je cherche donc d’abord ce dont vous avez besoin, avant de commencer à développer.",
                "Je parle néerlandais, anglais et français.",
            ],
            timeline: [
                {
                    period: "2023 à aujourd’hui",
                    title: "3P",
                    text: "Développeur full stack et analyste. Je développe des modules, résous des problèmes d’architecture et participe à l’analyse, pour différents types de logiciels d’entreprise.",
                },
                {
                    period: "2023",
                    title: "Xplore Group",
                    text: "Stage. Un nouveau projet développé de zéro avec Java et React.",
                },
                {
                    period: "2017 à 2023",
                    title: "WorldEscrow",
                    text: "Comme étudiant, développement et maintenance du système ERP interne et d’un outil de planning industriel.",
                },
                {
                    period: "2019 à 2023",
                    title: "Karel de Grote Hogeschool",
                    text: "Bachelier en informatique appliquée.",
                },
            ],
            allExperience: "Toute l’expérience",
            allEducation: "Toutes les formations et langues",
        },
    },
};
