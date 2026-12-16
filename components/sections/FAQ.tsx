import SectionHead from "../ui/SectionHead";
import { faqs } from "@/content/home";
import { JsonLd } from "@/lib/seo";

export default function FAQ() {
  return (
    <section aria-labelledby="faq-h" className="band bg-paper">
      <div className="wrap grid gap-10 lg:grid-cols-[0.9fr_1.6fr]">
        <SectionHead id="faq-h" title="Questions business owners ask us" />
        <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-white">
          {faqs.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.08rem] font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span aria-hidden="true" className="mt-1 text-2xl leading-none text-brand transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 max-w-[64ch] text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }}
      />
    </section>
  );
}
