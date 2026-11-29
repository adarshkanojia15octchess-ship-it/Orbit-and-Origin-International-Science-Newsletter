import Link from "next/link";

export const metadata = { title: "Privacy Policy", description: "Information about reader privacy and subscription data at ORBIT & ORIGIN." };

const practices = [
  ["01","Newsletter subscriptions","If you subscribe, the publication will use your email address and optional first name to send editions and subscription-related messages. A confirmation step should be completed before marketing or newsletter delivery begins."],
  ["02","Unsubscribing","Every newsletter should provide a clear unsubscribe link. Unsubscribing should stop future campaign delivery while retaining only the minimum record needed to honour that request."],
  ["03","Service providers","The planned platform uses Supabase for database and storage services and Resend for email delivery. Provider processing and retention details must be linked here after production configuration."],
  ["04","Data requests","For questions about subscription data, use the contact details on the Contact page."]
];

export default function PrivacyPage() {
  return (
    <main className="oo-small-page oo-privacy-page">
      <section className="oo-small-hero">
        <span className="kicker">A CLEAR VIEW OF READER DATA</span>
        <p className="oo-small-overline">READER PRIVACY</p>
        <h1>Your curiosity<br /><em>is yours.</em></h1>
        <p className="oo-small-lede">This page describes the intended privacy practices for ORBIT &amp; ORIGIN. It must be reviewed and updated with the actual hosting, analytics and email-provider details before public launch.</p>
        <div className="oo-small-hero-meta"><span>PRIVACY NOTE</span><span>LAST REVIEWED · 07 NOVEMBER 2026</span></div>
      </section>
      <section className="oo-small-chapters" aria-label="Privacy practices">
        {practices.map(([number,title,body]) => <article className="oo-small-chapter" key={number}><span>{number}</span><div><h2>{title}</h2><p>{body}</p></div><i aria-hidden="true">↗</i></article>)}
      </section>
      <section className="oo-privacy-note"><span className="kicker">TRANSPARENCY IN PROGRESS</span><p>The platform currently identifies Supabase for database and storage services and Resend for email delivery. Processing and retention details remain to be completed after production configuration.</p><Link href="/contact">Ask a privacy question ↗</Link></section>
    </main>
  );
}
