import Image from "next/image";
import Link from "next/link";
import { galleryImages } from "../data/gallery";
import { Stagger } from "./motion";

export default function GalleryPreview() {
  const featured = galleryImages.filter((image) => image.featured);

  return (
    <section className="section-padding overflow-hidden bg-background" aria-labelledby="inside-title">
      <div className="mx-auto max-w-7xl px-6 lg:px-12">
        <div className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="mb-3 font-body text-xs font-semibold uppercase tracking-[0.24em] text-amber">From the lab notebook</p>
            <h2 id="inside-title" className="font-display text-3xl font-semibold text-foreground sm:text-4xl">Inside DaintyMindz</h2>
            <p className="mt-4 max-w-xl font-body leading-relaxed text-foreground/65">Real moments from our research, field documentation, conference presentations and everyday work.</p>
          </div>
          <Link href="/gallery" className="w-fit border-b border-amber pb-1 font-body text-sm font-semibold text-foreground transition-colors hover:text-amber">View the full gallery →</Link>
        </div>

        <Stagger className="grid auto-rows-[11rem] grid-cols-2 gap-3 sm:auto-rows-[15rem] lg:grid-cols-4 lg:gap-4">
          {featured.map((image, index) => (
            <figure key={image.src} className={`group relative overflow-hidden rounded-[1.25rem] ${index === 0 ? "col-span-2 row-span-2" : index === 3 ? "row-span-2" : ""}`}>
              <Image src={image.src} alt={image.alt} fill sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.025]" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-4 pb-4 pt-14 opacity-100 sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
                <figcaption className="font-body text-xs leading-relaxed text-white/90 sm:text-sm">{image.caption}</figcaption>
              </div>
            </figure>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
