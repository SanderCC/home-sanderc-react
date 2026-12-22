import { LANGS, localizePath, type Lang } from "@/i18n/routes";
import { ui } from "@/i18n/ui";

const NAMES: Record<Lang, string> = { en: "English", nl: "Nederlands", fr: "Français" };

export default function LanguageLinks({ lang, path }: { lang: Lang; path: string }) {
    return (
        <div className="langs" role="group" aria-label={ui[lang].language}>
            {LANGS.map((code) => (
                <a
                    key={code}
                    href={localizePath(path, code)}
                    hrefLang={code}
                    lang={code}
                    data-lang={code}
                    aria-current={code === lang ? "true" : undefined}
                    aria-label={`${code.toUpperCase()}, ${NAMES[code]}`}
                >
                    {code.toUpperCase()}
                </a>
            ))}
        </div>
    );
}
