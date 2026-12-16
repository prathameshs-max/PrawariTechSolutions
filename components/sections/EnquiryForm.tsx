"use client";

import { useEffect, useRef, useState } from "react";
import { industries } from "@/content/industries";
import { services } from "@/content/services";
import { waLink } from "@/content/company";
import { validateEnquiry, type EnquiryErrors, type EnquiryInput } from "@/lib/validation";

const empty: EnquiryInput = { name: "", company: "", email: "", phone: "", industry: "", service: "", message: "", website: "" };

type Status = { kind: "idle" } | { kind: "sending" } | { kind: "sent" } | { kind: "failed"; wa: string };

export default function EnquiryForm({ headingLevel = "h3" }: { headingLevel?: "h2" | "h3" }) {
  const H = headingLevel;
  const [values, setValues] = useState<EnquiryInput>(empty);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const started = useRef(0);
  useEffect(() => {
    started.current = Date.now();
  }, []);

  const set = (k: keyof EnquiryInput) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  // Builds the WhatsApp message from whatever has been typed so far; with nothing typed it is a plain greeting.
  const whatsappText = (v: EnquiryInput) => {
    const name = v.name.trim();
    const company = v.company.trim();
    const parts = [
      name ? `Hi Prawari Tech, I'm ${name}${company ? ` from ${company}` : ""}.` : "Hi Prawari Tech, I'd like a free consultation.",
      v.service ? `I'm interested in: ${v.service}.` : "",
      v.message.trim(),
    ];
    return parts.filter(Boolean).join(" ");
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateEnquiry(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = Object.keys(found)[0];
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    if (process.env.NEXT_PUBLIC_PREVIEW_EXPORT === "1") {
      // Review copy only: the form is connected to the database in Stage 4.
      setStatus({ kind: "failed", wa: waLink(whatsappText(values)) });
      return;
    }
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, elapsedMs: Date.now() - started.current }),
      });
      if (res.status === 400) {
        const data = (await res.json().catch(() => ({}))) as { errors?: EnquiryErrors };
        if (data.errors && Object.keys(data.errors).length) {
          setErrors(data.errors);
          setStatus({ kind: "idle" });
          return;
        }
      }
      if (!res.ok) throw new Error(String(res.status));
      setStatus({ kind: "sent" });
      setValues(empty);
      window.dispatchEvent(new CustomEvent("prawari:track", { detail: { event: "form_submit" } }));
    } catch {
      setStatus({ kind: "failed", wa: waLink(whatsappText(values)) });
    }
  }

  if (status.kind === "sent") {
    return (
      <div role="status" className="rounded-[var(--radius-card)] bg-white p-8 text-ink">
        <H className="text-[1.5rem] font-extrabold">Thank you. Your enquiry has reached us.</H>
        <p className="mt-3 text-muted">We reply the same day, by phone, WhatsApp or email, whichever you prefer.</p>
        <button type="button" className="btn btn-ghost mt-6 text-brand" onClick={() => setStatus({ kind: "idle" })}>Send another enquiry</button>
      </div>
    );
  }

  const field = "mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-[16px] text-ink outline-none transition-colors focus:border-brand-2 aria-[invalid=true]:border-[#be123c]";
  const label = "text-[0.95rem] font-semibold text-ink";
  const err = (k: keyof EnquiryInput) =>
    errors[k] ? <p id={`f-${k}-err`} className="mt-1.5 text-[0.88rem] font-medium text-[#be123c]">{errors[k]}</p> : null;
  const a11y = (k: keyof EnquiryInput) => ({
    id: `f-${k}`,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": errors[k] ? `f-${k}-err` : undefined,
  });

  return (
    <form noValidate onSubmit={onSubmit} className="rounded-[var(--radius-card)] bg-white p-6 text-ink md:p-8" aria-labelledby="form-h">
      <H id="form-h" className="text-[1.5rem] font-extrabold">Request a free consultation</H>
      <p className="mt-1 text-[0.95rem] text-muted">Fields marked * are required. We reply the same day.</p>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="f-name">Your name *</label>
          <input className={field} autoComplete="name" value={values.name} onChange={set("name")} {...a11y("name")} />
          {err("name")}
        </div>
        <div>
          <label className={label} htmlFor="f-company">Company</label>
          <input className={field} autoComplete="organization" value={values.company} onChange={set("company")} {...a11y("company")} />
          {err("company")}
        </div>
        <div>
          <label className={label} htmlFor="f-email">Email</label>
          <input className={field} type="email" autoComplete="email" inputMode="email" value={values.email} onChange={set("email")} {...a11y("email")} />
          {err("email")}
        </div>
        <div>
          <label className={label} htmlFor="f-phone">Phone or WhatsApp *</label>
          <input className={field} type="tel" autoComplete="tel" inputMode="tel" value={values.phone} onChange={set("phone")} {...a11y("phone")} />
          {err("phone")}
        </div>
        <div>
          <label className={label} htmlFor="f-industry">Industry</label>
          <select className={field} value={values.industry} onChange={set("industry")} {...a11y("industry")}>
            <option value="">Choose one</option>
            {industries.map((i) => <option key={i.slug}>{i.title}</option>)}
            <option>Other</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="f-service">Service you need</label>
          <select className={field} value={values.service} onChange={set("service")} {...a11y("service")}>
            <option value="">Not sure yet</option>
            {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="f-message">What takes the most time today? *</label>
          <textarea className={`${field} min-h-32`} rows={4} value={values.message} onChange={set("message")} {...a11y("message")} />
          {err("message")}
        </div>
        {/* Hidden from people; bots fill it in and are ignored. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="f-website">Website</label>
          <input id="f-website" tabIndex={-1} autoComplete="off" value={values.website} onChange={set("website")} />
        </div>
      </div>
      {status.kind === "failed" && (
        <div role="alert" className="mt-5 rounded-xl border border-[#be123c]/30 bg-[#fff1f2] p-4 text-[0.95rem]">
          {process.env.NEXT_PUBLIC_PREVIEW_EXPORT === "1"
            ? "Preview only: this form gets connected to storage and email alerts in Stage 4. For now, send it on WhatsApp."
            : "We couldn't send your enquiry just now. Your details are still here: send them on WhatsApp instead and we'll reply the same day."}
          <a className="btn btn-brand mt-3 w-full sm:w-auto" href={status.wa} target="_blank" rel="noopener" data-track="whatsapp_click">Send on WhatsApp</a>
        </div>
      )}
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-brand" disabled={status.kind === "sending"} data-track="consultation_cta">
          {status.kind === "sending" ? "Sending…" : "Send enquiry"}
        </button>
        <a className="font-semibold text-brand underline underline-offset-4" href={waLink(whatsappText(values))} target="_blank" rel="noopener" data-track="whatsapp_click">
          Or send it on WhatsApp
        </a>
      </div>
    </form>
  );
}
