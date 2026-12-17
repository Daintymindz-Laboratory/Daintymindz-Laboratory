import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { MembershipType, team } from "../data/team";
import { Stagger } from "../components/motion";

export const metadata: Metadata = {
  title: "Global Team | DAINTYMINDZ LAB",
  description:
    "Meet the DaintyMindz: a global team of specialists united by scientific rigor and the pursuit of intelligent, real-world solutions.",
};

export default function TeamPage() {
  const sections = [
    {
      title: "Leadership",
      members: team.filter((member) => member.membershipType === MembershipType.Leadership),
    },
    {
      title: "Junior Research Associate",
      members: team.filter(
        (member) => member.membershipType === MembershipType.JuniorResearchAssociate
      ),
    },
    {
      title: "DaintyMindz 2026 Summer Research Associate Programme",
      members: team.filter(
        (member) => member.membershipType === MembershipType.SummerResearchAssociate2026
      ),
    },
    {
      title: "Interns",
      members: team.filter((member) => member.membershipType === MembershipType.Intern),
    },
  ];

  return (
    <main className="gradient-mesh min-h-screen">
      <section className="relative py-32 lg:py-40 overflow-hidden">
        <div className="section-tint-vertical absolute inset-0" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">
          <div className="text-center mb-16">
            <p className="font-body text-xs font-semibold tracking-[0.4em] uppercase text-amber mb-4">
              Global Team
            </p>
            <h1 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-foreground leading-tight">
              Meet the minds behind the{" "}
              <span className="text-amber-gradient">lab</span>
            </h1>
            <p className="mt-6 max-w-3xl mx-auto font-body text-lg text-foreground/60 leading-relaxed">
              We are a global team of specialists, the{" "}
              <strong>DaintyMindz</strong>, united by a commitment to scientific
              rigor and the pursuit of intelligent, real-world solutions.
            </p>
          </div>

          <div className="space-y-14">
            {sections.map((section) => {
              if (section.members.length === 0) return null;

              return (
                <div key={section.title}>
                  <h2 className="font-display font-bold text-2xl text-foreground mb-6">
                    {section.title}
                  </h2>
                  <Stagger className={`grid gap-6 md:grid-cols-2 ${
                    section.title === "Leadership" ? "xl:grid-cols-3" : "xl:grid-cols-4"
                  }`}>
                    {section.members.map((member) => (
                      <Link
                        key={member.slug}
                        href={`/team/${member.slug}`}
                        className="group surface-panel border border-foreground/5 rounded-2xl overflow-hidden card-hover"
                      >
                        <div className="relative w-full aspect-3/4 bg-foreground/5">
                          <Image
                            src={member.photo}
                            alt={member.name}
                            fill
                            sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                            className="object-cover"
                          />
                        </div>
                        <div className="p-6 pb-8 sm:p-8 sm:pb-10">
                          <h3 className="font-display font-bold text-xl text-foreground group-hover:text-amber transition-colors">
                            {member.name}
                          </h3>
                          <p className="mt-2 font-body text-xs uppercase leading-relaxed tracking-[0.14em] text-amber sm:text-sm">
                            {member.role}
                          </p>
                          <p className="mt-1 font-body text-xs text-foreground/40 tracking-wide">
                            Based in {member.location}
                          </p>
                          <p className="mt-4 font-body text-sm text-foreground/55 leading-relaxed line-clamp-3">
                            {member.bio}
                          </p>
                        </div>
                      </Link>
                    ))}
                  </Stagger>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
