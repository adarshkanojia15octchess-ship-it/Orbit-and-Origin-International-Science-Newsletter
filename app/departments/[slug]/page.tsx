import Link from "next/link";
import { notFound } from "next/navigation";
import { searchNasaImage, type NasaImage } from "@/lib/science/nasa-images";
import type { ArticleDepartment } from "@/lib/types";
import DepartmentKnowledgeDesk from "./knowledge-desk";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const bookCover = "/images/tapestry-of-worlds-cover.webp";
const bookUrl = "https://store.pothi.com/book/adarsh-kanojia-tapestry-worlds-beyond-solar-system-and-universe/";

type DepartmentConfig = {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  themes: string[];
  imageQuery: string;
  imageAlt: string;
  statement: string;
  highlights: { number: string; title: string; body: string }[];
};

const departments: Record<ArticleDepartment, DepartmentConfig> = {
  "tapestry-of-worlds": {
    number: "01",
    title: "Tapestry of Worlds",
    subtitle: "The universe, observed and understood.",
    description: "Astronomy, astrophysics, cosmology, planetary science, heliophysics and space exploration. Follow observations from our Solar System to the distant Universe, and place new results in their scientific context.",
    themes: ["Astronomy & observing", "Stars, galaxies & black holes", "Cosmology & fundamental physics", "Planetary science & exploration"],
    imageQuery: "NASA James Webb Space Telescope deep field galaxies nebula",
    imageAlt: "Deep field galaxies observed by a space telescope",
    statement: "From the worlds next door to the oldest light we can observe, astronomy gives us a way to measure our place in a much larger story.",
    highlights: [
      { number: "01 / NEARBY WORLDS", title: "Planetary systems", body: "Worlds, moons, atmospheres and the dynamic environments of our Solar System." },
      { number: "02 / STELLAR LIVES", title: "Stars & galaxies", body: "How stars form, evolve and shape the structures that fill the observable Universe." },
      { number: "03 / DEEP TIME", title: "Cosmology", body: "The origin, expansion, composition and large-scale history of the cosmos." },
    ],
  },
  "frontier-tech": {
    number: "02",
    title: "Frontier Tech",
    subtitle: "The instruments and ideas shaping tomorrow.",
    description: "Spaceflight, engineering, advanced materials, robotics, computation and scientific instruments. Examine how new tools are built, what they can measure, what has been demonstrated and where their limits remain.",
    themes: ["Spaceflight & aerospace", "Scientific instruments", "Robotics & automation", "Computing & simulation"],
    imageQuery: "NASA James Webb Space Telescope engineering assembly clean room mirror technology",
    imageAlt: "The engineering and mirror assembly of a space telescope",
    statement: "Every new frontier depends on tools: instruments that collect faint signals, machines that operate in demanding environments and models that turn measurements into understanding.",
    highlights: [
      { number: "01 / REACH", title: "Spaceflight & aerospace", body: "Launch systems, spacecraft, propulsion, flight research and exploration architectures." },
      { number: "02 / SENSING", title: "Scientific instruments", body: "Telescopes, detectors, sensors and measurement systems that extend observation." },
      { number: "03 / COMPUTE", title: "Robotics & computation", body: "Autonomous systems, simulation, algorithms and the engineering of reliable machines." },
    ],
  },
  "universal-record": {
    number: "03",
    title: "The Universal Record",
    subtitle: "A shared record of humanity's expanding knowledge.",
    description: "A cross-disciplinary record of discoveries, research announcements, scientific history, milestones and important events. We connect developments across the physical, life, mathematical and computational sciences while distinguishing evidence from interpretation.",
    themes: ["Earth & humanity", "Research & discovery", "Science through time", "Institutions & global programmes"],
    imageQuery: "NASA Earth at night global city lights Blue Marble Earth observation full globe",
    imageAlt: "Earth observed from space",
    statement: "Scientific progress is a shared human endeavour. The record matters: it shows how questions, evidence, collaboration and careful correction move knowledge forward.",
    highlights: [
      { number: "01 / OUR PLANET", title: "Earth & environment", body: "Observation, climate, oceans and the interacting systems that sustain life." },
      { number: "02 / LIVING SYSTEMS", title: "Biology & health", body: "Research that deepens understanding of life, ecosystems and human wellbeing." },
      { number: "03 / HUMAN KNOWLEDGE", title: "Discovery through time", body: "Scientific milestones, institutions and ideas that connect disciplines and generations." },
    ],
  },
};

const tapestryFrames = [
  { title: "Worlds in our Solar System", query: "NASA Cassini Saturn rings full planet natural color", detail: "Planetary science turns changing worlds, atmospheres and moons into places we can compare." },
  { title: "Stars across cosmic time", query: "NASA Hubble star cluster stellar evolution nebula", detail: "Stars build and recycle the elements that later become planets, oceans and living systems." },
  { title: "Galaxies in the deep field", query: "NASA Webb Hubble deep field galaxies cosmic web", detail: "The deepest observations connect individual galaxies to the larger history and structure of the Universe." },
];

