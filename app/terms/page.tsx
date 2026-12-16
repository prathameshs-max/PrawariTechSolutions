import PageHero from "@/components/sections/PageHero";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Terms and conditions",
  description: "Terms of use for the Prawari Tech Solutions website and its live demos.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <>
      <PageHero title="Terms and conditions" lead="Last updated: 30 November 2026" crumbs={[{ name: "Terms and conditions", path: "/terms" }]} />
      <section className="band bg-white">
        <div className="wrap prose-legal">
          <h2>Website</h2>
          <p>The information on this website describes our services in general. Exact scope, timelines, prices and support are agreed in writing for each client.</p>
          <h2>Demo accounts</h2>
          <p>The live demos use sample data that may be reset at any time. Please do not enter real personal or payment details in a demo.</p>
          <h2>Client projects</h2>
          <p>Each project is governed by its own written proposal or agreement, which takes precedence over these terms.</p>
          <h2>Contact</h2>
          <p>{company.email} · {company.people[0].phoneDisplay}</p>
        </div>
      </section>
    </>
  );
}
