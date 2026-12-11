import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/lib/types";
import { isPublishedStorageAsset } from "@/src/editorial/asset-url";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Special Issues",
  description: "Occasional, deeply visual ORBIT & ORIGIN editions for subjects that deserve a longer horizon.",
};

const nebulaImage = "https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia09/pia09109/PIA09109.jpg?crop=faces%2Cfocalpoint&fit=clip&h=2571&w=2394";
const nebulaCredit = "NASA/JPL-Caltech/STScI/Institut d’Astrophysique Spatiale";

function dateLabel(value: string) {
  return new Date(value + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

export default async function SpecialIssuesPage() {
  let editions: Issue[] = [];
  let available = true;

  try {
    const db = await createClient();
    const { data, error } = await db.from("issues").select("*")
      .eq("status", "published")
      .eq("edition_type", "special")
      .order("publication_date", { ascending: false })
      .order("issue_number", { ascending: false });
    if (error) throw error;
    editions = (data || []) as Issue[];
  } catch {
    available = false;
  }

  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

  return (
    <main className="oo-special-page">
      <section className="oo-special-hero" aria-labelledby="special-title">
        <div className="oo-special-hero-art" aria-hidden="true">
          {/* Real NASA/ESA/STScI nebula imagery; the animated slow zoom is CSS-only. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={nebulaImage} alt="" fetchPriority="high" />
          <span className="oo-special-hero-stars" />
          <span className="oo-special-hero-vignette" />
          <span className="oo-special-hero-orbit oo-special-hero-orbit-a" />
          <span className="oo-special-hero-orbit oo-special-hero-orbit-b" />
        </div>
        <div className="oo-special-hero-topline">
          <span>ORBIT &amp; ORIGIN · OCCASIONAL EDITIONS</span>
          <span>AN EXPANDED VIEW OF DISCOVERY</span>
        </div>
        <div className="oo-special-hero-content">
          <div className="oo-special-hero-copy">
            <span className="oo-special-kicker"><i /> A DIFFERENT KIND OF EDITION</span>
            <p className="oo-special-index">THE SPECIAL ISSUES COLLECTION <span>·</span> 01 / INDEPENDENT SERIES</p>
            <h1 id="special-title">Some subjects<br />deserve <em>their own universe.</em></h1>
            <p className="oo-special-deck">
              Occasional, deeply visual editions for ideas that deserve more room:
              a wider canvas, a longer journey, and the time to explore the evidence
              from more than one angle.
            </p>
            <div className="oo-special-actions">
              <a className="oo-special-primary" href="#special-collection">Explore the collection <span aria-hidden="true">↓</span></a>
              <Link className="oo-special-secondary" href="/issues">Visit the regular issue archive <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
          <aside className="oo-special-hero-aside" aria-label="Special Issues publication approach">
            <span className="oo-special-aside-rule" />
            <span>NOT ON A FIXED SCHEDULE.</span>
            <span>NOT ANOTHER NEWS ROUND-UP.</span>
            <strong>AN EDITION<br />WITH ROOM<br />TO BREATHE.</strong>
          </aside>
        </div>
        <div className="oo-special-hero-foot">
          <span>01 <i>—</i> WHEN A SUBJECT CALLS FOR MORE</span>
          <span className="oo-special-image-credit">EAGLE NEBULA · PILLARS OF CREATION · {nebulaCredit}
            <a href="https://science.nasa.gov/photojournal/unwrapping-the-pillars/" target="_blank" rel="noopener noreferrer">View image source ↗</a>
          </span>
          <span>OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</span>
        </div>
      </section>

      <section className="oo-special-manifesto" aria-labelledby="special-manifesto-title">
        <div className="oo-special-manifesto-index">
          <span>THE IDEA</span><span>NOT MORE.</span><span>MORE DEPTH.</span>
        </div>
        <div className="oo-special-manifesto-copy">
          <span className="oo-eyebrow">A ROOMIER FORM OF SCIENCE STORYTELLING</span>
          <h2 id="special-manifesto-title">A subject. A world of detail.<br /><em>An edition of its own.</em></h2>
          <p>
            Special Issues are independent, occasional publications within ORBIT &amp; ORIGIN.
            They are not tied to the regular release cycle. Each one is shaped around a subject
            that benefits from sustained attention, original visual direction, careful sourcing
            and a coherent journey from the opening page to the final frame.
          </p>
        </div>
      </section>

      <section className="oo-special-collection" id="special-collection" aria-labelledby="special-collection-title">
        <div className="oo-special-section-head">
          <div>
            <span className="oo-eyebrow">THE COLLECTION · PUBLISHED EDITIONS</span>
            <h2 id="special-collection-title">The Special Issues.</h2>
          </div>
          <p>Published editions appear here after they have passed review and been released from the private editorial workspace.</p>
        </div>
        {!available ? (
          <div className="oo-special-empty" role="status">
            <span className="oo-eyebrow">THE COLLECTION IS BEING PREPARED</span>
            <h3>The archive is almost ready.</h3>
            <p>The Special Issues collection is being connected to the publication library. Please return shortly.</p>
          </div>
        ) : editions.length === 0 ? (
          <div className="oo-special-first-edition">
            <div className="oo-special-first-orbit" aria-hidden="true"><span /><i /><b /></div>
            <div className="oo-special-first-copy">
              <span className="oo-eyebrow">THE FIRST SPECIAL ISSUE · IN PREPARATION</span>
              <h3>The next subject will set the scale.</h3>
              <p>There is no fixed calendar and no need to fill one. The collection opens when the first Special Issue is ready to be shared.</p>
              <Link href="/subscribe">Stay close to the next release <span aria-hidden="true">↗</span></Link>
            </div>
          </div>
        ) : (
          <div className="oo-special-grid">
            {editions.map((edition, index) => {
              const cover = edition.cover_image_url && isPublishedStorageAsset(edition.cover_image_url, projectUrl)
                ? edition.cover_image_url : null;
              return (
                <article className="oo-special-card" key={edition.id}>
                  <Link className="oo-special-card-art" href={"/reader/" + edition.id} aria-label={"Read Special Issue: " + edition.title}>
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cover} alt={"Cover of " + edition.title} loading="lazy" />
                    ) : (
                      <span className="oo-special-card-placeholder"><b>ORBIT <i>&amp;</i> ORIGIN</b><strong>{String(index + 1).padStart(2, "0")}</strong><small>SPECIAL ISSUE</small></span>
                    )}
                    <span className="oo-special-card-number">SPECIAL ISSUE <i>·</i> {String(index + 1).padStart(2, "0")}</span>
                    <span className="oo-special-card-arrow" aria-hidden="true">↗</span>
                  </Link>
                  <div className="oo-special-card-copy">
                    <span>{dateLabel(edition.publication_date)}</span>
                    <h3><Link href={"/reader/" + edition.id}>{edition.title}</Link></h3>
                    <p>{edition.description}</p>
                    <Link className="oo-special-read" href={"/reader/" + edition.id}>Enter this edition <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="oo-special-principles" aria-label="Editorial approach">
        <article><span>01 / VISUAL INTENT</span><h3>Designed as an edition.</h3><p>Visual storytelling is part of the structure, not decoration added at the end.</p></article>
        <article><span>02 / ROOM TO EXPLORE</span><h3>Depth over frequency.</h3><p>Each release is occasional by design, with space for context and careful explanation.</p></article>
        <article><span>03 / THE EVIDENCE</span><h3>Wonder, with a record.</h3><p>Scientific sources, uncertainty and the limits of what is known remain visible.</p></article>
      </section>
    </main>
  );
}
