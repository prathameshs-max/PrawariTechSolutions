import Link from "next/link";
import PageHero from "@/components/sections/PageHero";
import ContactBand from "@/components/sections/ContactBand";
import BeforeAfter from "@/components/sections/BeforeAfter";
import { industries } from "@/content/industries";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Industries: restaurants, clinics, real estate, trading and SMEs",
  description:
    "Software and automation for restaurants, healthcare and clinics, real estate and construction, import-export firms and small businesses in Mumbai, Thane and Navi Mumbai.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        title="Industries we serve"
        kicker="Different businesses, the same manual work."
        lead="We work with restaurants, clinics, developers, trading firms and growing businesses across Mumbai, Thane and Navi Mumbai."
        crumbs={[{ name: "Industries", path: "/industries" }]}
      />
      <section className="band bg-white">
        <ul className="wrap grid gap-4 md:grid-cols-2">
          {industries.map((ind, i) => (
            <li key={ind.slug} className={i === 0 ? "md:col-span-2" : ""}>
              <Link href={`/industries/${ind.slug}`} className="card flex h-full flex-col p-7">
                <h2 className="text-[1.6rem] font-extrabold">{ind.title}</h2>
                <p className="mt-3 max-w-[60ch] text-muted">{ind.short}</p>
                <span className="mt-auto pt-6 font-semibold text-brand">See what we build</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <BeforeAfter />
      <ContactBand />
    </>
  );
}
