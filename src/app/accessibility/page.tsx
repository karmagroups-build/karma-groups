import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/PageHeader";
import { Prose } from "@/components/sections/Prose";
import { site } from "@/content/site";
import { shareMeta } from "@/lib/shareMeta";

const description =
  "The accessibility target for karmagroups.com, what we have built against it, and how to tell us when we have got something wrong.";

export const metadata: Metadata = shareMeta("Accessibility — KARMA", description, "/accessibility");

export default function AccessibilityPage() {
  return (
    <>
      <PageHeader title="Built to be used, not only looked at." />

      <section className="relative z-10 bg-black pb-28">
        <div className="shell">
          <Prose>
            <h2>What we have done</h2>
            <ul className="t-md">
              <li>— Every hover disclosure also opens on tap and on keyboard focus.</li>
              <li>— Focus indicators are visible on every interactive element.</li>
              <li>
                — Turning on &ldquo;reduce motion&rdquo; removes the entry sequence and the
                scroll-linked transitions. No information is lost: the page is complete
                without any of them.
              </li>
              <li>— Nothing scroll-jacks, autoplays audio, or traps focus.</li>
              <li>— State is never signalled by shade alone; text and geometry carry it too.</li>
              <li>— The horizontal method timeline becomes stacked steps on narrow screens.</li>
              <li>— Forms label every field, mark required and optional explicitly, and announce errors.</li>
            </ul>

            <h2>Known limits</h2>
            <p className="t-md">
              This is a target, not a certificate. The site has been checked with
              automated scans and manual keyboard and screen-reader review, and we
              re-check it when the content changes. We have not had it independently
              audited.
            </p>

            <h2>Tell us</h2>
            <p className="t-md">
              If something on this site is hard or impossible to use, email{" "}
              <a href={`mailto:${site.contacts.general}`}>{site.contacts.general}</a>{" "}
              and describe what happened. We will fix it and tell you when it is done.
            </p>
          </Prose>
        </div>
      </section>
    </>
  );
}
