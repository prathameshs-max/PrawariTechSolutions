import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import ContactBand from "@/components/sections/ContactBand";
import Icon from "@/components/ui/Icon";
import { services, serviceBySlug } from "@/content/services";
import { industryBySlug } from "@/content/industries";
import { JsonLd, pageMeta, siteUrl } from "@/lib/seo";
import { company } from "@/content/company";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: `${s.short} ${company.name}: ${s.keywords}.`, path: `/services/${s.slug}` });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = serviceBySlug(slug);
  if (!s) notFound();
  const others = services.filter((o) => o.slug !== s.slug).slice(0, 3);

  return (
    <>
      <PageHero title={s.title} lead={s.summary} crumbs={[{ name: "Services", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-mint" data-track="consultation_cta">{s.cta}</Link>
          {s.slug === "restaurant-management-systems" && (
            <Link href="/work" className="btn btn-ghost text-white">See the demo</Link>
          )}
        </div>
      </PageHero>

      <section aria-labelledby="build-h" className="band bg-white">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <h2 id="build-h" className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold">What we build</h2>
            <p className="kicker mt-2">Shaped around how your business already runs.</p>
            <ul className="mt-8 grid gap-3">
              {s.build.map((b) => (
                <li key={b} className="flex gap-3 rounded-xl border border-line p-4">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-growth" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-[clamp(1.8rem,3.5vw,2.6rem)] font-extrabold">What changes for you</h2>
            <ul className="mt-8 grid gap-4">
              {s.benefits.map((b) => (
                <li key={b.title} className="rounded-[var(--radius-card)] bg-paper p-6">
                  <h3 className="text-[1.2rem] font-bold">{b.title}</h3>
                  <p className="mt-1 text-muted">{b.text}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-10 text-[1.1rem] font-bold">Useful for</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {s.industries.map((slug) => {
                const ind = industryBySlug(slug);
                return ind ? (
                  <li key={slug}><Link href={`/industries/${slug}`} className="inline-block rounded-full border border-line px-3.5 py-1.5 text-[0.92rem] hover:border-brand hover:text-brand">{ind.title}</Link></li>
                ) : null;
              })}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="more-h" className="band bg-paper">
        <div className="wrap">
          <h2 id="more-h" className="text-[1.8rem] font-extrabold">Other services</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="card flex h-full flex-col p-6">
                  <Icon name={o.icon} className="h-7 w-7 text-brand" />
                  <h3 className="mt-4 text-[1.2rem] font-bold">{o.title}</h3>
                  <p className="mt-2 text-[0.95rem] text-muted">{o.short}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactBand />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: s.title,
          description: s.summary,
          serviceType: s.title,
          url: `${siteUrl}/services/${s.slug}`,
          provider: { "@id": `${siteUrl}/#org` },
          areaServed: company.areas.map((a) => ({ "@type": "City", name: a })),
        }}
      />
    </>
  );
}
