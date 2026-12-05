import { Section } from "../components/Layout";
import { cn } from "../cn";

export type GalleryImage = { src: string; alt: string; caption?: string };

/** A page-level image grid: moodboards, photography, process shots. */
export function GalleryBlock({
  label,
  images,
  columns = 2,
  id,
}: {
  label?: string;
  images: GalleryImage[];
  columns?: 2 | 3;
  id?: string;
}) {
  return (
    <Section label={label} id={id}>
      <ul className={cn("grid gap-3", columns === 3 ? "grid-cols-2 sm:grid-cols-3" : "grid-cols-1 sm:grid-cols-2")}>
        {images.map((img) => (
          <li key={img.src}>
            <figure>
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full rounded-lg bg-paper-alt object-cover outline outline-1 -outline-offset-1 outline-black/10 dark:outline-white/10"
              />
              {img.caption && <figcaption className="mt-2 text-sm text-faint">{img.caption}</figcaption>}
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
