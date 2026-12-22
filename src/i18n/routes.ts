export type Lang = "en" | "nl" | "fr";

export const LANGS: Lang[] = ["en", "nl", "fr"];
export const DEFAULT_LANG: Lang = "en";
export const PREFIXED_LANGS: Lang[] = ["nl", "fr"];

/** "/about" in Dutch becomes "/nl/about/". English lives at the root. Always ends in a slash, like the canonical URLs. */
export function localizePath(path: string, lang: Lang): string {
    const clean = path.replace(/^\/|\/$/g, "");
    const prefix = lang === DEFAULT_LANG ? "" : `/${lang}`;
    return clean ? `${prefix}/${clean}/` : `${prefix}/`;
}
