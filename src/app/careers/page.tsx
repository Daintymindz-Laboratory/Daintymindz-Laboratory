import type { Metadata } from "next";
import Link from "next/link";
import { applicationSteps, researchAssociatePaths } from "../data/careers";

const careerLadder = [
  {
    level: "01",
    title: "Intern",
    description: "Build foundational experience through a structured, mentored placement.",
  },
  {
    level: "02",
    title: "Summer Research Associate",
    description: "Complete the six-month graduate research training programme.",
  },
  {
    level: "03",
    title: "Junior Research Associate",
    description: "Contribute to supervised delivery and begin coached mentorship practice, learning how to guide others.",
  },
  {
    level: "04",
    title: "Research Associate",
    description: "Own defined workstreams, deliver rigorous research outputs, and learn to coach Junior Research Associates.",
  },
  {
    level: "05",
    title: "Senior Research Associate",
    description: "Lead complex workstreams, mentor and coach growing researchers, and strengthen research quality.",
  },
  {
    level: "06",
    title: "Principal Researcher",
    description: "Set research direction, lead major programmes, and represent the laboratory's scholarship.",
  },
] as const;

export const metadata: Metadata = {
  title: "Careers | DAINTYMINDZ LAB",
  description:
    "Explore Research Associate, internship, and collaboration pathways at DaintyMindz Laboratory.",
  alternates: { canonical: "https://daintymindz.com/careers" },
};

