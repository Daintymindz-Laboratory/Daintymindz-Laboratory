import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { team } from "../data/team";
import { Stagger } from "../components/motion";

export const metadata: Metadata = {
  title: "Vision 2030 | DaintyMindz Laboratory",
  description:
    "DaintyMindz Laboratory's commitment to train 2,030 Africans by 2030 through internships and research associate programmes.",
  alternates: { canonical: "https://daintymindz.com/vision-2030" },
};

const goal = 2030;
const trainedSlugs = ["gloria", "kings", "victory", "tobi", "collins"];
const trainedPeople = trainedSlugs
  .map((slug) => team.find((member) => member.slug === slug))
  .filter((member): member is NonNullable<typeof member> => Boolean(member));

type FutureProgrammeProps = {
  title: string;
  places: number;
  start: string;
  description: string;
  href: string;
  linkLabel: string;
};

function FutureProgramme({
  title,
  places,
  start,
  description,
  href,
  linkLabel,
}: FutureProgrammeProps) {
  return (
    <article className="rounded-2xl border border-foreground/10 bg-foreground/[0.025] p-6 sm:p-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.3em] text-amber">
            2027 pathway
          </p>
          <h3 className="mt-2 font-display text-2xl font-extrabold text-foreground sm:text-3xl">
            {title}
          </h3>
        </div>
        <span className="w-fit rounded-full border border-amber/25 px-3 py-1 font-body text-[10px] font-bold uppercase tracking-wider text-amber">
          Applications not open
        </span>
      </div>

      <p className="mt-4 max-w-2xl font-body text-sm leading-relaxed text-foreground/60">
        {description}
      </p>
      <div className="mt-5 flex flex-wrap gap-x-8 gap-y-2 font-body text-xs text-foreground/55">
        <p><span className="font-bold text-foreground">{places}</span> planned places</p>
        <p><span className="font-bold text-foreground">Start:</span> {start}</p>
      </div>

      <div className="mt-7 grid grid-cols-5 gap-3 sm:grid-cols-10" aria-label={`${places} planned places`}>
        {Array.from({ length: places }, (_, index) => (
          <div key={index} className="text-center">
            <div className="mx-auto aspect-square w-full max-w-14 rounded-full border border-dashed border-amber/45 bg-amber/[0.035]" />
            <span className="sr-only">Role available</span>
          </div>
        ))}
      </div>

      <p className="mt-4 font-body text-xs text-foreground/40">
        Each circle represents a future participant place.
      </p>
      <Link
        href={href}
        className="mt-6 inline-flex items-center gap-2 font-display text-xs font-bold uppercase tracking-widest text-amber transition-colors hover:text-amber-light"
      >
        {linkLabel} <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}

export default function Vision2030Page() {
  const progress = (trainedPeople.length / goal) * 100;

  return (
    <main className="min-h-screen bg-background pt-28 text-foreground sm:pt-32">
      <section className="px-4 pb-16 sm:px-6 lg:px-12 lg:pb-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.4em] text-amber">
            Our commitment
          </p>
          <h1 className="mt-5 max-w-5xl font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl lg:text-6xl">
            Train 2,030 Africans by 2030.
          </h1>
          <p className="mt-7 max-w-3xl font-body text-base leading-relaxed text-foreground/60 sm:text-lg">
            Vision 2030 is DaintyMindz Laboratory&apos;s commitment to turn access into opportunity. Through structured internships and research associate programmes, we help emerging African talent build practical skills, contribute to meaningful work, and grow into confident professionals and researchers.
          </p>

          <div className="mt-10 rounded-2xl border border-amber/20 bg-amber/[0.035] p-6 sm:p-8">
            <div className="flex items-end justify-between gap-5">
              <div>
                <p className="font-display text-4xl font-extrabold text-amber sm:text-5xl">{trainedPeople.length}</p>
                <p className="mt-1 font-body text-xs uppercase tracking-wider text-foreground/45">people trained so far</p>
              </div>
              <div className="text-right">
                <p className="font-display text-2xl font-extrabold text-foreground sm:text-4xl">2,030</p>
                <p className="mt-1 font-body text-xs uppercase tracking-wider text-foreground/45">2030 goal</p>
              </div>
            </div>
            <div className="mt-6 h-2 overflow-hidden rounded-full bg-foreground/10" role="progressbar" aria-valuemin={0} aria-valuemax={goal} aria-valuenow={trainedPeople.length} aria-label={`${trainedPeople.length} of ${goal} people trained`}>
              <div className="h-full min-w-2 rounded-full bg-amber" style={{ width: `${progress}%` }} />
            </div>
            <p className="mt-3 font-body text-xs text-foreground/45">
              Every person represents practical learning, mentorship, and a step toward a stronger African talent ecosystem.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-foreground/10 bg-foreground/[0.02] px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.35em] text-amber">The first five</p>
          <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-5xl">People trained so far</h2>
          <Stagger className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
            {trainedPeople.map((member) => (
              <Link key={member.slug} href={`/team/${member.slug}`} className="group text-center">
                <div className="relative mx-auto aspect-square w-full max-w-40 overflow-hidden rounded-full border border-foreground/10 bg-foreground/5 transition-colors group-hover:border-amber/60">
                  <Image src={member.photo} alt={member.name} fill sizes="(max-width: 640px) 40vw, 160px" className="object-cover" />
                </div>
                <h3 className="mt-4 font-display text-base font-bold transition-colors group-hover:text-amber">{member.name}</h3>
                <p className="mt-1 font-body text-[11px] leading-relaxed text-foreground/45">{member.role}</p>
              </Link>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-12 lg:py-24">
        <div className="mx-auto max-w-6xl">
          <p className="font-body text-[10px] font-bold uppercase tracking-[0.35em] text-amber">Looking ahead</p>
          <h2 className="mt-3 max-w-3xl font-display text-3xl font-extrabold sm:text-5xl">The next places are waiting to be filled.</h2>
          <p className="mt-5 max-w-2xl font-body text-sm leading-relaxed text-foreground/55 sm:text-base">
            These planned places show where we are headed. Recruitment details and eligibility will be announced before each programme opens.
          </p>

          <div className="mt-10 grid gap-6">
            <FutureProgramme title="Internship Programme" places={20} start="To be announced in 2027" description="A practical entry point for learners and early-career talent to gain guided experience across our technical and research teams." href="/internships" linkLabel="Explore internships" />
            <FutureProgramme title="Summer Research Associate Programme" places={5} start="August 2027" description="A six-month research pathway for young graduates, with mentorship, project experience, and the opportunity for outstanding participants to progress into Junior Research Associate roles." href="/summer-research-associate-programme" linkLabel="Explore the RA programme" />
          </div>

          <div className="mt-12 rounded-2xl border border-foreground/10 p-7 text-center sm:p-10">
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">Want to grow with DaintyMindz?</h2>
            <p className="mx-auto mt-3 max-w-2xl font-body text-sm leading-relaxed text-foreground/55">
              Follow our journey and explore the career pathways that contribute to Vision 2030.
            </p>
            <Link href="/careers" className="press mt-6 inline-flex rounded-2xl bg-amber px-7 py-3 font-display text-xs font-bold uppercase tracking-widest text-graphite-deep transition-colors hover:bg-amber-light">
              Explore careers
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
