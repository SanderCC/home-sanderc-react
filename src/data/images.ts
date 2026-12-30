/** Screenshots in public/img: <name>-<width>.webp, plus an 800px .jpg for browsers without WebP. All 16:9. */
export const IMAGE_WIDTHS = {
    haspelplanner: [400, 800, 1200],
    "dinner-picker": [400, 800, 1200],
    "wm-tent-service": [400, 800, 1200],
    kbfkb: [400, 800, 1200],
    citradio: [400, 800, 1200],
    traces: [400, 800, 1200],
    belmaison: [400, 800],
    "belmaison-backoffice": [400, 800, 1200],
} as const;

export type ImageName = keyof typeof IMAGE_WIDTHS;
