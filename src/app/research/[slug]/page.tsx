import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { thrusts } from "../../data/research";
import { projects } from "../../data/projects";

export function generateStaticParams() {
  return thrusts.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  return params.then(({ slug }) => {
    const thrust = thrusts.find((t) => t.slug === slug);
    if (!thrust) return { title: "Research Thrust Not Found" };
    return {
      title: `${thrust.shortTitle} | DAINTYMINDZ LAB`,
      description: thrust.description,
      alternates: {
        canonical: `https://daintymindz.com/research/${slug}`,
      },
      openGraph: {
        title: thrust.title,
        description: thrust.description,
        type: "article",
        url: `https://daintymindz.com/research/${slug}`,
      },
      twitter: {
        card: "summary_large_image",
        title: thrust.shortTitle,
        description: thrust.description,
      },
    };
  });
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const thrust = thrusts.find((t) => t.slug === slug);
  if (!thrust) notFound();

  const relatedProjects = thrust.relatedProjectSlugs
    .map((projectSlug) => projects.find((project) => project.slug === projectSlug))
    .filter((project): project is NonNullable<typeof project> => Boolean(project));

  return (
    <main className="gradient-mesh min-h-screen">
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="section-depth-soft absolute inset-0" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-12">
          <Link
            href="/research"
            className="inline-flex items-center gap-2 font-body text-sm text-foreground/55 hover:text-amber transition-colors"
          >
            ← All research thrusts
          </Link>

          <div className="mt-10 mb-10">
            <p className="font-body text-xs font-semibold tracking-[0.3em] text-amber/50 uppercase mb-3">
              {thrust.shortTitle}
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight">
              {thrust.title}
            </h1>
          </div>

          <div className="mb-10 surface-panel border border-foreground/5 rounded-2xl overflow-hidden">
            <div className="relative w-full aspect-video">
              <Image
                src={thrust.image}
                alt={thrust.title}
                fill
                sizes="(min-width: 1024px) 768px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <p className="font-body text-xs font-semibold tracking-[0.3em] text-amber uppercase mb-3">Our mission</p>
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">What this thrust exists to do</h2>
              <p className="font-body text-base leading-relaxed text-foreground/60">
                {thrust.mission}
              </p>
            </div>

            <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <p className="font-body text-xs font-semibold tracking-[0.3em] text-amber uppercase mb-3">Research agenda</p>
              <h2 className="font-display font-bold text-2xl text-foreground mb-6">Questions we investigate</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                {thrust.researchQuestions.map((question, index) => (
                  <article key={question} className="rounded-2xl border border-foreground/10 p-5">
                    <span className="font-display text-xs font-bold text-amber/70">0{index + 1}</span>
                    <p className="mt-3 font-body text-sm leading-7 text-foreground/65">{question}</p>
                  </article>
                ))}
              </div>
            </div>

            <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                Why This Matters
              </h2>
              <p className="font-body text-base leading-relaxed text-foreground/60 mb-8">
                {thrust.whyItMatters}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                {thrust.stats.map((stat) => (
                  <a
                    key={stat.label}
                    href={stat.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group block p-6 border border-foreground/10 rounded-2xl hover:border-amber/40 transition-colors"
                  >
                    <div className="font-display font-extrabold text-3xl sm:text-4xl text-amber mb-2">
                      {stat.value}
                    </div>
                    <p className="font-body text-sm text-foreground/60 leading-relaxed mb-3">
                      {stat.label}
                    </p>
                    <p className="font-body text-xs text-foreground/40 tracking-wide group-hover:text-amber transition-colors">
                      Source: {stat.source} ↗
                    </p>
                  </a>
                ))}
              </div>
            </div>

            <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                How we work
              </h2>
              <p className="font-body text-sm leading-7 text-foreground/55 mb-6">
                We combine scientific rigour with practical delivery. Methods are selected for the research question, the operating environment, and the people expected to use the result.
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {thrust.methods.map((method) => (
                  <div key={method} className="flex items-start gap-3 rounded-2xl border border-foreground/8 p-4">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber" aria-hidden="true" />
                    <span className="font-body text-sm leading-6 text-foreground/65">{method}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
                <h2 className="font-display font-bold text-2xl text-foreground mb-5">Where we apply it</h2>
                <ul className="space-y-3">
                  {thrust.applicationAreas.map((area) => (
                    <li key={area} className="flex gap-3 font-body text-sm leading-6 text-foreground/60">
                      <span className="text-amber" aria-hidden="true">→</span>{area}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
                <h2 className="font-display font-bold text-2xl text-foreground mb-5">What we produce</h2>
                <ul className="space-y-3">
                  {thrust.intendedOutputs.map((output) => (
                    <li key={output} className="flex gap-3 font-body text-sm leading-6 text-foreground/60">
                      <span className="text-amber" aria-hidden="true">→</span>{output}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {thrust.slug === "software-systems" && (
              <div className="surface-panel border border-amber/20 rounded-2xl p-8 text-center">
                <h2 className="font-display font-bold text-2xl text-foreground mb-4">
                  See What We&apos;ve Shipped
                </h2>
                <p className="font-body text-base text-foreground/60 leading-relaxed mb-6 max-w-xl mx-auto">
                  Browse the software our engineering team has built and
                  deployed: web apps, mobile apps, APIs, and platforms in
                  active use.
                </p>
                <Link
                  href="/portfolio"
                  className="press inline-flex items-center gap-2 px-8 py-3.5 bg-amber text-graphite-deep font-display font-bold text-sm tracking-widest rounded-2xl hover:bg-amber-light transition-colors"
                >
                  VIEW SOFTWARE PORTFOLIO →
                </Link>
              </div>
            )}

            {relatedProjects.length > 0 && (
              <div className="surface-panel border border-foreground/5 rounded-2xl p-8">
                <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                  Related Projects
                </h2>
                <div className="space-y-4">
                  {relatedProjects.map((project) => (
                    <Link
                      key={project.slug}
                      href={`/projects/${project.slug}`}
                      className="group flex items-center justify-between p-4 rounded-2xl border border-foreground/5 hover:border-amber/20 transition-colors"
                    >
                      <div>
                        <h3 className="font-display font-bold text-foreground group-hover:text-amber transition-colors">
                          {project.name}
                        </h3>
                        <p className="mt-1 font-body text-sm text-foreground/50">
                          {project.solution.slice(0, 120)}…
                        </p>
                      </div>
                      <span className="text-foreground/30 group-hover:text-amber transition-colors">
                        →
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl border border-amber/25 bg-amber/[0.04] p-8 sm:p-10">
              <p className="font-body text-xs font-semibold tracking-[0.3em] text-amber uppercase mb-3">Work with this thrust</p>
              <h2 className="font-display font-bold text-2xl text-foreground mb-4">Collaborate with DaintyMindz</h2>
              <p className="font-body text-base leading-7 text-foreground/60 max-w-2xl">{thrust.collaboration}</p>
              <div className="mt-7 flex flex-wrap gap-4">
                <Link href="/contact" className="press inline-flex items-center gap-2 rounded-2xl bg-amber px-6 py-3 font-display text-xs font-bold tracking-widest text-graphite-deep transition-colors hover:bg-amber-light">
                  DISCUSS A COLLABORATION →
                </Link>
                <Link href="/careers" className="press inline-flex items-center gap-2 rounded-2xl border border-foreground/15 px-6 py-3 font-display text-xs font-bold tracking-widest text-foreground/70 transition-colors hover:border-amber/40 hover:text-amber">
                  EXPLORE CAREER PATHS
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
