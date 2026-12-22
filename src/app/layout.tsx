import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@/css/site.css";

// Subset of the variable fonts: only the width and weights this site uses (17 + 24 KB instead of 108).
const heading = localFont({
    src: "../fonts/bricolage-condensed.woff2",
    weight: "600 700",
    variable: "--font-heading",
    display: "swap",
    fallback: ["Arial Narrow", "Arial", "sans-serif"],
});
const body = localFont({
    src: "../fonts/geist.woff2",
    weight: "400 700",
    variable: "--font-body",
    display: "swap",
    fallback: ["system-ui", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#d8e7f8",
};

export const metadata: Metadata = {
    metadataBase: new URL("https://sanderc.net"),
    title: "Sander Constantin",
    icons: { icon: "/favicon.png", apple: "/icon.png" },
    manifest: "/manifest.json",
};

/** Runs before first paint: sends visitors on an English URL to the language they picked, or their browser's. */
const LANGUAGE_REDIRECT = `(function(){var p=location.pathname;if(/^\\/(nl|fr)(\\/|$)/.test(p)||!/^\\/((experience|education|skills|portfolio|about)\\/?)?$/.test(p))return;var l;try{l=localStorage.getItem("lang")}catch(e){}l=l||(navigator.language||"").slice(0,2);if(l==="nl"||l==="fr")location.replace("/"+l+p+location.search+location.hash)})()`;

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" className={`${heading.variable} ${body.variable}`} suppressHydrationWarning>
            <head>
                <script data-keep="" dangerouslySetInnerHTML={{ __html: LANGUAGE_REDIRECT }} />
            </head>
            <body>
                {children}
                <script
                    data-keep=""
                    defer
                    src="/site.js"
                    data-ga="G-GME7FWE6QL"
                    data-traces-endpoint={process.env.NEXT_PUBLIC_TRACES_ENDPOINT}
                    data-traces-key={process.env.NEXT_PUBLIC_TRACES_KEY}
                />
            </body>
        </html>
    );
}
