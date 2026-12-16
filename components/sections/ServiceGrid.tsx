import Link from "next/link";
import Icon from "../ui/Icon";
import SectionHead from "../ui/SectionHead";
import { services } from "@/content/services";

export default function ServiceGrid({ heading = true }: { heading?: boolean }) {
  // Card titles sit under the section heading on the home page, directly under the page title elsewhere.
  const H = heading ? "h3" : "h2";
  const [lead, ...rest] = services;
  return (
    <section aria-labelledby={heading ? "svc-h" : undefined} className="band bg-white">
      <div className="wrap">
        {heading && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="svc-h" title="What we build" kicker="Ready-made where it fits, custom where it matters." />
            <Link href="/services" className="btn btn-ghost text-brand">All services</Link>
          </div>
        )}
        <ul data-stagger className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <li className="md:col-span-2 lg:col-span-3">
            <Link href={`/services/${lead.slug}`} className="card group grid h-full gap-8 overflow-hidden border-night bg-night p-8 text-white hover:border-brand-2 lg:grid-cols-[1fr_1.15fr] lg:p-10">
              <div className="flex flex-col">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/10 text-mint">
                <Icon name={lead.icon} />
              </span>
              <H className="mt-6 text-[clamp(1.6rem,2.6vw,2.2rem)] font-extrabold">{lead.title}</H>
              <p className="mt-3 max-w-[48ch] text-haze">{lead.short}</p>
              <span className="mt-auto pt-8 font-semibold text-mint">See how our CRM works</span>
              </div>
              <ul className="grid content-center gap-3 sm:grid-cols-2">
                {lead.build.map((b) => (
                  <li key={b} className="flex gap-2.5 text-[0.95rem] text-white/90">
                    <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
                    {b}
                  </li>
                ))}
              </ul>
            </Link>
          </li>
          {rest.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} data-tilt className="card tilt flex h-full flex-col p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-paper text-brand">
                  <Icon name={s.icon} />
                </span>
                <H className="mt-5 text-[1.3rem] font-bold">{s.title}</H>
                <p className="mt-2 text-[0.98rem] text-muted">{s.short}</p>
                <span className="mt-auto pt-5 font-semibold text-brand">Learn more</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
