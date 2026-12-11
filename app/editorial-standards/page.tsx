import Link from "next/link";

export const metadata = { title: "Editorial Standards", description: "How ORBIT & ORIGIN researches, verifies and communicates science." };

const standards = [
  ["01","Research and sourcing","Scientific reporting should link to original papers, institutional releases or primary datasets wherever practical. Secondary sources may provide context but should not replace the original evidence for important claims."],
  ["02","Accuracy and uncertainty","We distinguish peer-reviewed results, preprints, observational evidence, theoretical proposals and speculation. Estimates, limitations and disagreements should be described honestly."],
  ["03","Images and attribution","Images must have a documented source, usage basis and credit. Scientific visualisations should be identified as illustrations when they are not direct observations or data products."],
  ["04","Corrections","Material errors should be corrected transparently. Significant corrections should identify what changed and when."],
  ["05","Independence","Editorial decisions should be guided by scientific relevance and reader value, not undisclosed sponsorship or sensational claims."]
];

export default function EditorialStandardsPage() {
  return (
    <main className="oo-small-page oo-standards-page">
      <section className="oo-small-hero">
        <span className="kicker">THE PRINCIPLES BEHIND EVERY PAGE · 01—05</span>
        <p className="oo-small-overline">HOW WE WORK</p>
        <h1>Wonder deserves<br /><em>an honest standard.</em></h1>
        <p className="oo-small-lede">Trust is earned through transparent sourcing, accurate language and a clear separation between established findings and emerging hypotheses.</p>
        <div className="oo-small-hero-meta"><span>EDITORIAL CHARTER</span><span>OPEN · TRACEABLE · ACCOUNTABLE</span></div>
      </section>
      <section className="oo-small-chapters" aria-label="Editorial standards">
        {standards.map(([number,title,body]) => <article className="oo-small-chapter" key={number}><span>{number}</span><div><h2>{title}</h2><p>{body}</p></div><i aria-hidden="true">↗</i></article>)}
      </section>
      <section className="oo-small-closing"><span className="kicker">THE PROMISE</span><h2>Accuracy before<br /><em>sensationalism.</em></h2><p>Read our work with curiosity. Question it with care. Help us make it better.</p><Link href="/contact">Send editorial feedback ↗</Link></section>
    </main>
  );
}
