import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { SolarIcon } from "@/components/ui/Icon";
import { Rise } from "@/components/fx/SplitReveal";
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
      <PageHeader title="A studio built around the outcome." />

      <section className="relative z-10 bg-black pb-24">
        <div className="shell">
          <div className="grid gap-px bg-white/10 lg:grid-cols-3">
            {[
              { label: "Mission", text: site.mission },
              { label: "Vision", text: site.vision },
              { label: "Brand soul", text: site.soul },
            ].map((item) => (
              <Rise key={item.label} className="bg-black p-8 md:p-10">
                <h2 className="t-label text-mid">{item.label}</h2>
                <p className="t-lg mt-6 text-light">{item.text}</p>
              </Rise>
            ))}
          </div>

          <ul className="mt-20 flex flex-wrap gap-x-12 gap-y-4">
            {site.philosophy.map((value) => (
              <li key={value} className="t-2xl text-balance">
                {value}.
              </li>
            ))}
          </ul>

          <div className="mt-20 grid gap-10 border-t border-[var(--rule)] pt-10 md:grid-cols-2">
            <div>
              <h2 className="t-xl">Agency</h2>
              <p className="t-md mt-5 text-light">
                Defined work for clients: discovery, design, engineering, quality
                assurance and support, under an agreement with acceptance criteria.
              </p>
            </div>
            <div>
              <h2 className="t-xl">Product studio</h2>
              <p className="t-md mt-5 text-light">
                Our own products, where our product judgment is tested against real
                decisions rather than described in a deck.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 bg-graphite py-28">
        <div className="shell">
          <h2 className="t-2xl max-w-[14ch] text-balance">
            {team.length} people across three teams.
          </h2>

          {TEAMS.map((group) => {
            const members = team.filter((m) => m.team === group);
            return (
              <div key={group} className="mt-16">
                <h3 className="t-label mb-8 border-t border-white/15 pt-6 text-white">
                  {group}
                </h3>
                <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                  {members.map((member) => (
                    <li key={member.name} className="bg-graphite p-7">
                      <span aria-hidden="true" className="t-2xl block text-white/15">
                        {initials(member.name)}
                      </span>
                      <p className="t-lg mt-6">
                        {member.consent ? member.name : member.role}
                      </p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          {awaiting > 0 && (
            <p className="t-md mt-12 max-w-2xl border-t border-white/15 pt-8 text-light">
              {awaiting} of {team.length} are shown by role. We publish a person&rsquo;s
              name and photo only once they have approved it in writing.
            </p>
          )}
        </div>
      </section>

      <section className="relative z-10 bg-black py-28">
        <div className="shell">
          <h2 className="t-2xl max-w-[18ch] text-balance">
            An advisory group, separate from the delivery team.
          </h2>

          {consentedAdvisors.length > 0 ? (
            <ul className="mt-16 grid gap-px bg-white/10 md:grid-cols-3">
              {consentedAdvisors.map((advisor) => (
                <li key={advisor.name} className="bg-black p-8">
                  <span aria-hidden="true" className="t-2xl block text-white/15">
                    {initials(advisor.name)}
                  </span>
                  <h3 className="t-lg mt-6">{advisor.name}</h3>
                  <p className="t-sm mt-3 text-light">{advisor.affiliation}</p>
                  {advisor.bio && <p className="t-sm mt-4 text-light">{advisor.bio}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-md mt-12 max-w-2xl text-light">
              {advisors.length} advisors support KARMA. None is named here yet: an
              advisor appears only with their written consent and approved affiliation
              wording.
            </p>
          )}

          <ul className="mt-14 flex flex-col gap-4 border-t border-[var(--rule)] pt-10">
            {advisoryRules.map((rule) => (
              <li key={rule} className="t-md flex items-start gap-3 text-light">
                <SolarIcon name="shield-check-linear" size={18} className="mt-1 text-white" />
                {rule}
              </li>
            ))}
          </ul>

          <div className="mt-16">
            <ButtonLink href={site.cta.primary.href}>{site.cta.primary.label}</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
