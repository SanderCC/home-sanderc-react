export default function Portrait({ priority, sizes }: { priority?: boolean; sizes: string }) {
    return (
        <picture>
            <source
                type="image/webp"
                srcSet="/img/sander-320.webp 320w, /img/sander-540.webp 540w, /img/sander-729.webp 729w"
                sizes={sizes}
            />
            <img
                className="portrait"
                src="/img/sander-540.png"
                alt="Sander Constantin"
                width={540}
                height={544}
                decoding="async"
                loading={priority ? "eager" : "lazy"}
                // React 18 only knows the lowercase attribute
                {...(priority ? { fetchpriority: "high" } : {})}
            />
        </picture>
    );
}
