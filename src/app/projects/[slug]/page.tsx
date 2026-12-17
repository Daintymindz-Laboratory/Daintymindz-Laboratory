import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, statusClasses } from "../../data/projects";
import CitationCopyButton from "../../components/CitationCopyButton";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const project = projects.find((p) => p.slug === slug);
    if (!project) return { title: "Project Not Found" };
    return {
      title: `${project.name} | DAINTYMINDZ LAB`,
      description: project.solution,
      alternates: {
        canonical: `https://daintymindz.com/projects/${slug}`,
      },
      openGraph: {
        title: project.name,
        description: project.solution,
        type: "article",
        url: `https://daintymindz.com/projects/${slug}`,
        images: project.image
          ? [
              {
                url: project.image,
                width: 1200,
                height: 630,
                alt: project.name,
              },
            ]
          : undefined,
      },
      twitter: {
        card: "summary_large_image",
        title: project.name,
        description: project.solution,
        images: project.image ? [project.image] : undefined,
      },
    };
  });
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <main className="gradient-mesh min-h-screen">
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="section-depth-soft absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 font-body text-sm text-foreground/55 hover:text-amber transition-colors"
          >
            ← All projects
          </Link>

          <div className="mt-10 mb-10">
            <div className="flex items-center gap-4 mb-6">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full border text-[10px] font-semibold tracking-[0.24em] uppercase ${statusClasses[project.status] ?? "bg-foreground/8 text-foreground/70 border-foreground/10"}`}
              >
                {project.status}
              </span>
              <span className="font-body text-xs text-foreground/40 tracking-wide">
                {project.category}
              </span>
              {project.venue && (
                <span className="font-body text-xs text-amber/70 tracking-wide">
                  {project.venue}
                </span>
              )}
            </div>

            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight">
              {project.name}
            </h1>

            {(project.paperUrl || project.posterUrl || project.doiUrl || project.zenodoUrl || project.ieeeUrl) && (
              <div className="mt-6 flex flex-wrap gap-4">
                {project.doiUrl && (
                  <a
                    href={project.doiUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-2 px-6 py-3 bg-amber text-graphite-deep font-display font-bold text-sm tracking-wider rounded-2xl hover:bg-amber-light transition-colors"
                  >
                    View Dataset →
                  </a>
                )}
                {project.zenodoUrl && (
                  <a
                    href={project.zenodoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-2 px-6 py-3 border border-foreground/15 text-foreground/70 font-display font-semibold text-sm tracking-wider rounded-2xl hover:border-amber/50 hover:text-amber transition-colors"
                  >
                    View on Zenodo →
                  </a>
                )}
                {project.ieeeUrl && (
                  <a
                    href={project.ieeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-2 px-6 py-3 border border-foreground/15 text-foreground/70 font-display font-semibold text-sm tracking-wider rounded-2xl hover:border-amber/50 hover:text-amber transition-colors"
                  >
                    View on IEEE DataPort →
                  </a>
                )}
                {project.paperUrl && (
                  <a
                    href={project.paperUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-2 px-6 py-3 bg-amber text-graphite-deep font-display font-bold text-sm tracking-wider rounded-2xl hover:bg-amber-light transition-colors"
                  >
                    Read the Paper →
                  </a>
                )}
                {project.posterUrl && (
                  <a
                    href={project.posterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="press inline-flex items-center gap-2 px-6 py-3 border border-foreground/15 text-foreground/70 font-display font-semibold text-sm tracking-wider rounded-2xl hover:border-amber/50 hover:text-amber transition-colors"
                  >
                    View the Poster →
                  </a>
                )}
              </div>
            )}
          </div>

          {project.image && (
            <div className={`mb-10 surface-panel border border-foreground/5 rounded-2xl overflow-hidden ${project.imageFit === "contain" ? "bg-[#f3f0e8]" : ""}`}>
              <Image
                src={project.image}
                alt={project.name}
                width={1200}
                height={675}
                sizes="(min-width: 1024px) 768px, 100vw"
                className={`w-full h-auto ${project.imageFit === "contain" ? "object-contain" : ""}`}
                priority
              />
            </div>
          )}

          <div className="space-y-6">
            {project.publicationType && (
              <div className="surface-panel border border-foreground/5 rounded-2xl p-6 sm:p-8">
                <p className="font-body text-xs font-semibold tracking-[0.3em] uppercase text-amber mb-6">
                  Publication details
                </p>
                <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
                  {[
                    ["Organization", project.organization],
                    ["Publication type", project.publicationType],
                    ["Publication date", project.publicationDate],
                    ["Version", project.version],
                    ["Licence", project.license],
                  ].filter(([, value]) => value).map(([label, value]) => (
                    <div key={label} className={label === "Licence" ? "sm:col-span-2" : ""}>
                      <dt className="font-body text-xs uppercase tracking-wider text-foreground/40 mb-1">
                        {label}
                      </dt>
                      <dd className="font-body text-sm leading-relaxed text-foreground/75">
                        {value}
                      </dd>
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <dt className="font-body text-xs uppercase tracking-wider text-foreground/40 mb-1">
                      Authors
                    </dt>
                    <dd className="font-body text-sm leading-relaxed text-foreground/75">
                      {project.authors?.join("; ")}
                    </dd>
                  </div>
                  <div className="sm:col-span-2">
                    <dt className="font-body text-xs uppercase tracking-wider text-foreground/40 mb-1">
                      DOI
                    </dt>
                    <dd>
                      <a
                        href={project.doiUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-body text-sm text-amber hover:text-amber-light transition-colors break-all"
                      >
                        {project.doi}
                      </a>
                    </dd>
                  </div>
                </dl>
              </div>
            )}

            <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                {project.publicationType ? "Dataset overview" : "The Problem"}
              </h2>
              <p className="font-body text-base leading-relaxed text-foreground/60">
                {project.publicationType ? project.solution : project.problem}
              </p>
            </div>

            {!project.publicationType && <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                The Solution
              </h2>
              <p className="font-body text-base leading-relaxed text-foreground/60">
                {project.solution}
              </p>
            </div>}

            {project.citation && (
              <div className="surface-panel border border-foreground/5 rounded-2xl p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-4">
                  <h2 className="font-display font-bold text-2xl text-foreground">
                    Recommended citation
                  </h2>
                  <CitationCopyButton citation={project.citation} />
                </div>
                <p className="font-body text-sm leading-relaxed text-foreground/60 break-words">
                  {project.citation}
                </p>
              </div>
            )}

            <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                {project.publicationType ? "Research tags" : "Departments"}
              </h2>
              <div className="flex flex-wrap gap-3">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 text-sm font-body font-semibold tracking-wider uppercase border border-amber/15 text-amber/70 rounded-2xl"
                  >
                    {project.publicationType ? tag : `#${tag}`}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
