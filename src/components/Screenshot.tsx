import { IMAGE_WIDTHS, type ImageName } from "@/data/images";

interface Props {
    image: ImageName;
    alt: string;
    /** The rendered width per breakpoint, so phones download the small file. */
    sizes: string;
    eager?: boolean;
}

/** Lazy by default; public/site.js fetches the lazy ones in the background once the page has loaded. */
export default function Screenshot({ image, alt, sizes, eager }: Props) {
    const srcSet = IMAGE_WIDTHS[image].map((w) => `/img/${image}-${w}.webp ${w}w`).join(", ");
    return (
        <picture className="shot">
            <source type="image/webp" srcSet={srcSet} sizes={sizes} />
            <img
                src={`/img/${image}-800.jpg`}
                alt={alt}
                width={800}
                height={450}
                loading={eager ? "eager" : "lazy"}
                decoding="async"
            />
        </picture>
    );
}
