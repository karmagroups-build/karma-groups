import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Prose } from "@/components/sections/Prose";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy notice",
  description:
    "What KARMA Groups collects through the inquiry forms, why, how long we keep it, and how to ask us to change or delete it.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Privacy"
        title="What we collect, and why."
        lede="This notice covers the two inquiry forms on this site. It is written to be read, not to be survived."
      />

      <section className="relative z-10 bg-black pb-28">
        <div className="shell">
          <Prose>
            <p className="t-md">
              <strong className="font-medium text-white">
                This notice is pending approval by {site.entity} leadership.
              </strong>{" "}
              The practices described below are what the site implements today. The
              retention period, the named staff with access and the service provider
              are owner decisions and must be confirmed before public launch.
            </p>

            <h2>What we collect</h2>
            <p className="t-md">
              Only what you type into an inquiry form: your name, your email address,
              your organisation if you give one, the type of work you are asking
              about, your message, and optionally an indicative budget, a timeframe or
              a link. We also record the time of submission, which page you sent it
              from, and a reference id.
            </p>

            <h2>What we do not collect</h2>
            <ul className="t-md">
              <li>— We do not place advertising or tracking cookies.</li>
              <li>— We do not send the contents of your message to analytics.</li>
              <li>— We do not put your details into a URL.</li>
              <li>— We do not add you to a mailing list. There is no marketing opt-in.</li>
            </ul>

            <h2>Why we use it</h2>
            <p className="t-md">
              To read your inquiry and reply to it, and to keep a record of the
              conversation so the right person can follow up. That is the whole
              purpose. We would need a separate lawful basis and a separate notice to
              use it for marketing, and we have not asked for one.
            </p>

            <h2>Where it goes</h2>
            <p className="t-md">
              The record is written to a private destination that only authorised
              KARMA staff can open. It is never published, never listed publicly, and
              never shared with anyone outside KARMA without your agreement. Access is
              limited to the operations owner and the people handling your inquiry.
            </p>

            <h2>How long we keep it</h2>
            <p className="t-md">
              Until the conversation is closed and any resulting engagement has ended,
              plus the period our agreement with you requires. The exact retention
              period is being confirmed by leadership and will be stated here before
              launch.
            </p>

            <h2>Your rights</h2>
            <p className="t-md">
              You can ask us what we hold about you, ask us to correct it, or ask us
              to delete it. Email{" "}
              <a href={`mailto:${site.contacts.general}`}>{site.contacts.general}</a>{" "}
              and we will respond. If you are in Nigeria, the Nigeria Data Protection
              Act applies to this processing; if you are elsewhere, tell us and we
              will apply the stronger of the two standards.
            </p>

            <h2>Security</h2>
            <p className="t-md">
              The site is served over HTTPS. Submissions are validated on the server,
              rate-limited, and written by a server process — no credential for the
              inquiry store is ever present in your browser. Submissions are confirmed
              to you only after the record has actually been stored.
            </p>

            <h2>Contact</h2>
            <p className="t-md">
              <a href={`mailto:${site.contacts.general}`}>{site.contacts.general}</a>
            </p>
          </Prose>
        </div>
      </section>
    </>
  );
}
