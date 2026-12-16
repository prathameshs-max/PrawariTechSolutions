import Link from "next/link";

export default function NotFound() {
  return (
    <section className="band bg-white">
      <div className="wrap max-w-2xl">
        <h1 className="text-[clamp(2.2rem,5vw,3.5rem)] font-extrabold">This page doesn&apos;t exist</h1>
        <p className="mt-4 text-muted">The address may have changed. Start from the home page or see our services.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-brand">Go to the home page</Link>
          <Link href="/services" className="btn btn-ghost text-brand">See our services</Link>
        </div>
      </div>
    </section>
  );
}
