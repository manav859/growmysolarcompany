"use client";

import { useState } from "react";
import { contactForm } from "@/content/contact";
import { Button } from "./ui/Button";
import { Icon } from "./ui/Icon";
import { cn } from "@/lib/cn";

type Values = Record<string, string>;
type Errors = Record<string, string>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+\d][\d\s()-]{6,}$/;

export function ContactForm() {
  const { fields, auditCheckboxLabel, submitLabel, successMessage } = contactForm;
  const [values, setValues] = useState<Values>({});
  const [audit, setAudit] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  function setField(name: string, value: string) {
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  }

  function validate(): Errors {
    const next: Errors = {};
    for (const f of fields) {
      const val = (values[f.name] ?? "").trim();
      if (f.required && !val) {
        next[f.name] = `${f.label} is required.`;
        continue;
      }
      if (val && f.type === "email" && !EMAIL_RE.test(val)) {
        next[f.name] = "Please enter a valid email address.";
      }
      if (val && f.type === "tel" && !PHONE_RE.test(val)) {
        next[f.name] = "Please enter a valid phone number.";
      }
    }
    return next;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFormError("");
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      const first = document.getElementById(`field-${Object.keys(next)[0]}`);
      first?.focus();
      return;
    }

    const payload = { ...values, freeAuditRequested: audit };
    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (res.ok) {
        setSubmitted(true);
        return;
      }
      const data = (await res.json().catch(() => ({}))) as { errors?: Errors };
      if (data.errors) {
        setErrors(data.errors);
        const first = document.getElementById(`field-${Object.keys(data.errors)[0]}`);
        first?.focus();
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } catch {
      setFormError("Network error. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-4 rounded-card bg-white p-10 text-center shadow-card">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-growth-green/15 text-growth-green">
          <Icon name="check" size={30} />
        </span>
        <h3 className="text-2xl font-bold text-ink">Message sent</h3>
        <p className="max-w-md text-body text-ink-muted">{successMessage}</p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit} className="rounded-card bg-white p-6 shadow-card sm:p-8">
      <div className="grid grid-cols-1 gap-x-5 gap-y-5 sm:grid-cols-2">
        {fields.map((f) => {
          const id = `field-${f.name}`;
          const errId = `${id}-error`;
          const hasErr = Boolean(errors[f.name]);
          const span = f.half ? "sm:col-span-1" : "sm:col-span-2";
          const fieldClasses = cn(
            "w-full rounded-card border bg-white px-4 py-3 text-[15px] text-ink outline-none transition-colors placeholder:text-ink-muted/70",
            hasErr ? "border-red-500" : "border-border-subtle focus:border-primary-navy",
          );
          return (
            <div key={f.name} className={span}>
              <label htmlFor={id} className="mb-1.5 block text-small font-semibold tracking-normal text-ink">
                {f.label}
                {f.required && <span className="ml-1 text-red-500">*</span>}
              </label>

              {f.type === "select" ? (
                <select
                  id={id}
                  name={f.name}
                  required={f.required}
                  aria-invalid={hasErr}
                  aria-describedby={hasErr ? errId : undefined}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  className={fieldClasses}
                >
                  <option value="">Select…</option>
                  {f.options?.map((o) => (
                    <option key={o} value={o}>
                      {o}
                    </option>
                  ))}
                </select>
              ) : f.type === "textarea" ? (
                <textarea
                  id={id}
                  name={f.name}
                  required={f.required}
                  rows={5}
                  placeholder={f.placeholder}
                  aria-invalid={hasErr}
                  aria-describedby={hasErr ? errId : undefined}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  className={cn(fieldClasses, "resize-y")}
                />
              ) : (
                <input
                  id={id}
                  name={f.name}
                  type={f.type}
                  required={f.required}
                  placeholder={f.placeholder}
                  autoComplete={f.autoComplete}
                  aria-invalid={hasErr}
                  aria-describedby={hasErr ? errId : undefined}
                  value={values[f.name] ?? ""}
                  onChange={(e) => setField(f.name, e.target.value)}
                  className={fieldClasses}
                />
              )}

              {hasErr && (
                <p id={errId} className="mt-1.5 text-[13px] text-red-600">
                  {errors[f.name]}
                </p>
              )}
            </div>
          );
        })}
      </div>

      <label className="mt-6 flex cursor-pointer items-start gap-3 text-[15px] text-ink">
        <input
          type="checkbox"
          checked={audit}
          onChange={(e) => setAudit(e.target.checked)}
          className="mt-0.5 h-5 w-5 flex-none rounded border-border-subtle text-primary-navy accent-primary-navy"
        />
        {auditCheckboxLabel}
      </label>

      {formError && (
        <p role="alert" className="mt-6 text-[15px] font-medium text-red-600">
          {formError}
        </p>
      )}

      <div className="mt-8">
        <Button
          type="submit"
          variant="primary"
          size="lg"
          icon="arrow-right"
          disabled={submitting}
          className="w-full sm:w-auto"
        >
          {submitting ? "Sending…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
