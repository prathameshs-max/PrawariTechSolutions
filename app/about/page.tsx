import PageHero from "@/components/sections/PageHero";
import WhyPrawari from "@/components/sections/WhyPrawari";
import ProcessSteps from "@/components/sections/ProcessSteps";
import ContactBand from "@/components/sections/ContactBand";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "About Prawari Tech Solutions",
  description: "Prawari Tech Solutions is an MSME-registered software and automation firm in Sion Koliwada, Mumbai, founded by Prathamesh Samal, serving Mumbai, Thane and Navi Mumbai.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="About Prawari Tech"
        kicker="Automate. Simplify. Grow."
        lead="We're a Mumbai software and automation firm. We build CRM, automation, dashboards and custom systems for businesses that have outgrown Excel and WhatsApp."
        crumbs={[{ name: "About", path: "/about" }]}
      />
      <section aria-labelledby="team-h" className="band bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1fr]">
          <div>
            <h2 id="team-h" className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold">The people you&apos;ll work with</h2>
            <p className="mt-4 max-w-[58ch] text-muted">
              You speak directly with the people who design and build your system, from the first call to support after launch.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {company.people.map((p) => (
                <li key={p.phone} className="rounded-[var(--radius-card)] border border-line p-6">
                  <span className="block text-[1.25rem] font-bold">{p.name}</span>
                  {p.role && <span className="mt-1 block text-muted">{p.role}</span>}
                  <a href={`tel:${p.phone}`} className="mt-3 block font-semibold text-brand" data-track="phone_click">{p.phoneDisplay}</a>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] bg-paper p-7 md:p-9">
            <h2 className="text-[1.6rem] font-extrabold">Registered and local</h2>
            <dl className="mt-6 grid gap-5">
              <div>
                <dt className="text-[0.92rem] font-semibold text-muted">MSME (Udyam) registration</dt>
                <dd className="mt-0.5 text-[1.1rem] font-semibold">{company.registrations.msme}</dd>
              </div>
              <div>
                <dt className="text-[0.92rem] font-semibold text-muted">Shop Act (BMC) intimation</dt>
                <dd className="mt-0.5 text-[1.1rem] font-semibold">{company.registrations.shopAct}</dd>
              </div>
              <div>
                <dt className="text-[0.92rem] font-semibold text-muted">Office</dt>
                <dd className="mt-0.5">{company.address.line1}, {company.address.line2}, {company.address.city} {company.address.postalCode}</dd>
              </div>
              <div>
                <dt className="text-[0.92rem] font-semibold text-muted">Where we work</dt>
                <dd className="mt-0.5">{company.serviceNote}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
      <WhyPrawari />
      <ProcessSteps />
      <ContactBand />
    </>
  );
}
