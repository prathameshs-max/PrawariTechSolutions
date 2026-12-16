// Email alert for each new enquiry, sent through Resend's API.
// RESEND_API_KEY, ENQUIRY_TO and ENQUIRY_FROM come from Vercel's environment settings.
import type { EnquiryInput } from "./validation";

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY);
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function sendEnquiryEmail(e: EnquiryInput, id: number | undefined) {
  const to = process.env.ENQUIRY_TO || "hello@prawaritechsolutions.com";
  // Until the domain is verified in Resend, its shared sender works for the account owner's own inbox.
  const from = process.env.ENQUIRY_FROM || "Prawari website <onboarding@resend.dev>";
  const rows: [string, string][] = [
    ["Name", e.name],
    ["Company", e.company],
    ["Phone", e.phone],
    ["Email", e.email],
    ["Industry", e.industry],
    ["Service", e.service],
  ];
  const html =
    `<h2 style="font-family:sans-serif">New enquiry${id ? ` #${id}` : ""}</h2>` +
    `<table style="font-family:sans-serif;font-size:15px">${rows
      .filter(([, v]) => v)
      .map(([k, v]) => `<tr><td style="padding:4px 12px 4px 0;color:#4a5675">${k}</td><td>${esc(v)}</td></tr>`)
      .join("")}</table>` +
    `<p style="font-family:sans-serif;font-size:15px;white-space:pre-wrap">${esc(e.message)}</p>` +
    `<p style="font-family:sans-serif"><a href="https://wa.me/${e.phone.replace(/\D/g, "").replace(/^(\d{10})$/, "91$1")}">Reply on WhatsApp</a></p>`;

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      subject: `New enquiry: ${e.name}${e.company ? `, ${e.company}` : ""}`,
      html,
      ...(e.email ? { reply_to: e.email } : {}),
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
}
