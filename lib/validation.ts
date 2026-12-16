// Shared by the browser (instant messages) and the server (the real check), so the rules never drift apart.

export type EnquiryInput = {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  service: string;
  message: string;
  website: string; // honeypot: must stay empty
};

export type EnquiryErrors = Partial<Record<keyof EnquiryInput, string>>;

export const limits = { name: 80, company: 120, email: 120, phone: 20, industry: 80, service: 80, message: 2000 };

const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function normalisePhone(raw: string) {
  return raw.replace(/[\s()-]/g, "");
}

export function validateEnquiry(v: EnquiryInput): EnquiryErrors {
  const e: EnquiryErrors = {};
  const name = v.name.trim();
  if (name.length < 2) e.name = "Please tell us your name.";
  else if (name.length > limits.name) e.name = `Please keep your name under ${limits.name} characters.`;

  if (v.company.trim().length > limits.company) e.company = `Please keep this under ${limits.company} characters.`;

  const email = v.email.trim();
  if (email && (!emailRe.test(email) || email.length > limits.email)) e.email = "That email address doesn't look right. Check it, or leave it blank.";

  const phone = normalisePhone(v.phone);
  if (!phone) e.phone = "Please add a phone or WhatsApp number so we can reply.";
  else if (!/^\+?\d{10,15}$/.test(phone)) e.phone = "Enter a 10-digit mobile number, or include the country code.";

  const msg = v.message.trim();
  if (msg.length < 10) e.message = "Tell us a little more, in a sentence or two.";
  else if (msg.length > limits.message) e.message = `Please keep this under ${limits.message} characters.`;

  return e;
}
