import type { Metadata } from "next";
import Image from "next/image";
import { galleryCategories, galleryImages } from "../data/gallery";
import { Stagger } from "../components/motion";

export const metadata: Metadata = {
  title: "Gallery | DaintyMindz Laboratory",
  description: "A documentary record of DaintyMindz research, conferences, fieldwork and life in the lab.",
  alternates: { canonical: "https://daintymindz.com/gallery" },
};

export default function GalleryPage() {
  return (
    <main className="min-h-screen bg-background pb-24 pt-36">
      <header className="mx-auto max-w-7xl px-6 lg:px-12">
        <p className="font-body text-xs font-semibold uppercase tracking-[0.24em] text-amber">A living archive</p>
        <h1 className="mt-4 max-w-4xl font-display text-4xl font-semibold leading-tight text-foreground sm:text-5xl">The work, and the people doing it.</h1>
        <p className="mt-6 max-w-2xl font-body text-base leading-relaxed text-foreground/65 sm:text-lg">A documentary view of research at DaintyMindz, from data collection and software development to international presentation.</p>
      </header>

      <div className="mx-auto mt-20 max-w-7xl space-y-24 px-6 lg:px-12">
        {galleryCategories.map((category) => {
          const images = galleryImages.filter((image) => image.category === category);
          return (
            <section key={category} aria-labelledby={category.replaceAll(" ", "-")}>
              <div className="mb-8 flex items-baseline gap-4 border-b border-foreground/15 pb-4">
                <h2 id={category.replaceAll(" ", "-")} className="font-display text-2xl font-semibold text-foreground sm:text-3xl">{category}</h2>
                <span className="font-body text-xs tabular-nums text-foreground/45">{String(images.length).padStart(2, "0")}</span>
              </div>
              <Stagger className="columns-1 gap-5 sm:columns-2 lg:columns-3">
                {images.map((image) => (
                  <figure key={image.src} className="mb-8 break-inside-avoid">
                    <div className="relative overflow-hidden rounded-[1.25rem] bg-foreground/5">
                      <Image src={image.src} alt={image.alt} width={1400} height={1050} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="h-auto w-full object-cover" />
                    </div>
                    <figcaption className="mt-3 max-w-md font-body text-sm leading-relaxed text-foreground/60">{image.caption}</figcaption>
                  </figure>
                ))}
              </Stagger>
            </section>
          );
        })}
      </div>
    </main>
  );
}
