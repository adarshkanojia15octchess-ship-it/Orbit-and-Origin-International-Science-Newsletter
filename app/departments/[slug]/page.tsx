import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { searchNasaImage, type NasaImage } from "@/lib/science/nasa-images";
import type { ArticleDepartment } from "@/lib/types";
import DepartmentKnowledgeDesk from "./knowledge-desk";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const bookCover = "https://simg.pothi.com/92_36zLLRNT1PvM7za0JcOK8WF7IF4zO-zNeK50jywI/rs%3Afit/w%3A371/h%3A477/el%3A1/g%3Asm/cb%3Arev-2/bG9jYWw6Ly8vaW1h/Z2VzL3Byb2R1Y3Rz/LzIwMjUvMDYvU0tV/MzA1OTEvSW1hZ2Vf/MC5qcGc.jpg";
const bookUrl = "https://store.pothi.com/book/adarsh-kanojia-tapestry-worlds-beyond-solar-system-and-universe/";

const departments: Record<ArticleDepartment, {
  number:string; title:string; subtitle:string; description:string;
  themes:string[]; imageQuery:string; imageAlt:string;
}> = {
  "tapestry-of-worlds": {
    number:"01", title:"Tapestry of Worlds", subtitle:"The universe, observed and understood.",
    description:"Astronomy, astrophysics, cosmology, planetary science, heliophysics and space exploration. Follow observations from our Solar System to the distant Universe, and place new results in their scientific context.",
    themes:["Astronomy & observing","Stars, galaxies & black holes","Cosmology & fundamental physics","Planetary science & exploration"],
    imageQuery:"NASA James Webb Space Telescope deep field galaxies nebula high resolution", imageAlt:"A deep-space image from NASA's astronomy image archive",
  },
  "frontier-tech": {
    number:"02", title:"Frontier Tech", subtitle:"The instruments and ideas shaping tomorrow.",
    description:"Spaceflight, engineering, advanced materials, robotics, computation and scientific instruments. Examine how new tools are built, what they can measure, what has been demonstrated and where their limits remain.",
    themes:["Spaceflight & aerospace","Scientific instruments","Robotics & automation","Computing & simulation"],
    imageQuery:"NASA James Webb Space Telescope engineering assembly clean room mirror technology", imageAlt:"NASA archive image of advanced space technology and engineering",
  },
  "universal-record": {
    number:"03", title:"The Universal Record", subtitle:"A shared record of humanity's expanding knowledge.",
    description:"A cross-disciplinary record of discoveries, research announcements, scientific history, milestones and important events. We connect developments across the physical, life, mathematical and computational sciences while distinguishing evidence from interpretation.",
    themes:["Earth & humanity","Research & discovery","Science through time","Institutions & global programmes"],
    imageQuery:"NASA Earth at night global city lights Blue Marble Earth observation full globe", imageAlt:"Earth seen from space, with the lights of human settlements",
  },
};

type ArticleRow = {
  id:string; slug:string; headline:string; author:string; body_markdown:string;
  images:{url?:string;alt?:string;caption?:string}[] | null; published_at:string | null;
};