export default function CareersPage() {
  return (
    <main className="gradient-mesh min-h-screen">
      <section className="relative overflow-hidden pb-24 pt-32 lg:pb-36 lg:pt-40">
        <div className="section-depth-soft absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <header className="mx-auto max-w-4xl text-center">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.4em] text-amber">
              Careers at DaintyMindz
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-5xl">
              Find your path into the <span className="text-amber-gradient">lab</span>
            </h1>
            <p className="mx-auto mt-7 max-w-3xl font-body text-base leading-8 text-foreground/60 sm:text-lg">
              Join a distributed team working across research, data, machine learning, and software. Our opportunities range from Research Associate roles to structured internships and project collaboration.
            </p>
          </header>

          <div className="mx-auto mt-12 max-w-4xl rounded-2xl border border-amber/25 bg-amber/8 px-6 py-6 text-center">
            <p className="font-display text-lg font-bold text-foreground">No current openings</p>
            <p className="mt-2 font-body text-sm leading-6 text-foreground/60">
              We are not accepting applications at this time. When a role opens, the vacancy and its official application link will be published here.
            </p>
            <a
              href="mailto:careers@daintymindz.com?subject=Career%20Enquiry"
              className="mt-5 inline-flex items-center gap-2 rounded-2xl border border-amber/35 px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-amber transition-colors hover:bg-amber hover:text-graphite-deep"
            >
              Email careers@daintymindz.com <span aria-hidden="true">↗</span>
            </a>
          </div>

          <section className="relative mt-20 overflow-hidden rounded-2xl border border-amber/20 bg-amber/6 p-8 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-amber/10 blur-3xl" />
            <div className="relative grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="font-body text-xs font-semibold uppercase tracking-[0.35em] text-amber">
                    Summer Research Associate Programme
                  </p>
                  <span className="rounded-full border border-amber/25 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-wider text-amber">
                    2027 cohort ahead
                  </span>
                </div>
                <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">
                  Six months to grow from graduate to researcher
                </h2>
                <p className="mt-5 font-body text-base leading-8 text-foreground/60">
                  The DaintyMindz Summer Research Associate Programme is a six-month training pathway for young African graduates who want to build practical research experience in machine learning, data analytics, data operations, or software engineering. Associates learn through mentorship, collaborative projects, documentation, and real research delivery.
                </p>
                <p className="mt-4 font-body text-base leading-8 text-foreground/60">
                  At the end of each cohort, standout Associates may be retained as Junior Research Associates and continue growing with the laboratory. Details for the 2027 programme will be announced on this page when recruitment opens.
                </p>
                <div className="mt-7 flex flex-wrap gap-5">
                  <Link
                    href="/summer-research-associate-programme"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber hover:text-amber-light"
                  >
                    Explore the programme <span aria-hidden="true">→</span>
                  </Link>
                  <a
                    href="mailto:careers@daintymindz.com?subject=2027%20Summer%20Research%20Associate%20Programme"
                    className="inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-foreground/50 hover:text-amber"
                  >
                    Ask about 2027 <span aria-hidden="true">↗</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-6">
                {[
                  ["01", "Join", "Enter through a competitive cohort application."],
                  ["02", "Train", "Build research practice through six months of guided work."],
                  ["03", "Deliver", "Contribute to collaborative projects and documented outputs."],
                  ["04", "Progress", "Top performers may continue as Junior Research Associates."],
                ].map(([number, title, description]) => (
                  <div key={number} className="contents">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-amber/30 font-display text-xs font-bold text-amber">
                      {number}
                    </span>
                    <div className="border-b border-foreground/8 pb-5 last:border-0">
                      <h3 className="font-display text-lg font-bold text-foreground">{title}</h3>
                      <p className="mt-1 font-body text-sm leading-6 text-foreground/50">{description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          <section className="mt-20">
            <div className="max-w-3xl">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">
                Research Associate pathways
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                Contribute through your discipline
              </h2>
            </div>

            <div className="mt-9 grid gap-6 md:grid-cols-2">
              {researchAssociatePaths.map((path) => (
                <article key={path.title} className="surface-panel rounded-2xl border border-foreground/5 p-7 sm:p-8">
                  <div className="flex items-start justify-between gap-5">
                    <h3 className="font-display text-2xl font-bold text-foreground">{path.title}</h3>
                    <span className="shrink-0 rounded-full border border-foreground/10 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-wider text-foreground/45">
                      Closed
                    </span>
                  </div>
                  <p className="mt-4 font-body text-sm leading-7 text-foreground/60">{path.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {path.strengths.map((strength) => (
                      <span key={strength} className="rounded-2xl bg-amber/8 px-3 py-1.5 font-body text-xs text-amber">
                        {strength}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <div className="max-w-3xl">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">
                Research career ladder
              </p>
              <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">
                How to grow at DaintyMindz
              </h2>
              <p className="mt-4 font-body text-sm leading-7 text-foreground/60">
                Progression is based on demonstrated research quality, technical contribution, reliability, mentorship, and the needs of the laboratory. Completing one level does not guarantee automatic promotion, but each stage builds evidence for the next.
              </p>
            </div>

            <div className="relative mx-auto mt-12 max-w-5xl pb-4 pt-12">
              <div className="absolute left-0 top-0 w-24 text-center md:left-1/2 md:w-40 md:-translate-x-1/2" aria-hidden="true">
                <span className="font-display text-3xl text-amber">↑</span>
                <p className="font-body text-[9px] font-bold uppercase tracking-[0.3em] text-amber/70">Grow upward</p>
              </div>

              <div className="absolute bottom-0 left-8 top-12 w-3 rounded-full border border-amber/35 bg-amber/15 shadow-[0_0_30px_rgba(213,156,16,0.12)] md:left-[calc(50%-4rem)]" aria-hidden="true" />
              <div className="absolute bottom-0 left-20 top-12 w-3 rounded-full border border-amber/35 bg-amber/15 shadow-[0_0_30px_rgba(213,156,16,0.12)] md:left-auto md:right-[calc(50%-4rem)]" aria-hidden="true" />

              <div className="relative space-y-5">
                {[...careerLadder].reverse().map((step, index) => {
                  const isHighest = index === 0;
                  const isStartingPoint = index === careerLadder.length - 1;
                  const placeLeft = index % 2 === 0;

                  return (
                    <article key={step.level} className="relative flex min-h-32 items-center">
                      <span
                        className="absolute left-8 top-1/2 z-10 h-3 w-15 -translate-y-1/2 rounded-full border border-amber/40 bg-amber shadow-[0_0_18px_rgba(213,156,16,0.35)] md:left-1/2 md:w-32 md:-translate-x-1/2"
                        aria-hidden="true"
                      />
                      <div
                        className={`ml-28 w-[calc(100%-7rem)] rounded-2xl border p-5 shadow-xl shadow-black/5 backdrop-blur-sm md:ml-0 md:w-[calc(50%-6rem)] md:p-6 ${
                          placeLeft ? "md:mr-auto md:text-right" : "md:ml-auto"
                        } ${
                          isHighest
                            ? "border-amber/40 bg-amber/10"
                            : "border-foreground/8 bg-background/45"
                        }`}
                      >
                        <div className={`flex items-center gap-3 ${placeLeft ? "md:justify-end" : ""}`}>
                          <span className="font-display text-xs font-bold text-amber">{step.level}</span>
                          {isHighest && (
                            <span className="rounded-full border border-amber/30 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-wider text-amber">
                              Highest grade
                            </span>
                          )}
                          {isStartingPoint && (
                            <span className="rounded-full border border-foreground/15 px-2.5 py-1 font-body text-[9px] font-bold uppercase tracking-wider text-foreground/50">
                              Start here
                            </span>
                          )}
                        </div>
                        <h3 className="mt-3 font-display text-xl font-bold text-foreground sm:text-2xl">{step.title}</h3>
                        <p className="mt-2 font-body text-sm leading-7 text-foreground/55">{step.description}</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>

            <aside className="mt-6 flex flex-col gap-5 rounded-2xl border border-sky-400/15 bg-sky-500/5 p-7 sm:flex-row sm:items-center sm:justify-between">
              <div className="max-w-3xl">
                <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-sky-300">
                  External pathway
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-foreground">Research Collaborator</h3>
                <p className="mt-2 font-body text-sm leading-7 text-foreground/55">
                  Researchers, institutions, and domain specialists can collaborate on a defined project without joining the internal career ladder.
                </p>
              </div>
              <Link href="/contact" className="shrink-0 font-display text-sm font-bold uppercase tracking-wider text-amber hover:text-amber-light">
                Propose a collaboration <span aria-hidden="true">→</span>
              </Link>
            </aside>
          </section>

          <section className="mt-20 grid gap-6 lg:grid-cols-2">
            <article className="surface-panel rounded-2xl border border-foreground/5 p-8 sm:p-10">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">Early career</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground">Internship Programme</h2>
              <p className="mt-4 font-body text-sm leading-7 text-foreground/60">
                Our four-month, remote internship programme gives undergraduate students practical experience across the same four research tracks. Cohort dates and applications are announced only when recruitment opens.
              </p>
              <Link href="/internships" className="mt-7 inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-amber hover:text-amber-light">
                EXPLORE THE PROGRAMME <span aria-hidden="true">→</span>
              </Link>
            </article>

            <article className="surface-panel rounded-2xl border border-foreground/5 p-8 sm:p-10">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">Work with us</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground">Research collaboration</h2>
              <p className="mt-4 font-body text-sm leading-7 text-foreground/60">
                Researchers, institutions, and domain specialists can propose a focused collaboration even when recruitment is closed. Collaboration inquiries are assessed separately from employment applications.
              </p>
              <Link href="/contact" className="mt-7 inline-flex items-center gap-2 font-display text-sm font-bold tracking-wider text-amber hover:text-amber-light">
                DISCUSS A COLLABORATION <span aria-hidden="true">→</span>
              </Link>
            </article>
          </section>

          <section className="mt-20">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">How applications work</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">A clear path when roles open</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {applicationSteps.map((step) => (
                <article key={step.number} className="border-t border-amber/40 pt-5">
                  <span className="font-display text-sm font-bold text-amber">{step.number}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">{step.title}</h3>
                  <p className="mt-3 font-body text-sm leading-7 text-foreground/55">{step.description}</p>
                </article>
              ))}
            </div>
            <p className="mt-8 font-body text-sm leading-7 text-foreground/55">
              Questions about employment opportunities can be sent to{" "}
              <a className="font-semibold text-amber hover:text-amber-light" href="mailto:careers@daintymindz.com?subject=Career%20Enquiry">
                careers@daintymindz.com
              </a>
              .
            </p>
          </section>
        </div>
      </section>
    </main>
  );
}
