import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/sections/PageHeader";
import { InquiryForms } from "@/components/forms/InquiryForms";
import { SolarIcon } from "@/components/ui/Icon";
import { Eyebrow } from "@/components/ui/Primitives";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Start a project or discuss a partnership with KARMA Groups. Two short forms, and verified email channels if you would rather write directly.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { label: "Project enquiries", value: site.contacts.general, href: `mailto:${site.contacts.general}`, icon: "letter-linear" as const },
  { label: "Partnerships", value: site.contacts.partnership, href: `mailto:${site.contacts.partnership}`, icon: "letter-linear" as const },
  { label: "LinkedIn", value: "karma-groups", href: site.contacts.linkedin, icon: "link-linear" as const, external: true },
];

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Qualified lead capture"
        title="Tell us what you want to build."
        lede="Two short forms. Pick the one that fits, give us the shape of the idea, and we will come back with questions and a suggested way forward."
      />

      <section className="relative z-10 bg-black pb-28">
        <div className="shell grid gap-16 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <Suspense
              fallback={
                <p className="t-md text-light">Loading the form…</p>
              }
            >
              <InquiryForms />
            </Suspense>
          </div>

          <aside className="flex flex-col gap-10">
            <div>
              <Eyebrow>Direct channels</Eyebrow>
              <ul className="mt-6 flex flex-col gap-5">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <p className="t-label-sm text-mid">{channel.label}</p>
                    <a
                      href={channel.href}
                      {...(channel.external
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="t-lg mt-2 inline-flex items-center gap-2 underline-offset-4 hover:underline"
                    >
                      <SolarIcon name={channel.icon} size={18} />
                      {channel.value}
                      {channel.external && <SolarIcon name="arrow-right-up-linear" size={13} />}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[var(--rule)] pt-8">
              <p className="t-label text-mid">What happens next</p>
              <ol className="mt-5 flex flex-col gap-4">
                {[
                  "We read your message and reply, usually within two working days.",
                  "If there is a fit, we set up a 30-minute discovery call.",
                  "You get a written summary and a suggested shape of work.",
                ].map((step, i) => (
                  <li key={step} className="t-sm flex gap-3 text-light">
                    <span className="t-label-sm shrink-0 text-mid">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <div className="border-t border-[var(--rule)] pt-8">
              <p className="t-label text-mid">How we handle your details</p>
              <p className="t-sm mt-5 text-light">
                Your message is recorded in a private inquiry record that only
                authorised KARMA staff can open. We use it to respond to you, and
                for nothing else. There is no marketing opt-in on this page.
              </p>
              <a href="/privacy" className="t-label mt-5 inline-flex items-center gap-2 text-mid hover:text-white">
                Read the privacy notice
                <SolarIcon name="alt-arrow-right-linear" size={14} />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
