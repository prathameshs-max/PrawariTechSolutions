import SectionHead from "../ui/SectionHead";
import { process } from "@/content/home";

export default function ProcessSteps() {
  return (
    <section aria-labelledby="proc-h" className="band bg-white">
      <div className="wrap">
        <SectionHead id="proc-h" title="How we work with you" kicker="You see something working within days, not months." />
        <div className="relative mt-12">
        <span aria-hidden="true" className="absolute left-0 right-0 top-[22px] hidden h-px bg-line lg:block" />
        <ol data-stagger className="relative grid gap-8 md:grid-cols-3 lg:grid-cols-6 lg:gap-5">
          {process.map((p, i) => (
            <li key={p.title} className="relative flex gap-4 lg:block">
              <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 font-bold ${i === 0 ? "border-growth bg-growth text-white" : "border-brand bg-white text-brand"}`}>
                {i + 1}
              </span>
              <span className="block lg:mt-5">
                <h3 className="text-[1.1rem] font-bold">{p.title}</h3>
                <p className="mt-1 text-[0.95rem] text-muted">{p.text}</p>
              </span>
            </li>
          ))}
        </ol>
        </div>
      </div>
    </section>
  );
}
