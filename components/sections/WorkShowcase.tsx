import Image from "next/image";
import Link from "next/link";
import Icon from "../ui/Icon";
import SectionHead from "../ui/SectionHead";
import DemoScreens from "./DemoScreens";
import DemoLogins from "./DemoLogins";
import { annam, spiceNFire } from "@/content/work";

export default function WorkShowcase({ heading = true, full = false }: { heading?: boolean; full?: boolean }) {
  const H = heading ? "h3" : "h2";
  return (
    <section aria-labelledby={heading ? "work-h" : undefined} className="band bg-white">
      <div className="wrap">
        {heading && (
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHead id="work-h" title="Our work" kicker="Each one started as a manual process." />
            {!full && <Link href="/work" className="btn btn-ghost text-brand">All work</Link>}
          </div>
        )}
        <article className="mt-12 grid gap-8 rounded-[var(--radius-card)] border border-line p-5 md:p-8 lg:grid-cols-[1fr_1.35fr]">
          <div>
            <span className="inline-block rounded-full bg-paper px-3 py-1 text-[0.85rem] font-semibold text-brand">{spiceNFire.label}</span>
            <H className="mt-4 text-[clamp(1.7rem,3vw,2.4rem)] font-extrabold">{spiceNFire.title}</H>
            <p className="kicker mt-1">{spiceNFire.kind}</p>
            <p className="mt-4 text-muted">{spiceNFire.text}</p>
            <ul className="mt-5 grid gap-2">
              {spiceNFire.points.map((p) => (
                <li key={p} className="flex gap-2.5"><Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-growth" />{p}</li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <a className="btn btn-brand" href={spiceNFire.demo} target="_blank" rel="noopener">Try the live demo</a>
              <a className="btn btn-ghost text-brand" href={spiceNFire.staff} target="_blank" rel="noopener">Staff sign-in</a>
            </div>
            {full && <DemoLogins />}
          </div>
          <DemoScreens />
        </article>

        <article className="mt-6 grid items-center gap-8 rounded-[var(--radius-card)] bg-paper p-5 md:grid-cols-[1fr_auto] md:p-8">
          <div>
            <span className="inline-block rounded-full bg-white px-3 py-1 text-[0.85rem] font-semibold text-growth-ink">{annam.label}</span>
            <H className="mt-4 text-[1.6rem] font-extrabold">{annam.title}</H>
            <p className="mt-3 max-w-[60ch] text-muted">{annam.text}</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {annam.points.map((p) => (
                <li key={p} className="rounded-full border border-line bg-white px-3 py-1 text-[0.9rem]">{p}</li>
              ))}
            </ul>
            <a className="btn btn-brand mt-6" href={annam.href} target="_blank" rel="noopener">View Annam&apos;s live menu</a>
          </div>
          <figure className="mx-auto w-40 text-center">
            <Image src={annam.qr} unoptimized alt="QR code that opens Annam Restaurant's live menu" width={160} height={160} className="rounded-xl bg-white p-2" />
            <figcaption className="mt-2 text-[0.85rem] text-muted">Scan to open the live menu</figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
}
