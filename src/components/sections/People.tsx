import { SplitReveal, Rise } from "@/components/fx/SplitReveal";
import { Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { SolarIcon } from "@/components/ui/Icon";
import { featuredTeam, team, consentedTeam, initials } from "@/content/people";
import { beats } from "@/content/home";

/**
 * Beat 07 — People.
 *
 * A four-person grid drawn from the internal register. Nobody is published
 * until they approve their name, role and photo in writing, so the cards fall
 * back to initials compositions. No stock faces, no invented profiles.
 */
export function People() {
  const awaiting = team.length - consentedTeam.length;

  return (
    <section id="people" className="relative z-10 bg-black py-28 md:py-36">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <Eyebrow>{beats.people.eyebrow}</Eyebrow>
            <SplitReveal as="h2" className="t-2xl mt-8 max-w-[18ch] text-balance">
              {beats.people.headline}
            </SplitReveal>
          </div>
          <p className="t-md max-w-md text-light">{beats.people.supporting}</p>
        </div>

        <ul className="mt-16 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {featuredTeam.map((member) => (
            <Rise key={member.name} className="bg-black">
              <article className="flex h-full flex-col">
                <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
                  {member.consent && member.photo ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={member.photo}
                      alt={`${member.name}, ${member.role}`}
                      className="h-full w-full object-cover grayscale"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div
                      aria-hidden="true"
                      className="grid h-full w-full place-items-center bg-[linear-gradient(135deg,transparent_48%,rgba(255,255,255,0.06)_48%,rgba(255,255,255,0.06)_52%,transparent_52%)] bg-[length:14px_14px]"
                    >
                      <span className="t-display text-white/15">{initials(member.name)}</span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="t-lg">{member.consent ? member.name : member.role}</h3>
                  <p className="t-label mt-2 text-mid">
                    {member.consent ? member.role : member.team}
                  </p>
                </div>
              </article>
            </Rise>
          ))}
        </ul>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-md flex max-w-2xl items-start gap-3 text-light">
            <SolarIcon name="info-circle-linear" size={18} className="mt-1 text-mid" />
            <span>
              {team.length} people across leadership, marketing, product and
              engineering. {awaiting} are shown by role rather than by name while
              their written consent to publish is collected.
            </span>
          </p>
          <ButtonLink href="/about" variant="ghost">
            About KARMA
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
