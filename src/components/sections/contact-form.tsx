"use client";

import { ChevronDown, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { StatusDot } from "@/components/brand/status-dot";
import { buttonClass } from "@/components/ui/button";
import type { Dictionary, Locale } from "@/content";
import { onServiceChosen } from "@/lib/choose-service";
import { honeypot, invalidFields, isFieldValid, limits, readInquiry, type Inquiry, type InquiryError, type InquiryField } from "@/lib/inquiry";

type Props = {
  t: Dictionary["contact"]["form"];
  services: { id: string; name: string }[];
  locale: Locale;
};

type Status = "idle" | "sending" | "sent" | "unconfigured" | "rate" | "generic";

const empty: Inquiry = { name: "", company: "", email: "", service: "", message: "" };

const control =
  "w-full rounded-[8px] border bg-chalk px-4 text-[1.0625rem] text-oud transition-colors duration-150 hover:border-oud aria-invalid:border-lac rtl:text-[1.1875rem]";

const id = (field: InquiryField) => `inquiry-${field}`;

export function ContactForm({ t, services, locale }: Props) {
  const [values, setValues] = useState<Inquiry>(empty);
  const [errors, setErrors] = useState<InquiryField[]>([]);
  const [showSummary, setShowSummary] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const summary = useRef<HTMLDivElement>(null);
  const notice = useRef<HTMLDivElement>(null);
  const form = useRef<HTMLFormElement>(null);

  // On a slow connection people start typing before this script has loaded.
  // Take over whatever is already in the fields.
  useEffect(() => {
    if (form.current) setValues(readInquiry(Object.fromEntries(new FormData(form.current))));
  }, []);

  useEffect(() => onServiceChosen((service) => setValues((v) => ({ ...v, service }))), []);

  useEffect(() => {
    if (showSummary) summary.current?.focus();
  }, [showSummary]);

  useEffect(() => {
    if (status !== "idle" && status !== "sending") notice.current?.focus();
  }, [status]);

  const update = (field: InquiryField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    // Clear an error as soon as it is fixed. Never add one while typing.
    if (errors.includes(field) && isFieldValid(field, value)) setErrors((e) => e.filter((f) => f !== field));
  };

  const validateOnBlur = (field: InquiryField) => {
    if (values[field].trim() === "") return; // Tabbing past an empty field is not a mistake yet.
    setErrors((e) => {
      const rest = e.filter((f) => f !== field);
      return isFieldValid(field, values[field]) ? rest : [...rest, field];
    });
  };

  const fieldProps = (field: InquiryField) => ({
    id: id(field),
    name: field,
    value: values[field],
    required: true,
    maxLength: limits[field],
    "aria-invalid": errors.includes(field) || undefined,
    "aria-describedby": errors.includes(field) ? `${id(field)}-error` : field === "message" ? `${id(field)}-hint` : undefined,
    onBlur: () => validateOnBlur(field),
  });

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const trap = new FormData(event.currentTarget).get(honeypot);
    const invalid = invalidFields(values);
    setErrors(invalid);
    setShowSummary(false);
    if (invalid.length > 0) {
      // Re-open on the next tick so focus moves even on a repeat attempt.
      setTimeout(() => setShowSummary(true), 0);
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, [honeypot]: trap, locale }),
      });
      const result = (await response.json().catch(() => null)) as { ok: boolean; error?: InquiryError; fields?: InquiryField[] } | null;

      if (response.ok && result?.ok) return setStatus("sent");
      if (result?.error === "invalid" && result.fields?.length) {
        setErrors(result.fields);
        setShowSummary(true);
        return setStatus("idle");
      }
      setStatus(result?.error === "unconfigured" || result?.error === "rate" ? result.error : "generic");
    } catch {
      setStatus("generic");
    }
  }

  if (status === "sent") {
    return (
      <div ref={notice} tabIndex={-1} className="swap flex min-h-[28rem] flex-col justify-center outline-none">
        <StatusDot size={56} state="verified" className="text-firuz" />
        <h3 className="type-heading mt-6">{t.success.title}</h3>
        <p className="mt-2 break-words text-stone">
          {t.success.text.replace("{name}", values.name.trim()).replace("{email}", values.email.trim())}
        </p>
        <button
          type="button"
          className={buttonClass("quiet", "mt-8 self-start")}
          onClick={() => {
            setValues(empty);
            setErrors([]);
            setStatus("idle");
          }}
        >
          {t.success.again}
        </button>
      </div>
    );
  }

  const sending = status === "sending";
  const failure = status === "unconfigured" || status === "rate" || status === "generic" ? t.failure[status] : null;

  const error = (field: InquiryField): ReactNode =>
    errors.includes(field) && (
      <p id={`${id(field)}-error`} className="type-small mt-1.5 text-lac">
        {t.errors[field]}
      </p>
    );

  return (
    <form ref={form} onSubmit={submit} noValidate className="grid gap-5" aria-busy={sending}>
      {showSummary && errors.length > 0 && (
        <div ref={summary} role="alert" tabIndex={-1} className="border border-lac p-4 text-lac">
          <p className="type-strong">{t.errors.summary}</p>
          <ul className="type-small mt-1">
            {errors.map((field) => (
              <li key={field}>
                <a
                  href={`#${id(field)}`}
                  className="inline-block py-1 underline underline-offset-4"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(id(field))?.focus();
                  }}
                >
                  {t.errors[field]}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor={id("name")} className="type-strong mb-1.5 block">
            {t.name}
          </label>
          <input {...fieldProps("name")} type="text" autoComplete="name" onChange={(e) => update("name", e.target.value)} className={`${control} h-13 border-control`} />
          {error("name")}
        </div>
        <div>
          <label htmlFor={id("company")} className="type-strong mb-1.5 block">
            {t.company}
          </label>
          <input {...fieldProps("company")} type="text" autoComplete="organization" onChange={(e) => update("company", e.target.value)} className={`${control} h-13 border-control`} />
          {error("company")}
        </div>
        <div>
          <label htmlFor={id("email")} className="type-strong mb-1.5 block">
            {t.email}
          </label>
          <input
            {...fieldProps("email")}
            type="email"
            inputMode="email"
            autoComplete="email"
            dir="ltr"
            onChange={(e) => update("email", e.target.value)}
            className={`${control} h-13 border-control rtl:text-right`}
          />
          {error("email")}
        </div>
        <div>
          <label htmlFor={id("service")} className="type-strong mb-1.5 block">
            {t.service}
          </label>
          <div className="relative">
            <select {...fieldProps("service")} onChange={(e) => update("service", e.target.value)} className={`${control} h-13 appearance-none border-control pe-11`}>
              <option value="" disabled>
                {t.servicePlaceholder}
              </option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
              <option value="unsure">{t.serviceUnsure}</option>
            </select>
            <ChevronDown size={20} aria-hidden="true" className="pointer-events-none absolute end-3.5 top-1/2 -translate-y-1/2" />
          </div>
          {error("service")}
        </div>
      </div>

      <div>
        <label htmlFor={id("message")} className="type-strong block">
          {t.message}
        </label>
        <p id={`${id("message")}-hint`} className="type-small mb-1.5 text-stone">
          {t.messageHint}
        </p>
        <textarea {...fieldProps("message")} rows={5} onChange={(e) => update("message", e.target.value)} className={`${control} block border-control py-3`} />
        {error("message")}
      </div>

      {/* Honeypot: hidden from sight, the keyboard and screen readers */}
      <div aria-hidden="true" className="absolute -start-[200vw] size-px overflow-hidden">
        <label>
          Fax
          <input type="text" name={honeypot} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {failure && (
        <div ref={notice} role="alert" tabIndex={-1} className="type-strong border border-lac p-4 text-lac">
          {failure}
        </div>
      )}

      <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <button type="submit" aria-disabled={sending} className={buttonClass("dark", "max-sm:w-full aria-disabled:cursor-progress")}>
          {sending ? t.sending : t.submit}
          {sending ? <LoaderCircle size={16} aria-hidden="true" className="animate-spin [animation-duration:700ms]" /> : <StatusDot size={13} />}
        </button>
        <p className="type-small max-w-[34ch] text-stone">{t.privacy}</p>
      </div>
    </form>
  );
}
