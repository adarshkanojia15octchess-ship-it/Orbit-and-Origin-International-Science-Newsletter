import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/lib/types";
import { isPublishedStorageAsset } from "@/src/editorial/asset-url";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Special Issues",
  description: "Occasional, visually expansive science editions from ORBIT & ORIGIN.",
};

const cosmicCliffsImage = "https://cdn.esawebb.org/archives/images/wallpaper4/weic2205a.jpg";
const cosmicCliffsSource = "https://esawebb.org/images/weic2205a/";
const cosmicCliffsCredit = "NASA, ESA, CSA, STScI";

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
  } catch (error) {
    console.error("[Special Issues] Could not load published editions.", error);
    available = false;
  }

  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";

  return (
    <main className="oo-special-v2">
      <section className="oo-special-v2-hero" aria-labelledby="oo-special-v2-title">
        <div className="oo-special-v2-image" aria-hidden="true">
          {/* Official ESA/Webb Cosmic Cliffs image; slow cinematic camera drift is CSS-only. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cosmicCliffsImage} alt="" fetchPriority="high" />
          <span className="oo-special-v2-image-shade" />
          <span className="oo-special-v2-image-grain" />
          <span className="oo-special-v2-orbit oo-special-v2-orbit-one" />
          <span className="oo-special-v2-orbit oo-special-v2-orbit-two" />
          <span className="oo-special-v2-star oo-special-v2-star-one" />
          <span className="oo-special-v2-star oo-special-v2-star-two" />
          <span className="oo-special-v2-star oo-special-v2-star-three" />
        </div>

        <div className="oo-special-v2-topline">
          <span>ORBIT <i>&amp;</i> ORIGIN <b>/</b> SPECIAL ISSUES</span>
          <span>OCCASIONAL EDITIONS <b>·</b> INDEPENDENT SERIES</span>
        </div>

        <div className="oo-special-v2-hero-main">
          <div className="oo-special-v2-hero-copy">
            <span className="oo-special-v2-eyebrow"><i /> A DIFFERENT SCALE OF STORYTELLING</span>
            <p className="oo-special-v2-edition-mark">THE OCCASIONAL COLLECTION <span>—</span> 01 / ∞</p>
            <h1 id="oo-special-v2-title">Beyond<br /><em>the ordinary.</em></h1>
            <p className="oo-special-v2-deck">
              Standalone science editions for subjects that deserve a wider canvas.
              More room for the evidence, the imagery and the questions that keep unfolding.
            </p>
            <div className="oo-special-v2-hero-actions">
              <a className="oo-special-v2-primary" href="#oo-special-v2-collection">Enter the collection <span aria-hidden="true">↓</span></a>
              <Link className="oo-special-v2-text-link" href="/issues">Explore regular issues <span aria-hidden="true">↗</span></Link>
            </div>
          </div>

          <div className="oo-special-v2-side-index" aria-hidden="true">
            <span>NOT ON A FIXED SCHEDULE</span>
            <div className="oo-special-v2-index-orbit"><i /><b /><span /></div>
            <strong>DEPTH<br />WITHOUT<br />A DEADLINE.</strong>
          </div>
        </div>

        <div className="oo-special-v2-hero-bottom">
          <span><i>01</i> — AN OCCASIONAL SERIES BY ORBIT &amp; ORIGIN</span>
          <a href={cosmicCliffsSource} target="_blank" rel="noopener noreferrer">
            COSMIC CLIFFS · {cosmicCliffsCredit} <span aria-hidden="true">↗</span>
          </a>
          <span>OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</span>
        </div>
      </section>

      <section className="oo-special-v2-manifesto" aria-labelledby="oo-special-v2-manifesto-title">
        <div className="oo-special-v2-manifesto-label">
          <span>THE FORMAT</span>
          <i />
          <span>NOT A FIXED SERIES</span>
        </div>
        <div className="oo-special-v2-manifesto-copy">
          <span className="oo-special-v2-kicker">A SUBJECT WITH ROOM TO BREATHE</span>
          <h2 id="oo-special-v2-manifesto-title">Some ideas need<br /><em>their own edition.</em></h2>
          <p>
            Special Issues sit alongside the regular publishing cycle, not inside its timetable.
            Each is an independent edition shaped around one subject: built for deeper context,
            deliberate visual storytelling and a clear trail back to the science.
          </p>
        </div>
        <div className="oo-special-v2-manifesto-aside">
          <div><strong>01</strong><span>ONE SUBJECT<br />AT A TIME</span></div>
          <div><strong>∞</strong><span>ROOM FOR<br />THE BIG QUESTIONS</span></div>
        </div>
      </section>

      <section className="oo-special-v2-collection" id="oo-special-v2-collection" aria-labelledby="oo-special-v2-collection-title">
        <div className="oo-special-v2-collection-head">
          <div>
            <span className="oo-special-v2-kicker">THE INDEPENDENT EDITION SERIES</span>
            <h2 id="oo-special-v2-collection-title">Special Issues<span>.</span></h2>
          </div>
          <p>
            A collection that grows when an idea is ready—not because a calendar says it must.
            Every published edition will have its own place here.
          </p>
        </div>

        {!available ? (
          <div className="oo-special-v2-empty oo-special-v2-empty-error" role="status">
            <span className="oo-special-v2-empty-symbol">!</span>
            <div><span className="oo-special-v2-kicker">COLLECTION CONNECTION</span><h3>The collection is taking a moment.</h3><p>Published editions could not be loaded just now. Check the connection and try again.</p><Link className="oo-special-v2-error-retry" href="/special-issues">Retry collection ↻</Link></div>
          </div>
        ) : editions.length === 0 ? (
          <div className="oo-special-v2-first">
            <div className="oo-special-v2-first-art" aria-hidden="true">
              <div className="oo-special-v2-first-nebula" />
              <div className="oo-special-v2-first-orbit oo-special-v2-first-orbit-a" />
              <div className="oo-special-v2-first-orbit oo-special-v2-first-orbit-b" />
              <span className="oo-special-v2-first-star" />
              <span className="oo-special-v2-first-mark">01</span>
              <span className="oo-special-v2-first-caption">THE FIRST CANVAS</span>
            </div>
            <div className="oo-special-v2-first-copy">
              <span className="oo-special-v2-kicker">THE FIRST EDITION · A NEW CANVAS</span>
              <h3>One remarkable subject.<br /><em>A world of detail.</em></h3>
              <p>
                The collection is intentionally quiet until its first edition is ready.
                No filler entries and no placeholder calendar—just a dedicated space for the
                next subject worth exploring at full depth.
              </p>
              <Link href="/subscribe">Stay close to the next release <span aria-hidden="true">↗</span></Link>
            </div>
            <span className="oo-special-v2-first-index" aria-hidden="true">A DIFFERENT KIND OF EDITION</span>
          </div>
        ) : (
          <div className="oo-special-v2-grid">
            {editions.map((edition, index) => {
              const cover = edition.cover_image_url && isPublishedStorageAsset(edition.cover_image_url, projectUrl)
                ? edition.cover_image_url : null;
              return (
                <article className="oo-special-v2-card" key={edition.id}>
                  <Link className="oo-special-v2-card-art" href={"/reader/" + edition.id} aria-label={"Read Special Issue: " + edition.title}>
                    {cover ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={cover} alt={"Cover of " + edition.title} loading="lazy" />
                    ) : (
                      <span className="oo-special-v2-card-fallback"><b>ORBIT <i>&amp;</i> ORIGIN</b><strong>{String(index + 1).padStart(2, "0")}</strong><small>SPECIAL ISSUE</small></span>
                    )}
                    <span className="oo-special-v2-card-label">SPECIAL ISSUE <i>·</i> {String(index + 1).padStart(2, "0")}</span>
                    <span className="oo-special-v2-card-arrow" aria-hidden="true">↗</span>
                  </Link>
                  <div className="oo-special-v2-card-copy">
                    <time dateTime={edition.publication_date}>{dateLabel(edition.publication_date)}</time>
                    <h3><Link href={"/reader/" + edition.id}>{edition.title}</Link></h3>
                    <p>{edition.description}</p>
                    <Link className="oo-special-v2-card-read" href={"/reader/" + edition.id}>OPEN THIS EDITION <span aria-hidden="true">→</span></Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <section className="oo-special-v2-regular-link">
        <div>
          <span className="oo-special-v2-kicker">THE REGULAR PUBLISHING CYCLE</span>
          <h2>Curiosity goes<br /><em>further.</em></h2>
          <p>Explore the regular issue archive for the latest editions and the full publishing record.</p>
          <Link href="/issues">Go to the issue archive <span aria-hidden="true">↗</span></Link>
        </div>
        <span className="oo-special-v2-regular-art" aria-hidden="true">
          <i /><b /><em />
        </span>
        <span className="oo-special-v2-regular-index" aria-hidden="true">O&amp;O / 02</span>
      </section>
    </main>
  );
}
