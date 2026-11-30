import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { SolarIcon } from "@/components/ui/Icon";
import { Rise } from "@/components/fx/SplitReveal";
import { Eyebrow, Rule } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { site } from "@/content/site";
import {
  team,
  consentedTeam,
  advisors,
  consentedAdvisors,
  advisoryRules,
  initials,
} from "@/content/people";

export const metadata: Metadata = {
  title: "About",
  description:
    "KARMA Groups is a technology agency and product studio. Our mission, vision, operating philosophy, team and advisory group.",
  alternates: { canonical: "/about" },
};

const TEAMS = ["Leadership", "Marketing", "Product and Engineering"] as const;

export default function AboutPage() {
  const awaiting = team.length - consentedTeam.length;

  return (
    <>
      <PageHeader
        eyebrow="People and principles"
        title="A studio built around the outcome."
        lede={site.promise}
      />

      <section className="relative z-10 bg-black pb-24">
        <div className="shell">
          <div className="grid gap-px bg-white/10 lg:grid-cols-3">
            {[
              { label: "Mission", text: site.mission },
              { label: "Vision", text: site.vision },
              { label: "Brand soul", text: site.soul },
            ].map((item) => (
              <Rise key={item.label} className="bg-black p-8 md:p-10">
                <p className="t-label text-mid">{item.label}</p>
                <p className="t-lg mt-5 text-light">{item.text}</p>
              </Rise>
            ))}
          </div>

          <div className="mt-16">
            <Eyebrow>Operating philosophy</Eyebrow>
            <ul className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {site.philosophy.map((value) => (
                <li key={value} className="t-2xl text-balance">
                  {value}.
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-16 grid gap-8 border border-dashed border-mid/40 p-8 md:grid-cols-2">
            <div>
              <p className="t-label text-mid">Agency</p>
              <p className="t-md mt-4 text-light">
                We deliver defined work for clients: discovery, design, engineering,
                quality assurance and support, under an agreement with acceptance
                criteria.
              </p>
            </div>
            <div>
              <p className="t-label text-mid">Product studio</p>
              <p className="t-md mt-4 text-light">
                We build our own products, which is where our product judgment is
                tested against real decisions rather than described in a deck.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-graphite py-28">
        <div className="shell">
          <Eyebrow className="text-light/70">The team</Eyebrow>
          <h2 className="t-2xl mt-8 max-w-[16ch] text-balance">
            {team.length} people across three teams.
          </h2>

          <p className="t-md mt-8 flex max-w-2xl items-start gap-3 text-light">
            <SolarIcon name="info-circle-linear" size={18} className="mt-1 text-mid" />
            <span>
              {awaiting > 0
                ? `We publish a person's name and photo only once they have approved it in writing. ${awaiting} of the ${team.length} are shown by role while that consent is collected.`
                : "Every person below has approved their name, role and photo for publication."}
            </span>
          </p>

          {TEAMS.map((group) => {
            const members = team.filter((m) => m.team === group);
            return (
              <div key={group} className="mt-14">
                <div className="mb-6 flex items-baseline gap-4 border-t border-white/15 pt-5">
                  <h3 className="t-label text-white">{group}</h3>
                  <span className="t-label-sm text-mid">{members.length}</span>
                </div>
                <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                  {members.map((member) => (
                    <li key={member.name} className="bg-graphite p-6">
                      <span
                        aria-hidden="true"
                        className="t-xl block text-white/20"
                      >
                        {initials(member.name)}
                      </span>
                      <p className="t-lg mt-4">
                        {member.consent ? member.name : member.role}
                      </p>
                      <p className="t-label-sm mt-2 text-mid">
                        {member.consent ? member.role : "Name pending consent"}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      <section className="relative z-10 bg-black py-28">
        <div className="shell">
          <Eyebrow>Advisors</Eyebrow>
          <h2 className="t-2xl mt-8 max-w-[18ch] text-balance">
            An advisory group, separate from the delivery team.
          </h2>

          {consentedAdvisors.length > 0 ? (
            <ul className="mt-14 grid gap-px bg-white/10 md:grid-cols-3">
              {consentedAdvisors.map((advisor) => (
                <li key={advisor.name} className="bg-black p-8">
                  <span aria-hidden="true" className="t-xl block text-white/20">
                    {initials(advisor.name)}
                  </span>
                  <h3 className="t-lg mt-4">{advisor.name}</h3>
                  <p className="t-label-sm mt-2 text-mid">{advisor.title}</p>
                  <p className="t-sm mt-4 text-light">{advisor.affiliation}</p>
                  {advisor.bio && <p className="t-sm mt-4 text-light">{advisor.bio}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-12 border border-dashed border-mid/40 p-8">
              <p className="t-md max-w-2xl text-light">
                {advisors.length} advisors support KARMA. None is named here yet: an
                advisor appears only with their written consent and approved
                affiliation wording.
              </p>
            </div>
          )}

          <Rule className="my-12" />

          <ul className="flex flex-col gap-4">
            {advisoryRules.map((rule) => (
              <li key={rule} className="t-md flex items-start gap-3 text-light">
                <SolarIcon name="shield-check-linear" size={18} className="mt-1 text-white" />
                {rule}
              </li>
            ))}
          </ul>

          <div className="mt-14 flex flex-wrap gap-4">
            <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
            <ButtonLink href="/work" variant="ghost">
              See how we publish work
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
