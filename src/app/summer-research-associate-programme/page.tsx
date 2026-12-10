import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { researchAssociatePaths } from "../data/careers";
import { team } from "../data/team";

export const metadata: Metadata = {
  title: "Summer Research Associate Programme | DAINTYMINDZ LAB",
  description:
    "Explore the six-month DaintyMindz Summer Research Associate Programme for young African graduates across machine learning, data analytics, data operations, and software engineering.",
  alternates: {
    canonical: "https://daintymindz.com/summer-research-associate-programme",
  },
};

const cohort = [
  { slug: "kings", track: "Machine Learning", period: "August 2026 to January 2027" },
  { slug: "victory", track: "Data Operations", period: "August 2026 to January 2027" },
  { slug: "tobi", track: "Data Analytics", period: "August 2026 to January 2027" },
  { slug: "collins", track: "Software Engineering", period: "August 2026 to October 2026" },
].map((entry) => ({
  ...entry,
  member: team.find((person) => person.slug === entry.slug)!,
}));

const programmeStages = [
  {
    number: "01",
    title: "Learn",
    description: "Build research foundations through mentorship, guided reading, and practical methods.",
  },
  {
    number: "02",
    title: "Contribute",
    description: "Join a discipline-specific workstream and collaborate on real laboratory projects.",
  },
  {
    number: "03",
    title: "Deliver",
    description: "Produce documented analysis, datasets, software, experiments, or research outputs.",
  },
  {
    number: "04",
    title: "Progress",
    description: "Standout Associates may be retained and continue as Junior Research Associates.",
  },
] as const;

