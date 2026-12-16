import HeritageArches from "../art/HeritageArches";
import TornEdge from "../art/TornEdge";
import Icon from "../ui/Icon";
import SectionHead from "../ui/SectionHead";
import EnquiryForm from "./EnquiryForm";
import { company, waLink } from "@/content/company";

export default function ContactBand({ asPage = false }: { asPage?: boolean }) {
  return (
    <section id="contact" aria-labelledby="contact-h" className="on-dark band relative bg-night text-white">
      {!asPage && <TornEdge color="#0b1640" flip seed={41} />}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden"><div data-parallax="-24" className="absolute inset-x-0 bottom-0 h-[340px]"><HeritageArches className="h-full w-full text-[#3b4f9c] opacity-30" /></div></div>
      <div className="wrap relative grid gap-12 lg:grid-cols-[0.9fr_1.2fr]">
        <div>
          <SectionHead
            as={asPage ? "h1" : "h2"}
            id="contact-h"
            onDark
            title="Tell us what's slowing you down"
            kicker="A free 15-minute consultation, no obligation."
            lead="Call or WhatsApp either of us, or send the form. We reply the same day."
          />
          <ul className="mt-8 grid gap-4">
            {company.people.map((p) => (
              <li key={p.phone} className="rounded-2xl border border-white/10 bg-white/[0.05] p-5">
                <span className="block text-[1.15rem] font-bold">{p.name}</span>
                <span className="mt-0.5 block text-haze">{p.phoneDisplay}</span>
                <span className="mt-3 flex flex-wrap gap-2">
                  <a className="btn btn-mint min-h-11 px-4 py-2 text-[0.95rem]" href={waLink(p.whatsappText, p.phone)} target="_blank" rel="noopener" data-track="whatsapp_click">
                    <Icon name="whatsapp" className="h-5 w-5" /> WhatsApp
                  </a>
                  <a className="btn btn-ghost min-h-11 px-4 py-2 text-[0.95rem] text-white" href={`tel:${p.phone}`} data-track="phone_click">
                    <Icon name="phone" className="h-5 w-5" /> Call
                  </a>
                </span>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid gap-3 text-haze">
            <li className="flex gap-3"><Icon name="mail" className="h-5 w-5 shrink-0 text-mint" /><a className="break-all hover:text-white" href={`mailto:${company.email}`} data-track="email_click">{company.email}</a></li>
            <li className="flex gap-3"><Icon name="pin" className="h-5 w-5 shrink-0 text-mint" />{company.address.line1}, {company.address.line2}, {company.address.city} {company.address.postalCode}</li>
            <li className="flex gap-3"><Icon name="clock" className="h-5 w-5 shrink-0 text-mint" />{company.hours}</li>
          </ul>
        </div>
        <EnquiryForm headingLevel={asPage ? "h2" : "h3"} />
      </div>
    </section>
  );
}
