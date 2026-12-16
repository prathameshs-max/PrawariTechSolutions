import PageHero from "@/components/sections/PageHero";
import { company } from "@/content/company";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Privacy policy",
  description: "How Prawari Tech Solutions handles enquiries and the data in the systems it builds.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" lead="Last updated: 16 December 2026" crumbs={[{ name: "Privacy policy", path: "/privacy" }]} />
      <section className="band bg-white">
        <div className="wrap prose-legal">
          <h2>Who we are</h2>
          <p>{company.name} (&quot;we&quot;) builds software and automation for businesses. Contact: {company.email}, {company.people[0].phoneDisplay}.</p>
          <h2>What we collect on this website</h2>
          <p>Only what you choose to send us. If you use the enquiry form, we receive your name, company, email, phone number, industry, the service you&apos;re interested in and your message. If you contact us on WhatsApp, by phone or by email, we receive what you send there. This website does not use advertising cookies.</p>
          <h2>Visitor statistics</h2>
          <p>We use Google Analytics, loaded through Google Tag Manager, to count visits and see which pages and buttons are used, for example when someone taps WhatsApp or sends the form. It sets cookies, and Google receives technical details such as your browser, device, approximate location and the pages you view. It does not receive what you type into the form. You can block these cookies in your browser settings or with Google&apos;s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener">Analytics opt-out add-on</a>.</p>
          <h2>How enquiries are stored</h2>
          <p>Form enquiries are stored in a secure database and a copy is emailed to us, using service providers that process the data only on our behalf. We keep an enquiry only as long as we need it to reply and follow up, and we delete it sooner if you ask.</p>
          <h2>How we use your enquiry</h2>
          <p>To reply to you, give a demo and send a quote. We don&apos;t add you to marketing lists without your consent.</p>
          <h2>Data in the systems we build</h2>
          <p>Data entered into a client&apos;s system (orders, menus, stock, customer or patient records) belongs to that client. We process it only to provide and support the service, protect it with logins and backups, and do not sell or share it. Clients can request an export or deletion at any time.</p>
          <h2>Your rights</h2>
          <p>You can ask us to show, correct or delete the personal data we hold about you, in line with India&apos;s Digital Personal Data Protection Act, 2023. Write to {company.email}.</p>
        </div>
      </section>
    </>
  );
}
