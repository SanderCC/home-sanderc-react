import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import { LANGS, localizePath, type Lang } from "@/i18n/routes";
import { pageNav } from "@/lib/nav";

export const metadata: Metadata = {
    title: "Page not found | Sander Constantin",
    robots: { index: false },
};

// One page serves every unknown URL, so it speaks all three languages.
const COPY: Record<Lang, [string, string]> = {
    en: ["This page doesn’t exist or has moved.", "Back to home"],
    nl: ["Deze pagina bestaat niet of is verplaatst.", "Terug naar home"],
    fr: ["Cette page n’existe pas ou a été déplacée.", "Retour à l’accueil"],
};

export default function NotFoundPage() {
    return (
        <>
            <Header lang="en" path="/" items={pageNav("en")}>
                <div className="wrap page-intro">
                    <h1>404</h1>
                    {LANGS.map((lang) => (
                        <p key={lang} lang={lang} className="lead">
                            {COPY[lang][0]}{" "}
                            <a href={localizePath("/", lang)} data-lang={lang}>
                                {COPY[lang][1]}
                            </a>
                        </p>
                    ))}
                </div>
            </Header>
            <main id="main" />
            <Footer lang="en" />
        </>
    );
}
