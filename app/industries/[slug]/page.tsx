import Link from "next/link";
import { notFound } from "next/navigation";
import PageHero from "@/components/sections/PageHero";
import ContactBand from "@/components/sections/ContactBand";
import Icon from "@/components/ui/Icon";
import { industries, industryBySlug } from "@/content/industries";
import { serviceBySlug } from "@/content/services";
import { pageMeta } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return industries.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) return {};
  return pageMeta({
    title: `Software for ${ind.title.toLowerCase()} in Mumbai, Thane and Navi Mumbai`,
    description: `${ind.short} Built by Prawari Tech Solutions for ${ind.title.toLowerCase()} in Mumbai, Thane and Navi Mumbai.`,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const ind = industryBySlug(slug);
  if (!ind) notFound();

  return (
    <>
      <PageHero title={ind.title} lead={ind.summary} crumbs={[{ name: "Industries", path: "/industries" }, { name: ind.title, path: `/industries/${ind.slug}` }]}>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/contact" className="btn btn-mint" data-track="consultation_cta">Get a free consultation</Link>
          {ind.demo && <a href={ind.demo.href} target="_blank" rel="noopener" className="btn btn-ghost text-white">{ind.demo.label}</a>}
        </div>
      </PageHero>

      <section aria-labelledby="prob-h" className="band bg-white">
        <div className="wrap grid gap-10 lg:grid-cols-2">
          <div className="rounded-[var(--radius-card)] bg-paper p-7 md:p-9">
            <h2 id="prob-h" className="text-[1.8rem] font-extrabold">Where time goes today</h2>
            <ul className="mt-6 grid gap-4">
              {ind.problems.map((p) => (
                <li key={p} className="flex gap-3 text-muted">
                  <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-[#be123c]/60" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[var(--radius-card)] border border-line p-7 md:p-9">
            <h2 className="text-[1.8rem] font-extrabold">What we build</h2>
            <ul className="mt-6 grid gap-4">
              {ind.build.map((b) => (
                <li key={b} className="flex gap-3 font-medium">
                  <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-growth" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="rel-h" className="band bg-paper">
        <div className="wrap">
          <h2 id="rel-h" className="text-[1.8rem] font-extrabold">Services that fit</h2>
          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {ind.services.map((slug) => {
              const s = serviceBySlug(slug);
              return s ? (
                <li key={slug}>
                  <Link href={`/services/${slug}`} className="card flex h-full flex-col p-6">
                    <Icon name={s.icon} className="h-7 w-7 text-brand" />
                    <h3 className="mt-4 text-[1.2rem] font-bold">{s.title}</h3>
                    <p className="mt-2 text-[0.95rem] text-muted">{s.short}</p>
                  </Link>
                </li>
              ) : null;
            })}
          </ul>
        </div>
      </section>

      <ContactBand />
    </>
  );
}
