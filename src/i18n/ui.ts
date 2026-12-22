import type { Lang } from "./routes";

type Page = "home" | "experience" | "education" | "skills" | "portfolio" | "about" | "privacy";

export interface UiText {
    skipLink: string;
    menu: string;
    mainNav: string;
    allPages: string;
    language: string;
    country: string;
    visit: string;
    newTab: string;
    screenshotOf: string;
    /** Joins the two years of a period: "2019 to 2023". */
    to: string;
    nav: Record<Page, string>;
    pages: Record<Exclude<Page, "home">, { title: string; intro: string }>;
    alsoDone: string;
    languages: string;
    strengths: string;
    inShort: string;
    bio: string[];
    contact: { title: string; text: string; button: string };
}

export const ui: Record<Lang, UiText> = {
    en: {
        skipLink: "Skip to content",
        menu: "Menu",
        mainNav: "Main menu",
        allPages: "All pages",
        language: "Language",
        country: "Belgium",
        visit: "Visit",
        newTab: "(opens in a new tab)",
        screenshotOf: "Home page of",
        to: "to",
        nav: {
            home: "Home",
            experience: "Experience",
            education: "Education",
            skills: "Skills",
            portfolio: "Portfolio",
            about: "About me",
            privacy: "Privacy",
        },
        pages: {
            experience: {
                title: "Experience",
                intro: "Business software, internships and student jobs. This is my full career so far.",
            },
            education: { title: "Education and languages", intro: "What I studied and which languages I speak." },
            skills: {
                title: "Skills",
                intro: "The languages, frameworks and tools I build with, explained for anyone who doesn’t know them.",
            },
            portfolio: { title: "Portfolio", intro: "All the projects I built that are online today." },
            about: { title: "About me", intro: "Who I am, beyond the list on my CV." },
            privacy: { title: "Privacy", intro: "What this site keeps about your visit, in plain language." },
        },
        alsoDone: "Also done",
        languages: "Languages",
        strengths: "Strengths and availability",
        inShort: "In short",
        bio: [
            "I’m Sander, a software engineer in Belgium. By day I build business software at 3P, and I’ll keep doing that. In the evenings and at weekends I make websites and apps for clubs, business owners and myself.",
            "I use AI to work faster. That lets me build bigger applications in far less time, without losing sight of quality.",
            "I learned the trade at school, at work and by building things myself. And I still love to learn, especially in a sector that interests me.",
        ],
        contact: {
            title: "Tell me what costs you time",
            text: "A few sentences are enough, with no strings attached. I’ll let you know if and how I can help. If we go for it, you’ll soon see a first version.",
            button: "Message me on LinkedIn",
        },
    },
    nl: {
        skipLink: "Ga naar de inhoud",
        menu: "Menu",
        mainNav: "Hoofdmenu",
        allPages: "Alle pagina’s",
        language: "Taal",
        country: "België",
        visit: "Bezoek",
        newTab: "(opent in een nieuw tabblad)",
        screenshotOf: "Homepagina van",
        to: "tot",
        nav: {
            home: "Home",
            experience: "Ervaring",
            education: "Opleiding",
            skills: "Vaardigheden",
            portfolio: "Portfolio",
            about: "Over mij",
            privacy: "Privacy",
        },
        pages: {
            experience: {
                title: "Ervaring",
                intro: "Bedrijfssoftware, stages en studentenjobs. Dit is mijn volledige loopbaan.",
            },
            education: { title: "Opleiding en talen", intro: "Wat ik studeerde en welke talen ik spreek." },
            skills: {
                title: "Vaardigheden",
                intro: "De talen, frameworks en tools waarmee ik bouw, met uitleg voor wie ze niet kent.",
            },
            portfolio: { title: "Portfolio", intro: "Alle projecten die ik gebouwd heb en die vandaag online staan." },
            about: { title: "Over mij", intro: "Wie ik ben, naast de opsomming van mijn cv." },
            privacy: { title: "Privacy", intro: "Wat deze site over je bezoek bijhoudt, in gewone taal." },
        },
        alsoDone: "Ook nog gedaan",
        languages: "Talen",
        strengths: "Sterktes en beschikbaarheid",
        inShort: "In het kort",
        bio: [
            "Ik ben Sander, software engineer in België. Overdag bouw ik bedrijfssoftware bij 3P, en dat blijf ik ook doen. ’s\u00a0Avonds en in het weekend maak ik websites en apps voor clubs, ondernemers en mezelf.",
            "Ik gebruik AI om sneller te werken. Zo bouw ik grotere toepassingen in veel minder tijd, zonder in te boeten op kwaliteit.",
            "Ik leerde het vak op school, op het werk en door zelf dingen te bouwen. En ik leer nog altijd graag bij, zeker in een sector die me boeit.",
        ],
        contact: {
            title: "Vertel me waar je tijd aan verliest",
            text: "Een paar zinnen zijn genoeg, en het is helemaal vrijblijvend. Ik laat je weten of en hoe ik kan helpen. Gaan we ervoor, dan zie je snel een eerste versie.",
            button: "Stuur me een bericht op LinkedIn",
        },
    },
    fr: {
        skipLink: "Aller au contenu",
        menu: "Menu",
        mainNav: "Menu principal",
        allPages: "Toutes les pages",
        language: "Langue",
        country: "Belgique",
        visit: "Visiter",
        newTab: "(s’ouvre dans un nouvel onglet)",
        screenshotOf: "Page d’accueil de",
        to: "à",
        nav: {
            home: "Accueil",
            experience: "Expérience",
            education: "Formation",
            skills: "Compétences",
            portfolio: "Portfolio",
            about: "À propos",
            privacy: "Confidentialité",
        },
        pages: {
            experience: {
                title: "Expérience",
                intro: "Logiciels d’entreprise, stages et jobs d’étudiant. Voici mon parcours complet.",
            },
            education: { title: "Formation et langues", intro: "Ce que j’ai étudié et les langues que je parle." },
            skills: {
                title: "Compétences",
                intro: "Les langages, frameworks et outils avec lesquels je développe, expliqués à ceux qui ne les connaissent pas.",
            },
            portfolio: {
                title: "Portfolio",
                intro: "Tous les projets que j’ai développés et qui sont en ligne aujourd’hui.",
            },
            about: { title: "À propos de moi", intro: "Qui je suis, au-delà de la liste de mon CV." },
            privacy: { title: "Confidentialité", intro: "Ce que ce site retient de votre visite, en langage simple." },
        },
        alsoDone: "Également",
        languages: "Langues",
        strengths: "Points forts et disponibilité",
        inShort: "En bref",
        bio: [
            "Je suis Sander, ingénieur logiciel en Belgique. En journée, je développe des logiciels d’entreprise chez 3P, et je continuerai à le faire. En soirée et le week-end, je crée des sites et des applications pour des clubs, des entrepreneurs et moi-même.",
            "J’utilise l’IA pour travailler plus vite. Je peux ainsi développer de plus grandes applications en bien moins de temps, sans sacrifier la qualité.",
            "J’ai appris le métier à l’école, au travail et en créant mes propres projets. Et j’aime toujours apprendre, surtout dans un secteur qui me passionne.",
        ],
        contact: {
            title: "Dites-moi ce qui vous fait perdre du temps",
            text: "Quelques phrases suffisent, et c’est sans engagement. Je vous dirai si et comment je peux vous aider. Si on se lance, vous verrez vite une première version.",
            button: "Écrivez-moi sur LinkedIn",
        },
    },
};
