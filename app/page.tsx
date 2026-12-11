import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Issue } from "@/lib/types";
import { isPublishedStorageAsset } from "@/src/editorial/asset-url";
import { searchNasaImage } from "@/lib/science/nasa-images";
import HomeCinematicHero from "@/components/home-cinematic-hero";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "ORBIT & ORIGIN — Exploring the Universe",
  description: "An independent science and astronomy publication exploring the Universe, the technologies that reveal it and the discoveries that change our understanding.",
};

function formatPublicationDate(value: string) {
  const [year, month, day] = value.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day)).toLocaleDateString("en-GB", {
    day: "numeric", month: "long", year: "numeric", timeZone: "UTC",
  });
}

const publicationBook = {
  title: "Tapestry of Worlds: Beyond Solar System and Universe",
  subtitle: "Embrace the cosmic steps into curiosity",
  authors: "Adarsh Kanojia · Rishi K. Pal",
  pages: "269 pages",
  format: "Paperback · 8 × 11 in",
  link: "https://store.pothi.com/book/adarsh-kanojia-tapestry-worlds-beyond-solar-system-and-universe/",
  cover: "https://simg.pothi.com/92_36zLLRNT1PvM7za0JcOK8WF7IF4zO-zNeK50jywI/rs:fit/w:371/h:477/el:1/g:sm/cb:rev-2/bG9jYWw6Ly8vaW1hZ2VzL3Byb2R1Y3RzLzIwMjUvMDYvU0tVMzA1OTEvSW1hZ2VfMC5qcGc.jpg",
};

