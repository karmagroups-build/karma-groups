"use client";

import { useActionState, useEffect, useMemo, useRef, useState } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { submitInquiry } from "@/app/actions/inquiry";
import { initialInquiryState } from "@/lib/inquiry/state";
import {
  SERVICE_INTEREST,
  BUDGET_RANGE,
  TIMEFRAME,
  PARTNERSHIP_CATEGORY,
  type InquiryType,
} from "@/lib/inquiry/schema";
import { TextField, TextAreaField, SelectField, ConsentField, Honeypot } from "./Field";
import { Button } from "@/components/ui/Button";
import { SolarIcon } from "@/components/ui/Icon";
import { site } from "@/content/site";
import { cx } from "@/lib/utils";

const TABS: { id: InquiryType; label: string; blurb: string }[] = [
  {
    id: "project",
    label: "Start a project",
    blurb: "Tell us what you want to build. Rough is fine — we will ask the rest.",
  },
  {
    id: "partnership",
    label: "Discuss a partnership",
    blurb: "Referral, co-build or something else you would like to explore together.",
  },
];

export function InquiryForms() {
  const params = useSearchParams();
  const intent = params.get("intent");
  const [tab, setTab] = useState<InquiryType>(
    intent === "partnership" ? "partnership" : "project",
  );

  /* Follow the ?intent= query when it changes, without an effect round-trip. */
  const [lastIntent, setLastIntent] = useState(intent);
  if (lastIntent !== intent) {
    setLastIntent(intent);
    if (intent === "partnership" || intent === "project") setTab(intent);
  }

  return (
    <div>
      <div role="tablist" aria-label="Inquiry type" className="flex flex-wrap gap-2">
        {TABS.map((item) => (
          <button
            key={item.id}
            role="tab"
            type="button"
            id={`tab-${item.id}`}
            aria-selected={tab === item.id}
            aria-controls={`panel-${item.id}`}
            onClick={() => setTab(item.id)}
            className={cx(
              "t-label rounded-full border px-5 py-3 transition-colors duration-300",
              tab === item.id
                ? "border-white bg-white text-black"
                : "border-mid/40 text-light hover:border-light",
            )}
          >
            {item.label}
          </button>
        ))}
      </div>

      {TABS.map((item) => (
        <div
          key={item.id}
          role="tabpanel"
          id={`panel-${item.id}`}
          aria-labelledby={`tab-${item.id}`}
          hidden={tab !== item.id}
          className="mt-8"
        >
          <p className="t-md mb-8 max-w-xl text-light">{item.blurb}</p>
          <InquiryForm type={item.id} active={tab === item.id} />
        </div>
      ))}
    </div>
  );
}

