import { SplitReveal, Rise } from "@/components/fx/SplitReveal";
import { ButtonLink } from "@/components/ui/Button";
import { featuredTeam, team, consentedTeam, initials } from "@/content/people";

/**
 * Beat 07 — People.
 *
 * Four from the internal register. Nobody is published until they approve
 * their name and photo in writing, so these are initials compositions rather
 * than stock faces or invented profiles.
 */
export function People() {
  const awaiting = team.length - consentedTeam.length;

  return (
    <section id="people" className="relative z-10 bg-black py-28 md:py-36">
      <div className="shell">
        <SplitReveal as="h2" className="t-2xl max-w-[16ch] text-balance">
          Made by people who care about the outcome.
        </SplitReveal>

        <ul className="mt-20 grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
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
                <h3 className="t-lg p-6">{member.consent ? member.name : member.role}</h3>
              </article>
            </Rise>
          ))}
        </ul>

        <div className="mt-12 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <p className="t-md max-w-xl text-light">
            {awaiting} of {team.length} are shown by role while their written
            consent to publish is collected.
          </p>
          <ButtonLink href="/about" variant="ghost">
            About KARMA
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
