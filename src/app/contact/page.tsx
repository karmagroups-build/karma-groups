import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/sections/PageHeader";
import { InquiryForms } from "@/components/forms/InquiryForms";
import { SolarIcon } from "@/components/ui/Icon";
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
      <PageHeader title="Tell us what you want to build." />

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
              <ul className="flex flex-col gap-6">
                {channels.map((channel) => (
                  <li key={channel.label}>
                    <p className="t-label text-mid">{channel.label}</p>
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
              <p className="t-md text-light">
                Your message goes to a private record only authorised KARMA staff
                can open. We use it to reply to you, and for nothing else.
              </p>
              <a
                href="/privacy"
                className="t-label mt-6 inline-flex items-center gap-2 text-mid transition-colors duration-300 hover:text-white"
              >
                Privacy notice
                <SolarIcon name="alt-arrow-right-linear" size={14} />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