export default async function Home() {
  let latestIssue: Issue | null = null;
  try {
    const db = await createClient();
    const { data, error } = await db.from("issues").select("*")
      .eq("status", "published")
      .eq("edition_type", "standard")
      .order("publication_date", { ascending: false })
      .order("issue_number", { ascending: false })
      .limit(1).maybeSingle();
    if (error) throw error;
    latestIssue = data as Issue | null;
  } catch {
    // The public homepage remains available if the publication database is unavailable.
  }

  const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const cover = latestIssue?.cover_image_url && isPublishedStorageAsset(latestIssue.cover_image_url, projectUrl)
    ? latestIssue.cover_image_url : null;
  const issueLabel = latestIssue ? String(latestIssue.issue_number).padStart(3, "0") : null;

  const [cosmosArt, frontierArt, earthArt] = await Promise.all([
    searchNasaImage("James Webb Space Telescope deep field galaxies nebula NASA"),
    searchNasaImage("NASA space technology robotic spacecraft engineering International Space Station"),
    searchNasaImage("NASA Earth at night global city lights Blue Marble Earth Observatory"),
  ]);

  const departments = [
    {
      number: "01", eyebrow: "THE COSMOS · ASTRONOMY",
      title: "Tapestry of Worlds",
      description: "From the architecture of galaxies to the worlds in our Solar System, follow the science that reveals where we fit in the Universe.",
      href: "/departments/tapestry-of-worlds", image: cosmosArt,
      fallback: "GALAXIES · WORLDS · DEEP TIME", action: "Explore the cosmos",
    },
    {
      number: "02", eyebrow: "ENGINEERING · INNOVATION",
      title: "Frontier Tech",
      description: "The instruments, engineering and computation that turn difficult questions into new ways of observing, measuring and exploring.",
      href: "/departments/frontier-tech", image: frontierArt,
      fallback: "INSTRUMENTS · MACHINES · IDEAS", action: "Discover the frontier",
    },
    {
      number: "03", eyebrow: "DISCOVERY · HUMAN PROGRESS",
      title: "The Universal Record",
      description: "A globe-spanning record of scientific discoveries, research milestones and the shared human effort to understand our world.",
      href: "/departments/universal-record", image: earthArt,
      fallback: "ONE PLANET · SHARED KNOWLEDGE", action: "Read the record",
    },
  ];

  return (
    <main className="oo-home">
      <HomeCinematicHero hasLatestEdition={Boolean(latestIssue)} />

      <section className="oo-home-prologue" aria-labelledby="home-prologue-title">
        <div className="oo-home-prologue-index">
          <span>THE ORBIT &amp; ORIGIN POINT OF VIEW</span>
          <span>INDEPENDENT SCIENCE PUBLISHING · EST. 2026</span>
        </div>
        <div className="oo-home-prologue-content">
          <span className="kicker">A PUBLICATION BUILT AROUND QUESTIONS</span>
          <h2 id="home-prologue-title">The universe is not a headline.<br /><em>It is a story still unfolding.</em></h2>
          <p>We explore the cosmos, the instruments that reveal it and the discoveries that change what humanity knows. Every story should offer more than wonder: it should offer context, sources and a clear view of what the evidence can—and cannot—tell us.</p>
        </div>
        <div className="oo-home-prologue-orbit" aria-hidden="true"><span>OBSERVE</span><i /><b>QUESTION</b><strong>UNDERSTAND</strong></div>
      </section>

      <section className="oo-home-photo-essay" aria-labelledby="home-photo-essay-title">
        <div className="oo-home-photo-essay-heading">
          <div><span className="kicker">A PRACTICE OF LOOKING CLOSER</span><h2 id="home-photo-essay-title">Observe the world.<br /><em>Grow through discovery.</em></h2></div>
          <p>We look, question, learn and revise. Science gives us a way to become more thoughtful versions of ourselves: curious enough to explore, and honest enough to follow the evidence wherever it leads.</p>
        </div>
        <div className="oo-home-photo-essay-grid">
          <figure className="oo-home-photo-essay-main">
            {cosmosArt ? <a href={cosmosArt.pageUrl} target="_blank" rel="noreferrer"><img src={cosmosArt.imageUrl} alt="A deep-field view of galaxies and distant cosmic structures" loading="lazy" decoding="async" /></a> : <div className="oo-home-photo-fallback">THE DEEP UNIVERSE</div>}
            <figcaption><span>01 / THE COSMOS</span><strong>Look beyond the familiar.</strong>{cosmosArt && <a href={cosmosArt.pageUrl} target="_blank" rel="noreferrer">Image: {cosmosArt.title} ↗</a>}</figcaption>
          </figure>
          <figure className="oo-home-photo-essay-secondary">
            {frontierArt ? <a href={frontierArt.pageUrl} target="_blank" rel="noreferrer"><img src={frontierArt.imageUrl} alt="Space technology and scientific instruments" loading="lazy" decoding="async" /></a> : <div className="oo-home-photo-fallback">THE TOOLS OF DISCOVERY</div>}
            <figcaption><span>02 / FRONTIER TECHNOLOGY</span><strong>Build new ways to see.</strong>{frontierArt && <a href={frontierArt.pageUrl} target="_blank" rel="noreferrer">Image: {frontierArt.title} ↗</a>}</figcaption>
          </figure>
          <figure className="oo-home-photo-essay-secondary">
            {earthArt ? <a href={earthArt.pageUrl} target="_blank" rel="noreferrer"><img src={earthArt.imageUrl} alt="Earth observed from space" loading="lazy" decoding="async" /></a> : <div className="oo-home-photo-fallback">OUR SHARED HOME</div>}
            <figcaption><span>03 / OUR PLACE</span><strong>Understand our shared world.</strong>{earthArt && <a href={earthArt.pageUrl} target="_blank" rel="noreferrer">Image: {earthArt.title} ↗</a>}</figcaption>
          </figure>
        </div>
        <p className="oo-home-photo-essay-note">Images from the NASA Image and Video Library. Each photograph links to its original archive record.</p>
      </section>

      <section className="oo-home-reading" aria-labelledby="home-reading-title">
        <div className="oo-home-section-heading">
          <div><span className="kicker">THE READING ROOM · LATEST EDITION</span><h2 id="home-reading-title">A new window<br /><em>on the Universe.</em></h2></div>
          <p>Thoughtfully assembled editions for readers who want to look closer, understand more and keep following the evidence.</p>
        </div>
        <div className="oo-home-reading-feature">
          <div className={"oo-home-reading-cover" + (cover ? " has-cover" : "")}
            style={cover ? { backgroundImage: "linear-gradient(0deg,rgba(4,12,22,.12),rgba(4,12,22,.02)),url(" + JSON.stringify(cover) + ")" } : undefined}
            role="img"
            aria-label={cover ? "Cover for the latest ORBIT & ORIGIN edition" : "ORBIT & ORIGIN editorial cover artwork"}>
            {!cover && <><span>ORBIT <i>&amp;</i> ORIGIN</span><strong>{latestIssue ? latestIssue.title : <>THE<br />UNIVERSE<br /><em>AWAITS</em></>}</strong><small>OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</small></>}
          </div>
          <div className="oo-home-reading-copy">
            {latestIssue ? <>
              <span className="oo-home-meta">ISSUE {issueLabel} · {formatPublicationDate(latestIssue.publication_date)}</span>
              <h3>{latestIssue.title}</h3><p>{latestIssue.description}</p>
              <Link className="oo-home-text-link" href="/latest">Read the latest edition ↗</Link>
              <p className="oo-home-small-note">Find earlier editions in the <Link href="/issues">complete issue archive</Link>.</p>
            </> : <>
              <span className="oo-home-meta">THE EDITORIAL LIBRARY</span>
              <h3>The next discovery starts here.</h3>
              <p>Explore the reading room and return as new editions are released.</p>
              <Link className="oo-home-text-link" href="/issues">Explore the issue archive ↗</Link>
            </>}
          </div>
          <aside className="oo-home-reading-index"><span>01</span><i /><small>READ<br />REFLECT<br />RETURN</small></aside>
        </div>
      </section>

      <section className="oo-home-special-promo" aria-labelledby="home-special-title">
        <div className="oo-home-special-promo-art">
          {/* Real NASA/ESA/STScI Pillars of Creation imagery; slow CSS camera move. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="https://assets.science.nasa.gov/dynamicimage/assets/science/psd/photojournal/pia/pia09/pia09109/PIA09109.jpg?crop=faces%2Cfocalpoint&fit=clip&h=2571&w=2394" alt="" loading="lazy" />
        </div>
        <div className="oo-home-special-promo-copy">
          <span className="kicker">AN OCCASIONAL EDITION SERIES</span>
          <h2 id="home-special-title">Some stories deserve<br /><em>their own universe.</em></h2>
          <p>Special Issues give a subject the space for a deeper, more visual journey—published when the story calls for it, not to a fixed calendar.</p>
          <Link href="/special-issues">Enter Special Issues <span aria-hidden="true">↗</span></Link>
        </div>
        <span className="oo-home-special-promo-index" aria-hidden="true">SPECIAL<br />01 — ∞</span>
      </section>

      <section className="oo-home-departments" aria-labelledby="home-departments-title">
        <div className="oo-home-section-heading">
          <div><span className="kicker">THE THREE EDITORIAL DEPARTMENTS</span><h2 id="home-departments-title">Three windows.<br /><em>One expanding universe.</em></h2></div>
          <p>Choose a path into discovery. Each department has its own focus, source monitor and growing editorial archive.</p>
        </div>
        <div className="oo-home-department-grid">
          {departments.map((department) => (
            <Link className={"oo-home-department oo-home-department-" + department.number} href={department.href} key={department.number}>
              <div className="oo-home-department-image">
                {department.image ? <img src={department.image.imageUrl} alt="" loading="lazy" decoding="async" /> : <div className="oo-home-department-fallback">{department.fallback}</div>}
                <span className="oo-home-image-index">{department.number} / 03</span>
              </div>
              <div className="oo-home-department-copy">
                <span>{department.eyebrow}</span><h3>{department.title}</h3><p>{department.description}</p>
                <b>{department.action} <i>↗</i></b>
              </div>
              {department.image && <small className="oo-home-image-credit">NASA Image and Video Library · {department.image.title}</small>}
            </Link>
          ))}
        </div>
      </section>

      <section className="oo-home-book" aria-labelledby="home-book-title">
        <div className="oo-home-book-art">
          <div className="oo-home-book-orbit oo-home-book-orbit-one" />
          <div className="oo-home-book-orbit oo-home-book-orbit-two" />
          <a href={publicationBook.link} target="_blank" rel="noopener noreferrer" aria-label="View Tapestry of Worlds book listing on Pothi">
            <img src={publicationBook.cover} alt="Cover of Tapestry of Worlds: Beyond Solar System and Universe by Adarsh Kanojia and Rishi K. Pal" loading="lazy" />
          </a>
          <span className="oo-home-book-art-caption">A BOOK FROM OUR EDITORIAL UNIVERSE</span>
        </div>
        <div className="oo-home-book-copy">
          <span className="kicker">FEATURED PUBLICATION · TAPESTRY OF WORLDS</span>
          <h2 id="home-book-title">A journey from<br /><em>nearby worlds to infinity.</em></h2>
          <p className="oo-home-book-subtitle">“{publicationBook.subtitle}”</p>
          <p><em>Tapestry of Worlds: Beyond Solar System and Universe</em> explores our Solar System, distant galaxies and deeper questions about black holes, time and the nature of the cosmos—bringing scientific explanation together with visual storytelling and mathematical ideas.</p>
          <div className="oo-home-book-byline"><span>AUTHORS</span><strong>Adarsh Kanojia <i>&amp;</i> Rishi K. Pal</strong></div>
          <div className="oo-home-book-facts"><span><b>269</b> PAGES</span><span><b>8 × 11</b> INCHES</span><span><b>ENGLISH</b> PAPERBACK</span></div>
          <a className="oo-home-book-link" href={publicationBook.link} target="_blank" rel="noopener noreferrer">View the book listing ↗</a>
          <small>Cover displayed from the published book listing. Book details and availability are maintained by the publisher.</small>
        </div>
      </section>

      <section className="oo-home-observatory" aria-labelledby="home-observatory-title">
        <div className="oo-home-observatory-copy">
          <span className="kicker">BEYOND THE PAGE · THE SCIENCE DESK</span>
          <h2 id="home-observatory-title">Explore the evidence.<br /><em>Not just the story.</em></h2>
          <p>Move from reading into exploration with interactive tools, public scientific archives and a sky atlas. The aim is to keep original sources close to the ideas they support.</p>
        </div>
        <div className="oo-home-tools">
          <Link href="/observatory"><span>01 / RESEARCH WORKBENCH</span><strong>Science Observatory</strong><small>NASA, ESA, JPL, USGS, arXiv and scientific data tools.</small><b>Enter the observatory ↗</b></Link>
          <Link href="/sky-explorer"><span>02 / THE CELESTIAL ATLAS</span><strong>Sky Explorer</strong><small>Explore the Solar System, stars, nebulae and galaxies.</small><b>Explore the sky ↗</b></Link>
          <Link href="/issues"><span>03 / THE READING ROOM</span><strong>Issue archive</strong><small>Return to every published edition and its original context.</small><b>Browse editions ↗</b></Link>
        </div>
      </section>

      <section className="oo-home-aims" aria-labelledby="home-aims-title">
        <div className="oo-home-aims-heading"><span className="kicker">OUR NORTH STAR</span><h2 id="home-aims-title">Curiosity with direction.<br /><em>Ambition with responsibility.</em></h2></div>
        <div className="oo-home-aims-grid">
          <article><span>01</span><h3>Make science enterable.</h3><p>Explain difficult subjects clearly without removing the depth that makes them worth exploring.</p></article>
          <article><span>02</span><h3>Keep evidence visible.</h3><p>Link back to research, distinguish preprints from peer-reviewed work and acknowledge uncertainty.</p></article>
          <article><span>03</span><h3>Build a lasting record.</h3><p>Connect discoveries across astronomy, technology and the wider scientific enterprise.</p></article>
        </div>
        <Link href="/about" className="oo-home-text-link">Discover our aims and story ↗</Link>
      </section>

      <section className="oo-home-dispatch">
        <div><span className="kicker">THE ORBIT &amp; ORIGIN DISPATCH</span><h2>Stay curious.<br /><em>Keep looking up.</em></h2><p>Receive new editions and carefully selected scientific stories, delivered with care and source-led context.</p></div>
        <div><Link href="/subscribe">Join the readership <span>↗</span></Link><small>Thoughtful science. No noise.</small></div>
      </section>
    </main>
  );
}
