import Link from "next/link";

export const metadata = {
  title: "Privacy Policy",
  description: "A plain-language explanation of reader data, newsletter subscriptions, cookies and privacy at ORBIT & ORIGIN.",
};

const questions = [
  {
    number:"01", question:"What information do you collect?",
    answer:"For a newsletter request, the form asks for your email address, an optional first name and your consent to receive editions. The subscription system also records the subscription status and relevant timestamps, such as when consent was given, when an address was confirmed and, if applicable, when it was unsubscribed. Confirmation and unsubscribe tokens are stored as hashes rather than as reusable plain-text tokens."
  },
  {
    number:"02", question:"Why do you need this information?",
    answer:"The email address is needed to send a confirmation request and, after confirmation, publication emails. The optional first name can be used to personalise the confirmation message. Consent and status records help the publication respect the choice you made and avoid sending campaign mail to addresses that are pending, unsubscribed or bounced."
  },
  {
    number:"03", question:"How does subscription confirmation work?",
    answer:"ORBIT & ORIGIN uses double opt-in. After you submit the form, the system sends a confirmation email. The address is not activated until you open the confirmation page and press its confirmation button. The confirmation token expires after 24 hours. Simply opening the link does not activate the subscription; this prevents automated email-security scanners from confirming on your behalf."
  },
  {
    number:"04", question:"Can I unsubscribe?",
    answer:"Yes. Use the unsubscribe link included with publication emails and confirm the request when prompted. The endpoint also supports a one-click unsubscribe POST for compatible email clients. An unsubscribe changes the subscription status and queued or in-progress campaign deliveries for that address are suppressed. The unsubscribe record helps the system honour your choice."
  },
  {
    number:"05", question:"Who processes information for the site?",
    answer:"The application is hosted on Vercel. Supabase provides the database, authentication and storage services used by the application. Resend is integrated for subscription confirmation and email delivery when the required production configuration is enabled. Each provider has its own privacy and retention terms; this page does not claim to set or override those providers' policies."
  },
  {
    number:"06", question:"Do you use cookies or advertising trackers?",
    answer:"Supabase's server-side authentication integration can use cookies to maintain a reader or administrator sign-in session. These are functional session mechanisms. A dedicated Google Analytics tag, Meta advertising pixel or similar advertising-tracking integration was not found in the current application source. Vercel and other infrastructure providers may still process technical request and security logs as part of operating the service; their exact contents and retention are governed by their own settings and terms."
  },
  {
    number:"07", question:"Is my email address shared with science-data providers?",
    answer:"The Science Observatory retrieves public scientific material from providers such as NASA, ESA, JPL, USGS, arXiv and Crossref through server-side routes. Those data requests do not require your newsletter email address. If you choose to open an external source link, that visit is handled by the external publisher under its own privacy terms."
  },
  {
    number:"08", question:"How is subscriber information protected?",
    answer:"Subscriber, campaign and delivery tables are protected by database row-level security and are not exposed to anonymous browser clients. Server-side service access is used for subscription operations. Confirmation and unsubscribe tokens are hashed before they are stored. The subscription endpoint applies a rate limit using a keyed hash derived from the request IP address at the hosting edge; the route stores the hash key in the rate-limit table rather than the raw address. These controls reduce risk but cannot guarantee that any online service is completely secure."
  },
  {
    number:"09", question:"How long is information kept?",
    answer:"The application records subscription and delivery events, but the current project does not define a published, automatic deletion period for subscriber records, provider logs or all operational records. Pending confirmation links expire after 24 hours. Unsubscribed status is retained by the subscription system so the address is not treated as an active recipient. Exact retention periods for Vercel, Supabase and Resend are determined by the relevant provider configuration and terms; we will not invent a duration that has not been verified."
  },
  {
    number:"10", question:"Can I ask to see, correct or delete my information?",
    answer:"Yes. Contact the publication team using the email address on the Contact page. Tell us the address associated with the request and whether you are asking for access, correction or deletion. We may need to verify that you control the address before acting. Do not send passwords, confirmation tokens or other secret credentials by email."
  },
  {
    number:"11", question:"What happens if I follow an external link or buy the book?",
    answer:"Links to NASA, ESA, research archives, publishers and the Tapestry of Worlds book listing lead to services outside this website. Those services may collect information under their own policies. ORBIT & ORIGIN does not receive your payment-card or checkout details when you use an external book-store checkout."
  },
  {
    number:"12", question:"Who can I contact with a privacy question?",
    answer:"Write to the editorial team at adarshkanojia15octchess@gmail.com. We welcome questions about the information collected by the site, subscription preferences and requests concerning personal data."
  },
];

export default function PrivacyPage() {
  return (
    <main className="oo-privacy-page oo-small-page">
      <section className="oo-privacy-hero">
        <span className="kicker">READER PRIVACY · A PLAIN-LANGUAGE GUIDE</span>
        <p className="oo-small-overline">YOUR DATA, CLEARLY EXPLAINED</p>
        <h1>Curiosity should be open.<br/><em>Privacy should be clear.</em></h1>
        <p className="oo-small-lede">This page explains what the current ORBIT &amp; ORIGIN application does with information you provide, how subscription choices work and where third-party services are involved.</p>
        <div className="oo-privacy-summary"><span>12 QUESTIONS ANSWERED</span><span>LAST REVIEWED · 29 NOVEMBER 2026</span></div>
      </section>
      <nav className="oo-privacy-index" aria-label="Privacy topics">
        {questions.map(q=><a href={"#privacy-"+q.number} key={q.number}><span>{q.number}</span>{q.question}</a>)}
      </nav>
      <section className="oo-privacy-questions" aria-label="Privacy questions and answers">
        {questions.map(q=><article className="oo-privacy-answer" id={"privacy-"+q.number} key={q.number}>
          <span>{q.number}</span><div><h2>{q.question}</h2><p>{q.answer}</p></div><a href="#privacy-top" aria-label="Back to the top">↑</a>
        </article>)}
      </section>
      <section className="oo-privacy-contact" id="privacy-top">
        <span className="kicker">STILL HAVE A QUESTION?</span>
        <h2>Ask us directly.<br/><em>We will take it seriously.</em></h2>
        <p>For privacy requests, access or correction enquiries, contact the publication team.</p>
        <a href="mailto:adarshkanojia15octchess@gmail.com">adarshkanojia15octchess@gmail.com ↗</a>
        <small>This page describes the application&apos;s current code paths. Provider-side log retention, formal deletion schedules and production settings must be checked against the active Vercel, Supabase and Resend accounts; no unverified retention promise is made here.</small>
      </section>
      <div className="oo-small-back"><Link href="/contact">Contact the editorial team ↗</Link></div>
    </main>
  );
}
