"use client";

import { useState, type FormEvent } from "react";
import LocaleLink from "@/components/LocaleLink";
import { SHELL } from "@/components/site/i18n/shell";
import { ERSTGESPRAECH } from "@/components/site/i18n/erstgespraech";
import { useLocale } from "@/components/site/useCopy";
import { track } from "@/lib/track";
import s from "./erstgespraech.module.css";

type Status = "idle" | "sending" | "done" | "error";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE = /^[+()\d][\d\s()/-]{5,}$/;

export default function ErstgespraechForm() {
  const locale = useLocale();
  const c = ERSTGESPRAECH[locale].form;
  const cta = SHELL[locale].cta.demo;
  const [status, setStatus] = useState<Status>("idle");
  const [contactError, setContactError] = useState(false);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const contact = (data.contact ?? "").trim();
    if (!EMAIL.test(contact) && !PHONE.test(contact)) {
      setContactError(true);
      form.querySelector<HTMLInputElement>("#eg-contact")?.focus();
      return;
    }
    setContactError(false);
    setStatus("sending");
    try {
      const res = await fetch("/api/erstgespraech", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, locale, page: window.location.pathname }),
      });
      if (!res.ok) throw new Error(String(res.status));
      track("form_erstgespraech_submit", { position: "form", size: data.size });
      setStatus("done");
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className={s.success} role="status" aria-live="polite">
        <svg width="44" height="44" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="19" fill="#e3f2e9" stroke="#1f7a4d" strokeWidth="2" />
          <path d="M12 20.5l5.5 5.5L28.5 15" fill="none" stroke="#1f7a4d" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <h2>{c.successTitle}</h2>
        <p>{c.successText}</p>
      </div>
    );
  }

  return (
    <form className={s.form} onSubmit={onSubmit} noValidate={false} aria-labelledby="eg-form-title">
      <h2 id="eg-form-title">{c.title}</h2>
      <p className={s.formText}>{c.text}</p>

      <label htmlFor="eg-name">{c.name}</label>
      <input id="eg-name" name="name" required autoComplete="name" maxLength={120} />

      <label htmlFor="eg-company">{c.company}</label>
      <input id="eg-company" name="company" required autoComplete="organization" maxLength={160} />

      <label htmlFor="eg-contact">{c.contact}</label>
      <input
        id="eg-contact"
        name="contact"
        required
        maxLength={160}
        autoComplete="email"
        aria-describedby="eg-contact-hint"
        aria-invalid={contactError || undefined}
      />
      <span id="eg-contact-hint" className={contactError ? s.err : s.hint}>
        {contactError ? c.invalidContact : c.contactHint}
      </span>

      <label htmlFor="eg-size">{c.size}</label>
      <select id="eg-size" name="size" required defaultValue="">
        <option value="" disabled>
          {c.sizePlaceholder}
        </option>
        {c.sizes.map((o) => (
          <option key={o} value={o}>
            {o}
          </option>
        ))}
      </select>

      {/* Spam-Falle: für Menschen unsichtbar */}
      <div className={s.trap} aria-hidden="true">
        <label htmlFor="eg-website">Website</label>
        <input id="eg-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" className="tks-btn tks-btn--primary" disabled={status === "sending"}>
        {status === "sending" ? c.sending : cta}
      </button>

      {status === "error" && (
        <p className={s.err} role="alert">
          {c.error}
        </p>
      )}

      <p className={s.privacy}>
        {c.privacy} <LocaleLink href="/datenschutz">{c.privacyLink}</LocaleLink>.
      </p>
    </form>
  );
}
