import Link from "next/link";
import Logo from "./Logo";
import Icon from "../ui/Icon";
import HeritageArches from "../art/HeritageArches";
import { company, waLink } from "@/content/company";
import { services } from "@/content/services";
import { industries } from "@/content/industries";

export default function Footer() {
  const year = 2026;
  return (
    <footer className="on-dark relative overflow-hidden bg-night text-haze">
      <HeritageArches className="pointer-events-none absolute inset-x-0 bottom-0 h-[260px] w-full text-[#3b4f9c] opacity-40" detail="arcade" />
      <div className="wrap relative grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-sm text-[0.98rem]">{company.serviceNote}</p>
          <p className="mt-4 text-[0.95rem]">
            <span className="block text-white">Prawari Tech Solutions</span>
            {company.address.line1}, {company.address.line2}, {company.address.city} {company.address.postalCode}
          </p>
          <p className="mt-2 text-[0.95rem]">{company.hours}</p>
        </div>
        <nav aria-label="Services">
          <h2 className="text-base font-bold text-white">Services</h2>
          <ul className="mt-4 grid gap-2 text-[0.95rem]">
            {services.map((s) => (
              <li key={s.slug}>
                <Link className="hover:text-white" href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Industries">
          <h2 className="text-base font-bold text-white">Industries</h2>
          <ul className="mt-4 grid gap-2 text-[0.95rem]">
            {industries.map((i) => (
              <li key={i.slug}>
                <Link className="hover:text-white" href={`/industries/${i.slug}`}>{i.title}</Link>
              </li>
            ))}
          </ul>
          <h2 className="mt-8 text-base font-bold text-white">Company</h2>
          <ul className="mt-4 grid gap-2 text-[0.95rem]">
            <li><Link className="hover:text-white" href="/work">Work</Link></li>
            <li><Link className="hover:text-white" href="/about">About</Link></li>
            <li><Link className="hover:text-white" href="/contact">Contact</Link></li>
          </ul>
        </nav>
        <div>
          <h2 className="text-base font-bold text-white">Talk to us</h2>
          <ul className="mt-4 grid gap-4 text-[0.95rem]">
            {company.people.map((p) => (
              <li key={p.phone}>
                <span className="block text-white">{p.name}</span>
                <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
                  <a className="inline-flex items-center gap-1.5 hover:text-white" href={`tel:${p.phone}`} data-track="phone_click">
                    <Icon name="phone" className="h-4 w-4" /> {p.phoneDisplay}
                  </a>
                  <a className="inline-flex items-center gap-1.5 hover:text-white" href={waLink(p.whatsappText, p.phone)} target="_blank" rel="noopener" data-track="whatsapp_click">
                    <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
                  </a>
                </span>
              </li>
            ))}
            <li>
              <a className="inline-flex items-center gap-1.5 break-all hover:text-white" href={`mailto:${company.email}`} data-track="email_click">
                <Icon name="mail" className="h-4 w-4 shrink-0" /> {company.email}
              </a>
            </li>
          </ul>
          {company.social.length > 0 && (
            <ul className="mt-6 flex gap-4 text-[0.95rem]">
              {company.social.map((s) => (
                <li key={s.href}><a className="inline-flex min-h-6 items-center hover:text-white" href={s.href} target="_blank" rel="noopener">{s.label}</a></li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[0.85rem] md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {company.name}. MSME Reg. No. {company.registrations.msme} · Shop Act (BMC) Intimation No. {company.registrations.shopAct}
          </p>
          <p className="flex gap-5">
            <Link className="inline-flex min-h-6 items-center hover:text-white" href="/privacy">Privacy policy</Link>
            <Link className="inline-flex min-h-6 items-center hover:text-white" href="/terms">Terms and conditions</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
