// Receives the enquiry form. Checks it again on the server, stores it in Neon and emails an alert.
// If both storage and email fail, it answers 503 and the form offers WhatsApp instead.
import { createHash } from "node:crypto";
import { limits, normalisePhone, validateEnquiry, type EnquiryInput } from "@/lib/validation";
import { dbConfigured, recentCount, saveEnquiry } from "@/lib/db";
import { emailConfigured, sendEnquiryEmail } from "@/lib/email";

export const runtime = "nodejs";

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } });

const str = (v: unknown, max: number) => (typeof v === "string" ? v.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").trim().slice(0, max) : "");

export async function POST(req: Request) {
  // Only accept posts from this website's own pages.
  const origin = req.headers.get("origin");
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (origin && host && new URL(origin).host !== host) return json({ ok: false, error: "forbidden" }, 403);

  const raw = await req.text();
  if (raw.length > 12_000) return json({ ok: false, error: "too_large" }, 413);
  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "bad_json" }, 400);
  }

  const input: EnquiryInput = {
    name: str(body.name, limits.name + 10),
    company: str(body.company, limits.company + 10),
    email: str(body.email, limits.email + 10),
    phone: normalisePhone(str(body.phone, limits.phone + 10)),
    industry: str(body.industry, limits.industry),
    service: str(body.service, limits.service),
    message: str(body.message, limits.message + 10),
    website: str(body.website, 200),
  };

  // Bots fill the hidden field or submit instantly: answer "ok" and keep nothing.
  const elapsed = Number(body.elapsedMs) || 0;
  if (input.website || elapsed < 2500) return json({ ok: true });

  const errors = validateEnquiry(input);
  if (Object.keys(errors).length) return json({ ok: false, errors }, 400);

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  const ipHash = createHash("sha256").update(`${process.env.IP_HASH_SALT || "prawari"}:${ip}`).digest("hex").slice(0, 32);
  const page = str(req.headers.get("referer"), 300);

  let id: number | undefined;
  let stored = false;
  if (dbConfigured()) {
    try {
      if ((await recentCount(ipHash, 60)) >= 5) return json({ ok: false, error: "rate_limited" }, 429);
      id = await saveEnquiry(input, { ipHash, page });
      stored = true;
    } catch (e) {
      console.error("enquiry: storage failed", e);
    }
  }

  let emailed = false;
  if (emailConfigured()) {
    try {
      await sendEnquiryEmail(input, id);
      emailed = true;
    } catch (e) {
      console.error("enquiry: email failed", e);
    }
  }

  if (!stored && !emailed) return json({ ok: false, error: "unavailable" }, 503);
  return json({ ok: true });
}

export function GET() {
  return json({ ok: false, error: "method_not_allowed" }, 405);
}
