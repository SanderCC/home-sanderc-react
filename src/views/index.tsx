import type { ComponentType } from "react";
import JsonLd from "@/components/JsonLd";
import type { Lang } from "@/i18n/routes";
import type { PageKey } from "@/lib/seo";
import About from "./About";
import Education from "./Education";
import Experience from "./Experience";
import Home from "./Home";
import Portfolio from "./Portfolio";
import Privacy from "./Privacy";
import Skills from "./Skills";

const VIEWS: Record<PageKey, ComponentType<{ lang: Lang }>> = {
    home: Home,
    about: About,
    education: Education,
    experience: Experience,
    portfolio: Portfolio,
    privacy: Privacy,
    skills: Skills,
};

export default function PageView({ page, lang }: { page: PageKey; lang: Lang }) {
    const View = VIEWS[page];
    return (
        <>
            <JsonLd page={page} lang={lang} />
            <View lang={lang} />
        </>
    );
}
