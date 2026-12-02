"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";

const REASONS = ["Opportunity", "Collaboration", "Project idea", "Just saying hi"];

type Errors = Partial<Record<"name" | "email" | "message", string>>;

/**
 * Works without a backend: if site.formEndpoint is set (e.g. Formspree) it
 * POSTs there; otherwise it opens the visitor's email app, pre-filled.
 */
export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const reason = String(data.get("reason") ?? "");
    const next: Errors = {};
    if (!name) next.name = "Please add your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = "That email doesn't look quite right.";
    if (message.length < 10) next.message = "A few more words, please.";
    setErrors(next);
    if (Object.keys(next).length) {
      const first = Object.keys(next)[0];
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    if (site.formEndpoint) {
      setStatus("sending");
      try {
        const res = await fetch(site.formEndpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data,
        });
        if (!res.ok) throw new Error(String(res.status));
        setStatus("sent");
        form.reset();
      } catch {
        setStatus("error");
      }
      return;
    }

    const subject = `${reason ? reason + " — " : ""}Hello from ${name}`;
    const body = `${message}\n\n— ${name} (${email})`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setStatus("sent");
  };

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <fieldset className="reasons">
        <legend className="mono muted">What&apos;s this about?</legend>
        {REASONS.map((r, i) => (
          <label key={r}>
            <input type="radio" name="reason" value={r} defaultChecked={i === 0} />
            <span className="chip">{r}</span>
          </label>
        ))}
      </fieldset>
      <div className="field">
        <label htmlFor="cf-name" className="mono muted">
          Your name
        </label>
        <input id="cf-name" name="name" autoComplete="name" placeholder="Ada Lovelace" aria-invalid={!!errors.name} aria-describedby={errors.name ? "cf-name-err" : undefined} />
        {errors.name && <p id="cf-name-err" className="field-error">{errors.name}</p>}
      </div>
      <div className="field">
        <label htmlFor="cf-email" className="mono muted">
          Email
        </label>
        <input id="cf-email" name="email" type="email" autoComplete="email" placeholder="you@studio.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? "cf-email-err" : undefined} />
        {errors.email && <p id="cf-email-err" className="field-error">{errors.email}</p>}
      </div>
      <div className="field">
        <label htmlFor="cf-message" className="mono muted">
          Message
        </label>
        <textarea id="cf-message" name="message" rows={5} placeholder="Tell me a little about it…" aria-invalid={!!errors.message} aria-describedby={errors.message ? "cf-message-err" : undefined} />
        {errors.message && <p id="cf-message-err" className="field-error">{errors.message}</p>}
      </div>
      <div style={{ display: "flex", gap: "1.5rem", alignItems: "center", flexWrap: "wrap" }}>
        <button type="submit" className="btn btn--solid" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"} <ArrowUpRight aria-hidden="true" />
        </button>
        <p className="form-status mono muted" role="status">
          {status === "sent" && (site.formEndpoint ? "Thank you — message sent." : "Your email app should open with the message ready.")}
          {status === "error" && "Something went wrong — please email me directly."}
        </p>
      </div>
    </form>
  );
}
