"use client";

import { useId, type ReactNode } from "react";
import { cx } from "@/lib/utils";

type Base = {
  label: string;
  name: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
};

function Wrapper({
  label,
  required,
  hint,
  error,
  id,
  hintId,
  errorId,
  children,
  className,
}: Base & {
  id: string;
  hintId: string;
  errorId: string;
  children: ReactNode;
}) {
  return (
    <div className={cx("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="t-label flex items-baseline gap-2 text-light">
        {label}
        <span className="t-label-sm text-mid">{required ? "Required" : "Optional"}</span>
      </label>
      {hint && (
        <p id={hintId} className="t-sm text-mid">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p id={errorId} className="t-sm flex items-center gap-2 text-white" role="alert">
          <span aria-hidden="true" className="block size-1.5 bg-white" />
          {error}
        </p>
      )}
    </div>
  );
}

const CONTROL =
  "w-full rounded-sm border bg-black/40 px-4 py-3.5 t-md text-white placeholder:text-mid/70 transition-colors duration-300 focus:border-white focus:outline-none";

export function TextField({
  type = "text",
  placeholder,
  maxLength,
  minLength,
  ...base
}: Base & {
  type?: "text" | "email" | "url";
  placeholder?: string;
  maxLength?: number;
  minLength?: number;
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <Wrapper {...base} id={id} hintId={hintId} errorId={errorId}>
      <input
        id={id}
        name={base.name}
        type={type}
        required={base.required}
        placeholder={placeholder}
        maxLength={maxLength}
        minLength={minLength}
        aria-invalid={base.error ? true : undefined}
        aria-describedby={cx(base.hint && hintId, base.error && errorId) || undefined}
        className={cx(CONTROL, base.error ? "border-white" : "border-mid/35")}
      />
    </Wrapper>
  );
}

export function TextAreaField({
  placeholder,
  rows = 6,
  ...base
}: Base & { placeholder?: string; rows?: number }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <Wrapper {...base} id={id} hintId={hintId} errorId={errorId}>
      <textarea
        id={id}
        name={base.name}
        rows={rows}
        required={base.required}
        minLength={20}
        maxLength={3000}
        placeholder={placeholder}
        aria-invalid={base.error ? true : undefined}
        aria-describedby={cx(base.hint && hintId, base.error && errorId) || undefined}
        className={cx(CONTROL, "resize-y", base.error ? "border-white" : "border-mid/35")}
      />
    </Wrapper>
  );
}

export function SelectField({
  options,
  defaultValue,
  ...base
}: Base & { options: readonly string[]; defaultValue?: string }) {
  const id = useId();
  const hintId = `${id}-hint`;
  const errorId = `${id}-error`;
  return (
    <Wrapper {...base} id={id} hintId={hintId} errorId={errorId}>
      <select
        id={id}
        name={base.name}
        required={base.required}
        defaultValue={defaultValue ?? ""}
        aria-invalid={base.error ? true : undefined}
        aria-describedby={cx(base.hint && hintId, base.error && errorId) || undefined}
        className={cx(CONTROL, "appearance-none", base.error ? "border-white" : "border-mid/35")}
      >
        <option value="" disabled={base.required}>
          {base.required ? "Choose one" : "No preference"}
        </option>
        {options.map((option) => (
          <option key={option} value={option} className="bg-black">
            {option}
          </option>
        ))}
      </select>
    </Wrapper>
  );
}

export function ConsentField({
  name,
  error,
  children,
}: {
  name: string;
  error?: string;
  children: ReactNode;
}) {
  const id = useId();
  const errorId = `${id}-error`;
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-start gap-3">
        <input
          id={id}
          name={name}
          type="checkbox"
          required
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : undefined}
          className="mt-1 size-4 shrink-0 accent-white"
        />
        <label htmlFor={id} className="t-sm text-light">
          {children}
        </label>
      </div>
      {error && (
        <p id={errorId} className="t-sm text-white" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/** Off-screen, never announced, never auto-filled. Bots fill it; people do not. */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute left-[-9999px] top-0 h-0 w-0 overflow-hidden">
      <label htmlFor="website">Leave this field empty</label>
      <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
