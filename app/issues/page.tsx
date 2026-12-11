import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/lib/types";
import { isPublishedStorageAsset } from "@/src/editorial/asset-url";
import ReaderRoadmap from "@/components/reader-roadmap";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Issue Archive",
  description: "Explore the published science and astronomy editions of ORBIT & ORIGIN.",
};

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const departments = [
  { value: "tapestry-of-worlds", label: "Tapestry of Worlds" },
  { value: "frontier-tech", label: "Frontier Tech" },
  { value: "universal-record", label: "The Universal Record" },
];

function dateLabel(value: string) {
  return new Date(value + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

function EditionCover({ issue, projectUrl, featured = false }: {
  issue: Issue;
  projectUrl: string;
  featured?: boolean;
}) {
  const cover = issue.cover_image_url && isPublishedStorageAsset(issue.cover_image_url, projectUrl)
    ? issue.cover_image_url : null;

  return (
    <Link
      href={"/reader/" + issue.id}
      className={featured ? "oo-issues-feature-art-link" : "oo-issues-card-art-link"}
      aria-label={"Read " + issue.title}
    >
      {cover ? (
        <>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={cover} alt={"Cover of " + issue.title} loading={featured ? "eager" : "lazy"} />
        </>
      ) : (
        <span className="oo-issues-cover-art-fallback">
          <span className="oo-issues-cover-brand">ORBIT <i>&amp;</i> ORIGIN</span>
          <span className="oo-issues-cover-number">{String(issue.issue_number).padStart(3, "0")}</span>
          <span className="oo-issues-cover-bottom">OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</span>
        </span>
      )}
      <span className="oo-issues-cover-corner">DIGITAL EDITION <i>↗</i></span>
    </Link>
  );
}

function DepartmentTags({ values }: { values: string[] }) {
  return (
    <div className="oo-issues-tags">
      {values?.map((value) => (
        <span key={value}>{departments.find((item) => item.value === value)?.label || value}</span>
      ))}
    </div>
  );
}

export default async function IssuesPage({ searchParams }: { searchParams: SearchParams }) {
  const params = await searchParams;
  const search = typeof params.q === "string" ? params.q.trim().slice(0, 100) : "";
  const department = departments.some((item) => item.value === params.department) ? String(params.department) : "";
  const year = typeof params.year === "string" && /^\d{4}$/.test(params.year) ? Number(params.year) : null;
  const validYear = year && year >= 1900 && year <= 2099 ? year : null;
  const hasFilters = Boolean(search || department || validYear);

  let issues: Issue[] = [];
  let available = true;

  try {
    const db = await createClient();
    let query = db.from("issues").select("*")
      .eq("status", "published")
      .eq("edition_type", "standard")
      .order("publication_date", { ascending: false })
      .order("issue_number", { ascending: false });
    if (search) query = query.ilike("title", "%" + search.replace(/[%_\\]/g, "\\$&") + "%");
    if (department) query = query.contains("departments", [department]);
    if (validYear) {
      query = query.gte("publication_date", validYear + "-01-01").lte("publication_date", validYear + "-12-31");
    }
    const { data, error } = await query;
    if (error) throw error;
    issues = (data || []) as Issue[];
  } catch {
    available = false;
  }

  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const featured = issues[0] || null;
  const remaining = issues.slice(1);

  return (
    <main className="oo-issues-v2">
      <section className="oo-issues-masthead" aria-labelledby="oo-issues-title">
        <div className="oo-issues-masthead-art" aria-hidden="true">
          <span className="oo-issues-masthead-orbit oo-issues-masthead-orbit-one" />
          <span className="oo-issues-masthead-orbit oo-issues-masthead-orbit-two" />
          <span className="oo-issues-masthead-glow" />
          <span className="oo-issues-masthead-star oo-issues-masthead-star-one" />
          <span className="oo-issues-masthead-star oo-issues-masthead-star-two" />
          <span className="oo-issues-masthead-star oo-issues-masthead-star-three" />
        </div>
        <div className="oo-issues-masthead-topline">
          <span>ORBIT &amp; ORIGIN <i> / </i> THE DIGITAL LIBRARY</span>
          <span>INDEPENDENT SCIENCE PUBLISHING · 2026—</span>
        </div>
        <div className="oo-issues-masthead-grid">
          <div className="oo-issues-masthead-copy">
            <span className="oo-issues-kicker"><i /> THE REGULAR EDITION ARCHIVE</span>
            <h1 id="oo-issues-title">Ideas worth<br /><em>returning to.</em></h1>
            <p>
              A growing library of science, astronomy and discovery. Each issue brings
              careful reporting, visual storytelling and room to follow a question further.
            </p>
            <a className="oo-issues-scroll-link" href="#oo-issues-library">
              EXPLORE THE LIBRARY <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="oo-issues-masthead-index" aria-hidden="true">
            <div className="oo-issues-index-orbit"><span /><i /><b /></div>
            <span className="oo-issues-index-caption">A RECORD OF CURIOSITY</span>
            <strong>01<span>—</span>∞</strong>
            <small>EVERY ISSUE IS ANOTHER WINDOW.</small>
          </div>
        </div>
        <div className="oo-issues-masthead-footer">
          <div><strong>{available ? String(issues.length).padStart(2, "0") : "—"}</strong><span>{hasFilters ? "MATCHING EDITIONS" : "PUBLISHED EDITIONS"}</span></div>
          <div><strong>03</strong><span>EDITORIAL DEPARTMENTS</span></div>
          <div><strong>∞</strong><span>QUESTIONS TO EXPLORE</span></div>
          <span className="oo-issues-masthead-note">OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</span>
        </div>
      </section>

      <section className="oo-issues-library" id="oo-issues-library" aria-labelledby="oo-issues-library-title">
        <div className="oo-issues-library-heading">
          <div>
            <span className="oo-issues-section-index">THE COLLECTION <i> / </i> 001</span>
            <h2 id="oo-issues-library-title">The issue library<span>.</span></h2>
          </div>
          <p>Find an edition by title, department or year. Open it in the reader, or keep the original PDF close at hand.</p>
        </div>

        <div className="oo-issues-filter-panel">
          <div className="oo-issues-filter-label">
            <span>REFINE YOUR SEARCH</span>
            <small>Explore the archive by subject</small>
          </div>
          <form action="/issues" method="get" className="oo-issues-filter-form">
            <label className="oo-issues-search-field">
              <span>SEARCH THE LIBRARY</span>
              <input type="search" name="q" defaultValue={search} maxLength={100} placeholder="A title, a question, a subject…" />
            </label>
            <label>
              <span>DEPARTMENT</span>
              <select name="department" defaultValue={department}>
                <option value="">All departments</option>
                {departments.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
              </select>
            </label>
            <label>
              <span>YEAR</span>
              <input type="number" name="year" min={1900} max={2099} defaultValue={validYear ?? ""} placeholder="Any year" />
            </label>
            <div className="oo-issues-filter-actions">
              <button type="submit">Find editions <span aria-hidden="true">↗</span></button>
              {hasFilters && <Link href="/issues">Clear</Link>}
            </div>
          </form>
        </div>

        {!available ? (
          <div className="oo-issues-empty oo-issues-empty-error" role="status">
            <span className="oo-issues-empty-index">!</span>
            <div><span className="oo-issues-section-index">LIBRARY CONNECTION</span><h3>The archive is taking a moment.</h3><p>Published editions could not be loaded just now. Please try again shortly.</p></div>
          </div>
        ) : issues.length === 0 ? (
          <div className="oo-issues-empty" role="status">
            <div className="oo-issues-empty-art" aria-hidden="true">
              <span className="oo-issues-empty-ring oo-issues-empty-ring-a" />
              <span className="oo-issues-empty-ring oo-issues-empty-ring-b" />
              <span className="oo-issues-empty-star" />
              <strong>0<span>1</span></strong>
              <small>THE NEXT CHAPTER</small>
            </div>
            <div className="oo-issues-empty-copy">
              <span className="oo-issues-section-index">{hasFilters ? "SEARCH COMPLETE" : "THE LIBRARY IS OPENING"}</span>
              <h3>{hasFilters ? "No editions matched this search." : "The first regular edition will appear here."}</h3>
              <p>{hasFilters
                ? "Try a different title, department or year. The archive will keep your filters separate from the Special Issues collection."
                : "This is the home of the regular publishing cycle. When an edition is published, it will arrive here with its cover, reading link and original PDF."}</p>
              {hasFilters && <Link href="/issues">Return to all editions <span aria-hidden="true">↗</span></Link>}
              {!hasFilters && <Link href="/special-issues">Explore occasional Special Issues <span aria-hidden="true">↗</span></Link>}
            </div>
          </div>
        ) : (
          <>
            {featured && (
              <article className="oo-issues-featured">
                <div className="oo-issues-feature-visual">
                  <EditionCover issue={featured} projectUrl={projectUrl} featured />
                  <span className="oo-issues-feature-number">NO. {String(featured.issue_number).padStart(3, "0")}</span>
                </div>
                <div className="oo-issues-feature-copy">
                  <span className="oo-issues-feature-eyebrow">{hasFilters ? "LATEST MATCH IN THE ARCHIVE" : "THE LATEST REGULAR EDITION"}</span>
                  <span className="oo-issues-feature-rule" />
                  <time dateTime={featured.publication_date}>{dateLabel(featured.publication_date)}</time>
                  <h3>{featured.title}</h3>
                  <p>{featured.description}</p>
                  <DepartmentTags values={featured.departments || []} />
                  <div className="oo-issues-feature-actions">
                    <Link href={"/reader/" + featured.id}>Read the edition <span aria-hidden="true">↗</span></Link>
                    {featured.pdf_url && isPublishedStorageAsset(featured.pdf_url, projectUrl) &&
                      <a href={featured.pdf_url} download={"orbit-and-origin-" + featured.issue_number + ".pdf"}>Download PDF ↓</a>}
                  </div>
                </div>
                <span className="oo-issues-feature-index" aria-hidden="true">FEATURED<br />EDITION</span>
              </article>
            )}

            {remaining.length > 0 && (
              <div className="oo-issues-back-catalogue">
                <div className="oo-issues-back-heading">
                  <div><span className="oo-issues-section-index">FROM THE ARCHIVE</span><h3>Earlier editions<span>.</span></h3></div>
                  <span>{String(remaining.length).padStart(2, "0")} {remaining.length === 1 ? "EDITION" : "EDITIONS"}</span>
                </div>
                <div className="oo-issues-card-grid">
                  {remaining.map((issue, index) => (
                    <article className="oo-issues-edition-card" key={issue.id}>
                      <EditionCover issue={issue} projectUrl={projectUrl} />
                      <div className="oo-issues-card-meta"><span>ISSUE {String(issue.issue_number).padStart(3, "0")}</span><time dateTime={issue.publication_date}>{dateLabel(issue.publication_date)}</time></div>
                      <h4><Link href={"/reader/" + issue.id}>{issue.title}</Link></h4>
                      <p>{issue.description}</p>
                      <DepartmentTags values={issue.departments || []} />
                      <Link className="oo-issues-card-read" href={"/reader/" + issue.id}>OPEN EDITION <span aria-hidden="true">↗</span></Link>
                    </article>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </section>
      <ReaderRoadmap />
    </main>
  );
}