const frontierFrames = [
  { title: "Robotics beyond the workshop", query: "NASA International Space Station Canadarm2 robotic arm", detail: "Robotic systems extend human reach and help crews work with complex structures in orbit." },
  { title: "Engineering for the extreme", query: "NASA James Webb Space Telescope mirror sunshield engineering", detail: "Precision optics, thermal control and deployment engineering make new observations possible." },
  { title: "Machines that explore", query: "NASA Mars Perseverance rover instruments technology", detail: "Autonomous systems carry scientific instruments into environments people cannot yet visit." },
];

function FrontierGallery({ items }: { items: (NasaImage | null)[] }) {
  return (
    <section className="oo-dept-special oo-dept-frontier-gallery" aria-labelledby="department-special-title">
      <header className="oo-dept-special-heading"><span className="kicker">THE ENGINEERING VIEW</span><h2 id="department-special-title">The machine is part<br /><em>of the discovery.</em></h2><p>Explore the engineering decisions behind the instruments, spacecraft and robotic systems that make new observations possible.</p></header>
      <div className="oo-dept-frontier-grid">
        {frontierFrames.map((frame, index) => {
          const image = items[index];
          return (
            <article className="oo-dept-frontier-card" key={frame.title}>
              <figure>
                {image ? <a href={image.pageUrl} target="_blank" rel="noreferrer"><img src={image.imageUrl} alt={frame.title} loading="lazy" decoding="async" /></a> : <div className="oo-dept-art-fallback">FRONTIER TECH / 0{index + 1}</div>}
                <figcaption>NASA IMAGE LIBRARY · 0{index + 1}</figcaption>
              </figure>
              <div><span>0{index + 1} / FRONTIER FILE</span><h3>{frame.title}</h3><p>{frame.detail}</p>{image && <a href={image.pageUrl} target="_blank" rel="noreferrer">View source image ↗</a>}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function TapestryBookFeature() {
  return (
    <section className="oo-dept-special oo-dept-book-feature" aria-labelledby="tapestry-book-title">
      <div className="oo-dept-book-cover"><img src={bookCover} alt="Cover of Tapestry of Worlds: Beyond Solar System and Universe by Adarsh Kanojia and Rishi K. Pal" width="1000" height="1376" loading="lazy" decoding="async" /></div>
      <div className="oo-dept-book-copy"><span className="kicker">A BOOK FROM THIS EDITORIAL UNIVERSE</span><h2 id="tapestry-book-title">A tapestry of worlds.<br /><em>A journey of questions.</em></h2><p><em>Tapestry of Worlds: Beyond Solar System and Universe</em>, by Adarsh Kanojia and Rishi K. Pal, travels from the Solar System to distant galaxies and explores questions surrounding black holes, time, physics and our place in the cosmos.</p><p className="oo-dept-book-quote">“Embrace the cosmic steps into curiosity.”</p><div className="oo-dept-book-meta"><span><b>269</b> PAGES</span><span><b>8 × 11</b> INCHES</span><span><b>ENGLISH</b> PAPERBACK</span></div><a href={bookUrl} className="oo-dept-book-link" target="_blank" rel="noopener noreferrer">View the book on Pothi ↗</a></div>
    </section>
  );
}

function TapestryGallery({ items }: { items: (NasaImage | null)[] }) {
  return (
    <section className="oo-dept-special oo-dept-tapestry-gallery" aria-labelledby="tapestry-gallery-title">
      <header className="oo-dept-special-heading">
        <span className="kicker">A VISUAL ATLAS OF WORLDS</span>
        <h2 id="tapestry-gallery-title">From nearby worlds<br /><em>to the farthest light.</em></h2>
        <p>Three observing scales, one connected subject: how planets, stars and galaxies fit into the evolving Universe.</p>
      </header>
      <div className="oo-dept-tapestry-grid">
        {tapestryFrames.map((frame, index) => {
          const image = items[index];
          return (
            <article className="oo-dept-tapestry-card" key={frame.title}>
              <figure>
                {image
                  ? <a href={image.pageUrl} target="_blank" rel="noreferrer"><img src={image.imageUrl} alt={frame.title} loading="lazy" decoding="async" /></a>
                  : <div className="oo-dept-art-fallback">TAPESTRY / 0{index + 1}</div>}
                <figcaption>0{index + 1} / THE COSMIC SCALE</figcaption>
              </figure>
              <div><h3>{frame.title}</h3><p>{frame.detail}</p>{image && <a href={image.pageUrl} target="_blank" rel="noreferrer">NASA image record ↗</a>}</div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function UniversalRecordMethod() {
  return (
    <section className="oo-dept-special oo-dept-record-method" aria-label="How the Universal Record approaches a discovery">
      <header><span className="kicker">THE RECORD, BUILT WITH CARE</span><h2>From a signal<br /><em>to shared understanding.</em></h2></header>
      <div className="oo-dept-record-method-grid">
        <article><span>01 / SOURCE</span><h3>Find the original record.</h3><p>Start with the paper, observatory, mission team or scientific institution closest to the evidence.</p></article>
        <article><span>02 / CONTEXT</span><h3>Understand the method.</h3><p>Ask what was measured, how uncertainty was handled and what the result can actually establish.</p></article>
        <article><span>03 / UPDATE</span><h3>Keep the record open.</h3><p>New observations can refine a result. Corrections and revised interpretations are part of scientific progress.</p></article>
      </div>
    </section>
  );
}

function UniversalRecordFeature({ image }: { image: NasaImage | null }) {
  return (
    <section className="oo-dept-special oo-dept-record-feature" aria-labelledby="record-feature-title">
      <figure>{image ? <a href={image.pageUrl} target="_blank" rel="noreferrer"><img src={image.imageUrl} alt="Earth seen from space" loading="lazy" decoding="async" /></a> : <div className="oo-dept-art-fallback">ONE PLANET · SHARED KNOWLEDGE</div>}<figcaption>{image ? <a href={image.pageUrl} target="_blank" rel="noreferrer">NASA archive · {image.title} ↗</a> : "EARTH · OUR SHARED HOME"}</figcaption></figure>
      <div><span className="kicker">A GLOBE-SPANNING RECORD</span><h2 id="record-feature-title">Humanity, seen<br /><em>as one developing story.</em></h2><p>From the natural systems that sustain life to the mathematical ideas and technologies that reshape society, discovery belongs to no single place or discipline.</p><p>We follow the record with context: who made a finding, how it was established, what remains uncertain and how it connects to the wider body of knowledge.</p></div>
    </section>
  );
}

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.prototype.hasOwnProperty.call(departments, slug)) notFound();

  const department = departments[slug as ArticleDepartment];
  const departmentImageQueries =
    slug === "frontier-tech" ? frontierFrames :
    slug === "tapestry-of-worlds" ? tapestryFrames : [];
  const [artwork, ...departmentImages] = await Promise.all([
    searchNasaImage(department.imageQuery),
    ...departmentImageQueries.map((frame) => searchNasaImage(frame.query)),
  ]);

  return (
    <main className={"oo-department-page oo-department-editorial oo-department-" + slug}>
      <header className="oo-department-hero">
        <div className="oo-department-hero-copy">
          <span className="kicker">{department.number} / ORBIT &amp; ORIGIN · DEPARTMENT</span>
          <h1>{department.title}</h1>
          <p className="oo-department-subtitle">{department.subtitle}</p>
          <p className="muted">{department.description}</p>
          <div className="oo-department-hero-actions"><Link href="/issues">Read the editions ↗</Link><Link href="/about">About the publication</Link></div>
        </div>
        <figure className="oo-department-art">
          {artwork ? <a href={artwork.pageUrl} target="_blank" rel="noreferrer"><img src={artwork.imageUrl} alt={department.imageAlt} fetchPriority="high" decoding="async" /></a> : <div className="oo-department-art-fallback"><span>ORBIT &amp; ORIGIN</span><strong>{department.title}</strong></div>}
          <figcaption>{artwork ? <>NASA Image and Video Library · <a href={artwork.pageUrl} target="_blank" rel="noreferrer">{artwork.title} ↗</a></> : "A department of ORBIT & ORIGIN"}</figcaption>
        </figure>
      </header>

      <section className="oo-department-themes" aria-label="Department coverage">
        {department.themes.map((theme, index) => <span key={theme}><small>0{index + 1}</small>{theme}</span>)}
      </section>

      <section className="oo-dept-statement" aria-label="Department perspective">
        <span className="kicker">THE EDITORIAL PERSPECTIVE / {department.number}</span>
        <p>{department.statement}</p>
      </section>

      <section className="oo-dept-highlights" aria-label="Areas of coverage">
        {department.highlights.map((item) => <article key={item.number}><span>{item.number}</span><h3>{item.title}</h3><p>{item.body}</p></article>)}
      </section>

      {slug === "tapestry-of-worlds" && <><TapestryBookFeature /><TapestryGallery items={departmentImages} /></>}
      {slug === "frontier-tech" && <FrontierGallery items={departmentImages} />}
      {slug === "universal-record" && <><UniversalRecordFeature image={artwork} /><UniversalRecordMethod /></>}

      <DepartmentKnowledgeDesk department={slug} />

      <footer className="oo-department-footer oo-department-footer-editorial"><div><span className="kicker">CONTINUE EXPLORING</span><h2>Follow the questions.<br /><em>Return to the evidence.</em></h2></div><div><Link href="/issues">Browse the issue archive ↗</Link><Link href="/special-issues">Explore Special Issues ↗</Link><Link href="/observatory">Enter the Science Observatory ↗</Link></div></footer>
    </main>
  );
}
