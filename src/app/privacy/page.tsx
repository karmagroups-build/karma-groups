import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Prose } from "@/components/sections/Prose";
import { site } from "@/content/site";
import { shareMeta } from "@/lib/shareMeta";

const description =
  "What KARMA Groups receives when you email us, why, how long we keep it, and how to ask us to change or delete it.";

export const metadata: Metadata = {
  ...shareMeta("Privacy notice", description, "/privacy"),
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHeader title="What we collect, and why." />

      <section className="relative z-10 bg-black pb-28">
        <div className="shell">
          <Prose>
            {/*
              TODO(owner): leadership must approve this notice before launch, and
              confirm the retention period, the named staff with inbox access and
              the email provider. The text below describes what the site does today.
            */}
            <p className="t-md">
              This site has no forms and no accounts. You contact us by email, so this
              notice covers what you send us that way.
            </p>

            <h2>What we collect</h2>
            <p className="t-md">
              Only what you choose to put in an email to us: usually your name, your
              email address, your organisation and what you would like to build or
              discuss. Our email provider also records the usual message details, such
              as the time it was sent.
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
              Your email arrives in a KARMA inbox that only authorised KARMA staff can
              open. It is never published and never shared with anyone outside KARMA
              without your agreement. Access is limited to the people handling your
              enquiry.
            </p>

            <h2>How long we keep it</h2>
            <p className="t-md">
              For as long as we need it to handle your enquiry and any engagement that
              follows, plus any period our agreement with you requires.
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
              The site is served over HTTPS and does not ask you to type personal
              details into it. Email you send us is handled by our email provider and
              read only by the people handling your enquiry.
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
