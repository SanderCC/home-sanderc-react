import type { Lang } from "@/i18n/routes";

/** Must match what Traces really stores: check its retention settings and visitor mode before changing this. */
export const PRIVACY: Record<Lang, { title: string; text: string }[]> = {
    en: [
        {
            title: "What I measure",
            text: "I count visits with Traces, a tool I built myself. For each visit it keeps the page, the time, how fast the page loaded and any errors. It also keeps your country, region and city, and your type of device and browser.",
        },
        {
            title: "What I don’t keep",
            text: "Your IP address is not stored in these statistics. It is used briefly to work out your approximate location and, together with your browser details, to make a code that counts you once a day. That code changes every day and can’t be traced back to you. I don’t follow you on other websites and I don’t sell data.",
        },
        {
            title: "No cookies",
            text: "This site sets no cookies. If you choose a language, your own browser remembers that choice, and it is not used for the statistics.",
        },
        {
            title: "Where the data is and for how long",
            text: "The statistics are on a server in Germany and are deleted after 30 days at most. The website itself is hosted by Microsoft Azure, which needs your IP address to send you the pages.",
        },
        {
            title: "Why I may do this",
            text: "I want to know which pages are useful and whether the site works properly. The law calls this a legitimate interest.",
        },
        {
            title: "Your rights",
            text: "You can ask me what I keep, have it deleted or object to it. I, Sander Constantin, am responsible for this data, and you can reach me on LinkedIn using the button below. LinkedIn’s own privacy rules apply there. You can also file a complaint with the Belgian Data Protection Authority.",
        },
    ],
    nl: [
        {
            title: "Wat ik meet",
            text: "Ik tel bezoeken met Traces, een programma dat ik zelf bouwde. Per bezoek bewaart het de pagina, het tijdstip, hoe snel de pagina laadde en eventuele fouten. Ook je land, regio en stad en je soort toestel en browser worden bewaard.",
        },
        {
            title: "Wat ik niet bewaar",
            text: "Je IP-adres wordt niet opgeslagen in deze statistieken. Het wordt heel even gebruikt om je locatie ongeveer te bepalen en om, samen met je browsergegevens, een code te maken die je één keer per dag telt. Die code verandert elke dag en is niet naar jou te herleiden. Ik volg je niet op andere websites en verkoop geen gegevens.",
        },
        {
            title: "Geen cookies",
            text: "Deze site plaatst geen cookies. Kies je een taal, dan onthoudt je eigen browser die keuze. Die wordt niet gebruikt voor de statistieken.",
        },
        {
            title: "Waar de gegevens staan en hoelang",
            text: "De statistieken staan op een server in Duitsland en worden na hoogstens 30 dagen verwijderd. De website zelf draait bij Microsoft Azure, dat je IP-adres nodig heeft om je de pagina’s te sturen.",
        },
        {
            title: "Waarom ik dit mag doen",
            text: "Ik wil weten welke pagina’s nuttig zijn en of de site goed werkt. In de wet heet dat een gerechtvaardigd belang.",
        },
        {
            title: "Jouw rechten",
            text: "Je mag vragen wat ik bewaar, het laten verwijderen of er bezwaar tegen maken. Ik, Sander Constantin, ben verantwoordelijk voor deze gegevens en je bereikt me op LinkedIn via de knop hieronder. Daar gelden de privacyregels van LinkedIn zelf. Je kan ook een klacht indienen bij de Gegevensbeschermingsautoriteit.",
        },
    ],
    fr: [
        {
            title: "Ce que je mesure",
            text: "Je compte les visites avec Traces, un outil que j’ai créé moi-même. Pour chaque visite, il conserve la page, l’heure, la vitesse de chargement et les erreurs éventuelles. Il conserve aussi votre pays, votre région et votre ville, ainsi que votre type d’appareil et de navigateur.",
        },
        {
            title: "Ce que je ne conserve pas",
            text: "Votre adresse IP n’est pas enregistrée dans ces statistiques. Elle sert un bref instant à estimer votre localisation et, avec les données de votre navigateur, à créer un code qui vous compte une fois par jour. Ce code change chaque jour et ne permet pas de remonter jusqu’à vous. Je ne vous suis pas sur d’autres sites et je ne vends pas de données.",
        },
        {
            title: "Pas de cookies",
            text: "Ce site ne dépose aucun cookie. Si vous choisissez une langue, votre propre navigateur retient ce choix, qui ne sert pas aux statistiques.",
        },
        {
            title: "Où sont les données et pour combien de temps",
            text: "Les statistiques se trouvent sur un serveur en Allemagne et sont supprimées après 30 jours au plus. Le site lui-même est hébergé par Microsoft Azure, qui a besoin de votre adresse IP pour vous envoyer les pages.",
        },
        {
            title: "Pourquoi je peux le faire",
            text: "Je veux savoir quelles pages sont utiles et si le site fonctionne bien. La loi appelle cela un intérêt légitime.",
        },
        {
            title: "Vos droits",
            text: "Vous pouvez me demander ce que je conserve, le faire supprimer ou vous y opposer. Moi, Sander Constantin, je suis responsable de ces données et vous pouvez me joindre sur LinkedIn avec le bouton ci-dessous. Les règles de confidentialité de LinkedIn s’y appliquent. Vous pouvez aussi introduire une plainte auprès de l’Autorité de protection des données.",
        },
    ],
};