function InquiryForm({ type, active }: { type: InquiryType; active: boolean }) {
  const [state, action, pending] = useActionState(submitInquiry, initialInquiryState);
  const pathname = usePathname();
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLElement>(null);

  /**
   * One key per form instance. A retry after a slow response reuses it, so the
   * server recognises the repeat and never writes a second record.
   */
  const idempotencyKey = useMemo(
    () => (typeof crypto !== "undefined" ? crypto.randomUUID() : ""),
    [],
  );

  const errors = state.errors ?? {};

  useEffect(() => {
    // Idle is the pre-submit state, so focus only moves once a submission has
    // actually come back. Nothing steals focus from a page you just opened.
    if (state.status === "idle") return;
    statusRef.current?.focus();
    if (state.status === "success") formRef.current?.reset();
  }, [state]);

  if (!active) return null;

  if (state.status === "success") {
    return (
      <section
        ref={statusRef as React.RefObject<HTMLElement>}
        tabIndex={-1}
        aria-label="Submission received"
        className="rounded-sm border border-mid/40 p-8 focus:outline-none"
      >
        <p className="t-label flex items-center gap-2 text-mid">
          <SolarIcon name="check-circle-linear" size={16} />
          Received
        </p>
        <p className="t-xl mt-5 max-w-xl">{state.message}</p>
        {state.reference && (
          <p className="t-label mt-6 text-mid">Reference {state.reference}</p>
        )}
        <p className="t-md mt-6 max-w-xl text-light">
          We read every message. If it is urgent, you can also reach us at{" "}
          <a
            href={`mailto:${type === "partnership" ? site.contacts.partnership : site.contacts.general}`}
            className="underline underline-offset-4"
          >
            {type === "partnership" ? site.contacts.partnership : site.contacts.general}
          </a>
          .
        </p>
      </section>
    );
  }

  return (
    <form ref={formRef} action={action} noValidate={false} className="relative">
      <input type="hidden" name="type" value={type} />
      <input type="hidden" name="idempotencyKey" value={idempotencyKey} />
      <input type="hidden" name="sourcePath" value={pathname} />
      <Honeypot />

      <div className="grid gap-6 md:grid-cols-2">
        <TextField
          label={type === "partnership" ? "Representative name" : "Your name"}
          name="name"
          required
          minLength={2}
          maxLength={100}
          placeholder="Full name"
          error={errors.name}
        />
        <TextField
          label={type === "partnership" ? "Professional email" : "Work email"}
          name="email"
          type="email"
          required
          maxLength={254}
          placeholder="you@company.com"
          hint={type === "project" ? "A personal address is fine." : undefined}
          error={errors.email}
        />

        {type === "project" ? (
          <>
            <TextField
              label="Company or organization"
              name="company"
              maxLength={120}
              placeholder="Leave blank if it is just you"
              error={errors.company}
            />
            <SelectField
              label="Service interest"
              name="serviceInterest"
              required
              options={SERVICE_INTEREST}
              error={errors.serviceInterest}
            />
            <TextAreaField
              label="What do you want to build?"
              name="message"
              required
              className="md:col-span-2"
              placeholder="Describe the idea in plain language — the problem, who it is for, and anything you have already tried."
              hint="20–3,000 characters. No technical jargon needed."
              error={errors.message}
            />
            <SelectField
              label="Indicative budget"
              name="budget"
              options={BUDGET_RANGE}
              hint="Pick Undecided if you do not know yet. It will not count against you."
              error={errors.budget}
            />
            <SelectField
              label="Desired timeframe"
              name="timeframe"
              options={TIMEFRAME}
              error={errors.timeframe}
            />
          </>
        ) : (
          <>
            <TextField
              label="Organization"
              name="organization"
              maxLength={120}
              placeholder="Leave blank if you are an individual partner"
              error={errors.organization}
            />
            <SelectField
              label="Partnership category"
              name="category"
              required
              options={PARTNERSHIP_CATEGORY}
              error={errors.category}
            />
            <TextAreaField
              label="What is the opportunity?"
              name="message"
              required
              className="md:col-span-2"
              placeholder="A concise summary of what you are proposing and what you would need from us."
              hint="20–3,000 characters."
              error={errors.message}
            />
            <TextField
              label="Website or LinkedIn"
              name="link"
              type="url"
              maxLength={512}
              placeholder="https://"
              error={errors.link}
            />
          </>
        )}
      </div>

      <div className="mt-8">
        <ConsentField name="consent" error={errors.consent}>
          I understand KARMA will use these details to respond to this inquiry, as
          described in the{" "}
          <a href="/privacy" className="underline underline-offset-4">
            privacy notice
          </a>
          . We will not add you to a mailing list.
        </ConsentField>
      </div>

      {/* Always present so screen readers announce changes, never focusable
          while empty — an empty focus target is a stray outline on the page. */}
      <div aria-live="polite" className="empty:hidden mt-6">
        {state.status === "error" && state.message && (
          <p
            ref={statusRef as React.RefObject<HTMLParagraphElement>}
            tabIndex={-1}
            className="t-md flex max-w-xl items-start gap-3 rounded-sm border border-dashed border-mid/50 p-5 text-light focus:outline-none"
          >
            <SolarIcon name="danger-triangle-linear" size={20} className="mt-0.5 text-white" />
            <span>{state.message}</span>
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-5">
        <Button type="submit" disabled={pending}>
          {pending ? "Sending" : "Send message"}
        </Button>
        <p className="t-label-sm text-mid">
          We reply from {type === "partnership" ? site.contacts.partnership : site.contacts.general}
        </p>
      </div>
    </form>
  );
}