function excerpt(value:string) {
  return value.replace(/^#{1,6}\s+/gm,"").replace(/!\[[^\]]*\]\([^)]*\)/g,"")
    .replace(/\[([^\]]+)\]\([^)]*\)/g,"$1").replace(/[*_~`>]/g,"")
    .replace(/\s+/g," ").trim().slice(0,260);
}

function safeImage(images:ArticleRow["images"]) {
  const candidate = Array.isArray(images) ? images.find(item => typeof item?.url === "string") : null;
  if (!candidate?.url) return null;
  try {
    const url = new URL(candidate.url);
    return url.protocol === "https:" ? {url:url.toString(),alt:(candidate.alt || "").slice(0,220)} : null;
  } catch { return null; }
}

const frontierFrames = [
  {title:"Robotics beyond the workshop",query:"NASA International Space Station Canadarm2 robotic arm space robotics",detail:"Robotic systems extend human reach and let crews work with complex structures in orbit."},
  {title:"Engineering for the extreme",query:"NASA James Webb Space Telescope mirror sunshield clean room engineering",detail:"Precision optics, thermal control and deployment engineering make new observations possible."},
  {title:"Machines that explore",query:"NASA Mars Perseverance rover engineering technology wheels instruments",detail:"Autonomous systems bring scientific instruments into environments people cannot yet visit."},
];

function FrontierFrames({items}:{items:(NasaImage|null)[]}) {
  return (
    <section className="oo-frontier-feature" aria-labelledby="frontier-feature-title">
      <div className="oo-department-feature-heading"><span className="kicker">THE ENGINEERING VIEW</span><h2 id="frontier-feature-title">The machine is part<br /><em>of the discovery.</em></h2><p>Technology is not a separate story from science. Instruments, materials, control systems and computation determine which questions can be asked—and how well they can be answered.</p></div>
      <div className="oo-frontier-frames">
        {frontierFrames.map((frame,index)=>{
          const image=items[index];
          return <article className="oo-frontier-frame" key={frame.title}>
            {image ? <a className="oo-frontier-frame-image" href={image.pageUrl} target="_blank" rel="noreferrer"><img src={image.imageUrl} alt={frame.title} loading="lazy" decoding="async"/><span>NASA ARCHIVE · IMAGE {String(index+1).padStart(2,"0")}</span></a> : <div className="oo-frontier-frame-fallback"><span>FRONTIER TECH · 0{index+1}</span><strong>{frame.title}</strong></div>}
            <div className="oo-frontier-frame-copy"><span>0{index+1} / FRONTIER FILE</span><h3>{frame.title}</h3><p>{frame.detail}</p>{image && <a href={image.pageUrl} target="_blank" rel="noreferrer">View source image ↗</a>}</div>
          </article>;
        })}
      </div>
    </section>
  );
}

function UniversalGlobe({image}:{image:NasaImage|null}) {
  const imageStyle=image ? {backgroundImage:"linear-gradient(180deg,rgba(4,12,22,.02),rgba(4,12,22,.4)),url("+JSON.stringify(image.imageUrl)+")"} : undefined;
  return (
    <section className="oo-universal-feature" aria-labelledby="universal-feature-title">
      <div className="oo-universal-globe-wrap">
        <div className="oo-universal-globe" style={imageStyle} role="img" aria-label={image?.description || "Earth at night, viewed as a globe from space"}>
          <span className="oo-universal-globe-ring oo-universal-ring-a"/><span className="oo-universal-globe-ring oo-universal-ring-b"/><i/>
        </div>
        <span className="oo-universal-globe-caption">ONE PLANET · SHARED KNOWLEDGE</span>
      </div>
      <div className="oo-universal-copy"><span className="kicker">A GLOBE-SPANNING RECORD</span><h2 id="universal-feature-title">Humanity, seen<br /><em>as one developing story.</em></h2><p>Scientific progress is a shared human endeavour. The Universal Record follows the ideas, tools and discoveries through which people understand Earth, improve lives, communicate across distance and explore the wider cosmos.</p>
        <div className="oo-universal-progress">
          <article><span>01 / OUR PLANET</span><strong>Earth &amp; environment</strong><small>Observation, climate, oceans and the systems that sustain life.</small></article>
          <article><span>02 / OUR LIVES</span><strong>Health &amp; biology</strong><small>Research that deepens understanding of living systems.</small></article>
          <article><span>03 / OUR TOOLS</span><strong>Technology &amp; communication</strong><small>Engineering and computation that connect knowledge.</small></article>
          <article><span>04 / OUR HORIZON</span><strong>Space &amp; fundamental science</strong><small>Discoveries that expand humanity&apos;s picture of reality.</small></article>
        </div>
      </div>
    </section>
  );
}

function TapestryBookFeature() {
  return (
    <section className="oo-tapestry-book" aria-labelledby="tapestry-book-title">
      <div className="oo-tapestry-book-cover"><img src={bookCover} alt="Cover of Tapestry of Worlds: Beyond Solar System and Universe by Adarsh Kanojia and Rishi K. Pal" width="371" height="477" loading="lazy" decoding="async"/></div>
      <div className="oo-tapestry-book-copy"><span className="kicker">THE BOOK BEHIND THE DEPARTMENT</span><h2 id="tapestry-book-title">A tapestry of worlds.<br/><em>A journey of questions.</em></h2>
        <p><em>Tapestry of Worlds: Beyond Solar System and Universe</em> is a book by Adarsh Kanojia and Rishi K. Pal. It travels from the Solar System to distant galaxies and explores questions surrounding black holes, time, physics and our place in the cosmos.</p>
        <p className="oo-tapestry-book-quote">“Embrace the cosmic steps into curiosity.”</p>
        <div className="oo-tapestry-book-details">
          <div><span>AUTHORS</span><strong>Adarsh Kanojia<br/>Rishi K. Pal</strong></div>
          <div><span>EDITION</span><strong>English paperback<br/>269 pages</strong></div>
          <div><span>FORMAT</span><strong>8 × 11 inches<br/>Perfect binding</strong></div>
          
        </div>
        <a href={bookUrl} className="oo-tapestry-book-link" target="_blank" rel="noopener noreferrer">View the book on Pothi ↗</a>
      </div>
    </section>
  );
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const {slug} = await params;
  if (!Object.prototype.hasOwnProperty.call(departments, slug)) notFound();
  const department = departments[slug as ArticleDepartment];
  let articles:ArticleRow[] = [];
  let unavailable = false;
  try {
    const db = await createClient();
    const {data,error} = await db.from("articles")
      .select("id,slug,headline,author,body_markdown,images,published_at")
      .eq("department",slug).eq("status","published")
      .order("published_at",{ascending:false}).limit(8);
    if(error) throw error;
    articles = (data || []) as ArticleRow[];
  } catch { unavailable = true; }

  const artwork = await searchNasaImage(department.imageQuery);
  const frontierImages = slug === "frontier-tech"
    ? await Promise.all(frontierFrames.map(frame=>searchNasaImage(frame.query)))
    : [];
  const dateLabel = (value:string|null) => value
    ? new Intl.DateTimeFormat("en-IN",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Kolkata"}).format(new Date(value))
    : "Publication date not supplied";

  return (
    <main className={"oo-department-page oo-department-" + slug}>
      <header className="oo-department-hero">
        <div className="oo-department-hero-copy">
          <span className="kicker">{department.number} / ORBIT &amp; ORIGIN · DEPARTMENT</span>
          <h1>{department.title}</h1>
          <p className="oo-department-subtitle">{department.subtitle}</p>
          <p className="muted">{department.description}</p>
          <div className="oo-department-hero-actions"><Link href="/issues">Read the editions ↗</Link><Link href="/about">About the publication</Link></div>
        </div>
        <figure className="oo-department-art">
          {artwork ? <img src={artwork.imageUrl} alt={department.imageAlt} fetchPriority="high" decoding="async"/> : <div className="oo-department-art-fallback"><span>ORBIT &amp; ORIGIN</span><strong>{department.title}</strong></div>}
          {artwork && <figcaption>NASA Image and Video Library · <a href={artwork.pageUrl} target="_blank" rel="noreferrer">{artwork.title} ↗</a></figcaption>}
        </figure>
      </header>

      <section className="oo-department-themes" aria-label="Department coverage">
        {department.themes.map((theme,index)=><span key={theme}><small>0{index+1}</small>{theme}</span>)}
      </section>

      {slug === "tapestry-of-worlds" && <TapestryBookFeature/>}
      {slug === "frontier-tech" && <FrontierFrames items={frontierImages}/>}
      {slug === "universal-record" && <UniversalGlobe image={artwork}/>}

      <DepartmentKnowledgeDesk department={slug} />

      <section className="oo-digest-section" aria-labelledby="oo-digest-heading">
        <header className="oo-digest-heading">
          <div><span className="kicker">ORBIT &amp; ORIGIN · EDITORIAL ARCHIVE</span><h2 id="oo-digest-heading">Our own dispatches.</h2></div>
          <p className="muted">Reporting, explainers and essays written and published by ORBIT &amp; ORIGIN. These editorial articles are kept separate from the live external-source updates above.</p>
        </header>
        {unavailable ? (
          <p className="oo-digest-empty" role="status">The editorial feed is temporarily unavailable. Please return shortly.</p>
        ) : articles.length === 0 ? (
          <p className="oo-digest-empty">No briefings have been published in this department yet. New stories will appear here when they are reviewed and published in the Founder Workspace.</p>
        ) : (
          <>
            <div className="oo-digest-table-wrap">
              <table className="oo-digest-table">
                <thead><tr><th>Date</th><th>Briefing</th><th>By</th><th>Read</th></tr></thead>
                <tbody>{articles.map(article=><tr key={article.id}>
                  <td>{dateLabel(article.published_at)}</td><td><Link href={"/articles/"+article.slug}>{article.headline}</Link></td>
                  <td>{article.author}</td><td><Link href={"/articles/"+article.slug}>Open ↗</Link></td>
                </tr>)}</tbody>
              </table>
            </div>
            <div className="oo-digest-grid">
              {articles.map(article=>{
                const image=safeImage(article.images) || (artwork ? {url:artwork.imageUrl,alt:department.imageAlt} : null);
                return <article className="oo-digest-card" key={article.id}>
                  {image ? <Link href={"/articles/"+article.slug} className="oo-digest-image"><img src={image.url} alt={image.alt || article.headline} loading="lazy"/></Link> : <div className="oo-digest-image oo-digest-image-placeholder"><span>EDITORIAL BRIEFING</span></div>}
                  <div className="oo-digest-card-copy">
                    <span className="kicker">{department.title} · {dateLabel(article.published_at)}</span>
                    <h3><Link href={"/articles/"+article.slug}>{article.headline}</Link></h3>
                    <p>{excerpt(article.body_markdown)}</p><span className="oo-digest-byline">By {article.author}</span>
                    <Link className="oo-digest-read" href={"/articles/"+article.slug}>Read the briefing ↗</Link>
                  </div>
                </article>;
              })}
            </div>
          </>
        )}
      </section>
      <footer className="oo-department-footer"><Link href="/articles">Explore all published articles ↗</Link><Link href="/latest">Read the latest edition ↗</Link></footer>
    </main>
  );
}
