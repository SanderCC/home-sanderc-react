// Runs after `next build`. The site has no client components, so React is not needed in the browser:
// - removes the Next.js/React scripts, leaving only the scripts marked data-keep;
// - puts the (small) CSS inside the page, so nothing blocks the first paint;
// - sets the right <html lang> on the Dutch and French pages (the root layout is shared).
import { readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";

for (const file of await readdir("src", { recursive: true })) {
    if (/\.tsx?$/.test(file) && /^\s*["']use client["']/m.test(await readFile(join("src", file), "utf8"))) {
        throw new Error(
            `src/${file} is a client component, but the exported site ships without React. Use public/site.js instead.`,
        );
    }
}

const files = await readdir("out", { recursive: true });
const pages = files.filter((f) => f.endsWith(".html"));
if (pages.length < 18) throw new Error(`Expected at least 18 pages, found ${pages.length}`);

for (const file of pages) {
    const path = join("out", file);
    let html = await readFile(path, "utf8");

    html = html.replace(/<script\b([^>]*)>[\s\S]*?<\/script>/g, (tag, attrs) =>
        attrs.includes("data-keep") || attrs.includes("application/ld+json") ? tag.replace(' data-keep=""', "") : "",
    );
    html = html.replace(/<link\b[^>]*\bas="script"[^>]*>/g, "");

    const sheets = [...html.matchAll(/<link rel="stylesheet" href="([^"?]+)[^>]*>/g)];
    if (!sheets.length) throw new Error(`No stylesheet found in ${path}`);
    for (const [tag, href] of sheets) {
        const css = await readFile(join("out", href), "utf8");
        html = html.replace(tag, () => `<style>${css}</style>`);
    }

    const lang = /^(nl|fr)\b/.exec(file)?.[1];
    if (lang) {
        if (!html.includes('<html lang="en"')) throw new Error(`Unexpected <html> tag in ${path}`);
        html = html.replace('<html lang="en"', `<html lang="${lang}"`);
    }
    if (html.includes("/_next/static/chunks") || html.includes("__next_f"))
        throw new Error(`Next.js scripts left in ${path}`);
    await writeFile(path, html);
}

// Router payloads and bundles nobody requests any more.
for (const file of files.filter((f) => f.endsWith(".txt") && f !== "robots.txt")) await rm(join("out", file));
await rm("out/_next/static/chunks", { recursive: true });
await rm("out/_next/static/css", { recursive: true });
