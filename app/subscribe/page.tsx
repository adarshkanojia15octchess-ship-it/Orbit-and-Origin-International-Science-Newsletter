import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Subscribe",
  description: "Receive new ORBIT & ORIGIN editions and carefully selected science stories, with source-led context and no unnecessary noise.",
};

const messages: Record<string, string> = {
  "check-email": "Check your inbox for a confirmation link. Your subscription becomes active only after you confirm.",
  confirmed: "Your email address is confirmed. You are now subscribed to future editions.",
  requested: "If this address can be subscribed, instructions will be sent to it.",
  "not-configured": "Subscriptions are temporarily unavailable because the email service has not been configured.",
  "email-error": "We could not send the confirmation email. Please try again later.",
  "rate-limited": "Too many attempts. Please wait before trying again.",
  "invalid-token": "That confirmation link is invalid or expired. Request a fresh subscription.",
  invalid: "Please enter a valid email address and accept the subscription consent.",
  error: "We could not process your request. Please try again later.",
};

const errorStatuses = new Set(["not-configured", "email-error", "rate-limited", "invalid-token", "invalid", "error"]);

async function getSignedInReaderEmail() {
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    return error ? "" : data.user?.email || "";
  } catch {
    // The newsletter remains available to public visitors without reader sessions.
    return "";
  }
}

export default async function SubscribePage({ searchParams }: { searchParams: Promise<{ status?: string }> }) {
  const [{ status }, readerEmail] = await Promise.all([searchParams, getSignedInReaderEmail()]);
  const message = status ? messages[status] || "Your request has been received." : null;

  return (
    <main className="oo-subscribe-page">
      <div className="oo-subscribe-layout">
        <section className="oo-subscribe-story" aria-labelledby="subscribe-story-title">
          <div className="oo-subscribe-story-top">
            <span>ORBIT <i>&amp;</i> ORIGIN</span>
            <span>THE READERSHIP · 01 / 01</span>
          </div>
          <div className="oo-subscribe-cosmos" aria-hidden="true">
            <span className="oo-subscribe-orbit oo-subscribe-orbit-one" />
            <span className="oo-subscribe-orbit oo-subscribe-orbit-two" />
            <span className="oo-subscribe-orbit oo-subscribe-orbit-three" />
            <span className="oo-subscribe-planet" />
            <span className="oo-subscribe-satellite" />
            <span className="oo-subscribe-cosmos-star oo-subscribe-star-one">✦</span>
            <span className="oo-subscribe-cosmos-star oo-subscribe-star-two">✧</span>
            <span className="oo-subscribe-cosmos-star oo-subscribe-star-three">·</span>
          </div>
          <div className="oo-subscribe-story-copy">
            <span className="oo-subscribe-kicker"><span /> A LETTER FROM THE UNIVERSE</span>
            <h1 id="subscribe-story-title">A little closer<br />to the cosmos.<br /><em>One edition at a time.</em></h1>
            <p>A thoughtful dispatch for people who look up, look closer and want to understand what the evidence is telling us.</p>
          </div>
          <div className="oo-subscribe-story-foot">
            <span>OPEN TO CURIOSITY.</span>
            <span>COMMITTED TO EVIDENCE.</span>
            <span>ORIGINAL ORBITAL ILLUSTRATION</span>
          </div>
        </section>

        <section className="oo-subscribe-panel" aria-labelledby="subscribe-title">
          <div className="oo-subscribe-panel-heading">
            <span className="kicker">THE ORBIT &amp; ORIGIN DISPATCH</span>
            <h2 id="subscribe-title">Stay curious.<br /><em>Keep looking up.</em></h2>
            <p>Receive new editions and carefully selected scientific stories, delivered with the same care that goes into every issue.</p>
          </div>
          <div className="oo-subscribe-account-context" aria-label="Reader account and email subscription information">
            <span>{readerEmail ? "READER PROFILE RECOGNISED" : "READER PROFILE OPTIONAL"}</span>
            <p>{readerEmail
              ? <>Signed in as <strong>{readerEmail}</strong>. This address is prefilled for convenience; you may change it.</>
              : <>You can subscribe without creating a reader account. Already have a profile? <Link href="/account">Sign in or create one ↗</Link></>}</p>
            <small>Reader sign-in and email editions are separate. We send a confirmation email after you give consent; email editions begin only after you confirm the link.</small>
          </div>
          <div className="oo-subscribe-includes" aria-label="What the dispatch includes">
            <div><span>01</span><strong>New editions</strong><small>Read each issue as it arrives.</small></div>
            <div><span>02</span><strong>Science in context</strong><small>Discoveries, explained with care.</small></div>
            <div><span>03</span><strong>Useful links</strong><small>Follow the evidence to its sources.</small></div>
          </div>
          {message && (
            <div className={"oo-subscribe-status" + (status && errorStatuses.has(status) ? " is-error" : " is-notice")} role="status" aria-live="polite">
              <span>{status && errorStatuses.has(status) ? "A NOTE ABOUT YOUR REQUEST" : "YOUR SUBSCRIPTION UPDATE"}</span>
              <p>{message}</p>
            </div>
          )}
          <form className="oo-subscribe-form" action="/api/subscribe" method="post">
            <label className="oo-subscribe-field">
              <span>Email address <b>REQUIRED</b></span>
              <input type="email" name="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" defaultValue={readerEmail} />
            </label>
            <label className="oo-subscribe-field">
              <span>First name <small>OPTIONAL</small></span>
              <input type="text" name="first_name" maxLength={80} autoComplete="given-name" placeholder="What should we call you?" />
            </label>
            <div className="oo-subscribe-honeypot" aria-hidden="true">
              <label>Leave this field empty<input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
            </div>
            <label className="oo-subscribe-consent">
              <input type="checkbox" name="consent" value="yes" required />
              <span>I agree to receive ORBIT &amp; ORIGIN email editions and understand I can unsubscribe at any time. Please read the <Link href="/privacy">privacy policy</Link>.</span>
            </label>
            <button className="oo-subscribe-submit" type="submit">Request subscription <span aria-hidden="true">↗</span></button>
            <p className="oo-subscribe-form-note">One confirmation email first. Your subscription becomes active only after you confirm.</p>
          </form>
          <div className="oo-subscribe-panel-foot">
            <Link href="/">← Back to the publication</Link>
            <span>THOUGHTFUL SCIENCE. NO NOISE.</span>
          </div>
        </section>
      </div>
    </main>
  );
}
