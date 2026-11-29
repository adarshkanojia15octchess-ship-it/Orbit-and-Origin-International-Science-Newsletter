import Link from "next/link";

export const metadata = { title: "Contact", description: "Contact ORBIT & ORIGIN for editorial feedback, corrections and research suggestions." };

const contactEmail = "adarshkanojia15octchess@gmail.com";

export default function ContactPage() {
  return (
    <main className="oo-small-page oo-contact-page">
      <section className="oo-small-hero">
        <span className="kicker">THE EDITORIAL DESK IS OPEN</span>
        <p className="oo-small-overline">GET IN TOUCH</p>
        <h1>Every great question<br /><em>starts somewhere.</em></h1>
        <p className="oo-small-lede">Conversations start with curiosity. For editorial feedback, corrections, research suggestions, image-credit questions or collaboration enquiries, contact the publication team.</p>
        <div className="oo-small-hero-meta"><span>ORBIT &amp; ORIGIN · CORRESPONDENCE</span><span>THOUGHTFUL NOTES WELCOME</span></div>
      </section>
      <section className="oo-contact-card">
        <div><span className="kicker">WRITE TO THE PUBLICATION</span><h2>Bring us a question.<br /><em>Bring us evidence.</em></h2><p>Please include source links for scientific corrections or research suggestions.</p></div>
        <a className="oo-contact-email" href={"mailto:" + contactEmail}><span>EMAIL THE EDITORIAL TEAM</span><strong>{contactEmail}</strong><b>↗</b></a>
      </section>
      <section className="oo-contact-foot"><span>01 / EDITORIAL FEEDBACK</span><span>02 / SCIENTIFIC CORRECTIONS</span><span>03 / RESEARCH SUGGESTIONS</span><span>04 / COLLABORATION ENQUIRIES</span></section>
      <div className="oo-small-back"><Link href="/about">Discover what we are building ↗</Link></div>
    </main>
  );
}