export default function SummerResearchAssociateProgrammePage() {
  return (
    <main className="gradient-mesh min-h-screen">
      <section className="relative overflow-hidden pb-24 pt-32 lg:pb-36 lg:pt-40">
        <div className="section-depth-soft absolute inset-0" />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-12">
          <Link
            href="/careers"
            className="font-body text-sm text-foreground/55 transition-colors hover:text-amber"
          >
            ← Back to Careers
          </Link>

          <header className="mt-10 max-w-5xl">
            <div className="flex flex-wrap items-center gap-3">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.4em] text-amber">
                Summer Research Associate Programme
              </p>
              <span className="rounded-full border border-emerald-400/25 bg-emerald-500/8 px-3 py-1 font-body text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                2026 cohort in progress
              </span>
            </div>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-tight text-foreground sm:text-5xl lg:text-7xl">
              Six months to grow from <span className="text-amber-gradient">graduate to researcher</span>
            </h1>
            <p className="mt-7 max-w-4xl font-body text-base leading-8 text-foreground/60 sm:text-lg">
              A mentored training programme for young African graduates ready to gain practical research experience, contribute to meaningful projects, and build the evidence needed for a long-term research career.
            </p>
          </header>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Current cohort", "Aug 2026 to Jan 2027"],
              ["Duration", "6 months"],
              ["Mode", "Remote"],
              ["Next cohort", "Begins August 2027"],
            ].map(([label, value]) => (
              <div key={label} className="surface-panel rounded-sm border border-foreground/5 p-6">
                <p className="font-body text-xs font-semibold uppercase tracking-[0.28em] text-amber">{label}</p>
                <p className="mt-3 font-display text-xl font-bold text-foreground">{value}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-sm border border-amber/25 bg-amber/8 px-6 py-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
            <div>
              <p className="font-display text-xl font-bold text-foreground">Applications are currently closed</p>
              <p className="mt-2 max-w-3xl font-body text-sm leading-7 text-foreground/60">
                The 2026 cohort will conclude in January 2027. Recruitment details for the cohort beginning in August 2027 will be published on this page and Careers when available.
              </p>
            </div>
            <a
              href="mailto:careers@daintymindz.com?subject=2027%20Summer%20Research%20Associate%20Programme"
              className="mt-5 inline-flex shrink-0 items-center gap-2 rounded-sm border border-amber/35 px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-amber transition-colors hover:bg-amber hover:text-graphite-deep sm:mt-0"
            >
              Ask about 2027 <span aria-hidden="true">↗</span>
            </a>
          </div>

          <section className="mt-20">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">The experience</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">How the programme works</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {programmeStages.map((stage) => (
                <article key={stage.number} className="border-t border-amber/40 pt-5">
                  <span className="font-display text-sm font-bold text-amber">{stage.number}</span>
                  <h3 className="mt-4 font-display text-xl font-bold text-foreground">{stage.title}</h3>
                  <p className="mt-3 font-body text-sm leading-7 text-foreground/55">{stage.description}</p>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">Choose a pathway</p>
            <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">Four research tracks</h2>
            <div className="mt-9 grid gap-6 md:grid-cols-2">
              {researchAssociatePaths.map((path) => (
                <article key={path.title} className="surface-panel rounded-sm border border-foreground/5 p-7 sm:p-8">
                  <h3 className="font-display text-2xl font-bold text-foreground">{path.title}</h3>
                  <p className="mt-4 font-body text-sm leading-7 text-foreground/60">{path.description}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {path.strengths.map((strength) => (
                      <span key={strength} className="rounded-sm bg-amber/8 px-3 py-1.5 font-body text-xs text-amber">
                        {strength}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="mt-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">Meet the current cohort</p>
                <h2 className="mt-4 font-display text-3xl font-extrabold text-foreground sm:text-4xl">August 2026 cohort</h2>
              </div>
              <p className="max-w-xl font-body text-sm leading-7 text-foreground/55">
                Three Associates continue through January 2027. Collins Ugwu participated from August to October 2026.
              </p>
            </div>

            <div className="mt-9 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
              {cohort.map(({ member, track, period }) => (
                <Link
                  key={member.slug}
                  href={`/team/${member.slug}`}
                  className="group surface-panel overflow-hidden rounded-sm border border-foreground/5 transition-colors hover:border-amber/30"
                >
                  <div className="relative aspect-square bg-foreground/5">
                    <Image
                      src={member.photo}
                      alt={member.name}
                      fill
                      sizes="(min-width: 1280px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="p-5">
                    <p className="font-body text-[10px] font-semibold uppercase tracking-[0.22em] text-amber">{track}</p>
                    <h3 className="mt-2 font-display text-xl font-bold text-foreground transition-colors group-hover:text-amber">{member.name}</h3>
                    <p className="mt-2 font-body text-xs leading-6 text-foreground/45">{period}</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          <section className="mt-20 grid gap-6 lg:grid-cols-2">
            <div className="surface-panel rounded-sm border border-foreground/5 p-8 sm:p-10">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">Who it is for</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground">Young graduates ready to build</h2>
              <p className="mt-4 font-body text-sm leading-7 text-foreground/60">
                The programme is designed for early-career African graduates with evidence of interest in their chosen track, a willingness to learn, and the discipline to contribute consistently in a remote research environment.
              </p>
            </div>
            <div className="surface-panel rounded-sm border border-foreground/5 p-8 sm:p-10">
              <p className="font-body text-xs font-semibold uppercase tracking-[0.3em] text-amber">What comes next</p>
              <h2 className="mt-4 font-display text-3xl font-bold text-foreground">A pathway to Junior RA</h2>
              <p className="mt-4 font-body text-sm leading-7 text-foreground/60">
                The programme is developmental, not an automatic employment offer. Based on performance, research quality, reliability, and laboratory needs, the strongest Associates may be invited to continue as Junior Research Associates.
              </p>
              <Link href="/careers" className="mt-7 inline-flex items-center gap-2 font-display text-sm font-bold uppercase tracking-wider text-amber hover:text-amber-light">
                See the DaintyMindz career ladder <span aria-hidden="true">→</span>
              </Link>
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}
