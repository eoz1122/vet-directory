interface ArticleCoverProps {
    image: string;
    alt: string;
}

export default function ArticleCover({ image, alt }: ArticleCoverProps) {
    const path = `/images/${image}`;

    return (
        <img
            className="my-6 block h-auto w-full rounded-lg"
            src={`${path}-768.webp`}
            srcSet={`${path}-480.webp 480w, ${path}-768.webp 768w, ${path}-1024.webp 1024w`}
            sizes="(min-width: 900px) 40rem, calc(100vw - 2rem)"
            width={768}
            height={432}
            loading="lazy"
            decoding="async"
            alt={alt}
        />
    );
}
