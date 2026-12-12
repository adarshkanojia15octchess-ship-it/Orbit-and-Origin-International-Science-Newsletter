import Link from "next/link";
import { notFound } from "next/navigation";
import { searchNasaImage, type NasaImage } from "@/lib/science/nasa-images";
import type { ArticleDepartment } from "@/lib/types";
import DepartmentKnowledgeDesk from "./knowledge-desk";
import styles from "./tapestry-premium.module.css";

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

type TapestryFrame = {
  title: string;
  label: string;
  query: string;
  alt: string;
  detail: string;
};

const tapestryOpeningFrames: TapestryFrame[] = [
  {
    title: "The Sun in high-energy light",
    label: "OUR STAR",
    query: "Solar Dynamics Observatory",
    alt: "The Sun observed in ultraviolet light by a NASA solar observatory",
    detail: "A star held in balance by gravity and the energy released through fusion.",
  },
  {
    title: "Earth, our pale blue world",
    label: "OUR HOME",
    query: "NASA Voyager 1 Pale Blue Dot Earth image",
    alt: "Earth appearing as a tiny pale blue point in a dark field",
    detail: "One small planet, with all known life, set against the scale of interplanetary space.",
  },
  {
    title: "Saturn and its rings",
    label: "RINGED WORLDS",
    query: "NASA Cassini Saturn rings backlit full planet image",
    alt: "Saturn and its rings observed by the Cassini spacecraft",
    detail: "A giant planet whose rings, moons and atmosphere form a changing system.",
  },
  {
    title: "A rover's view of Mars",
    label: "THE RED PLANET",
    query: "NASA Perseverance Mars Jezero crater landscape panorama",
    alt: "A Mars landscape photographed by the Perseverance rover",
    detail: "A nearby world explored through geology, chemistry and robotic observation.",
  },
];

const tapestryDeepFrames: TapestryFrame[] = [
  {
    title: "Storms on a giant planet",
    label: "JUPITER · ATMOSPHERES",
    query: "Juno Jupiter Great Red Spot",
    alt: "Jupiter's swirling cloud bands and Great Red Spot",
    detail: "A dynamic atmosphere on a scale that makes familiar weather systems look small.",
  },
  {
    title: "Galaxies in the deep field",
    label: "THE DISTANT UNIVERSE",
    query: "SMACS 0723",
    alt: "A deep field containing distant galaxies observed by the James Webb Space Telescope",
    detail: "A small patch of sky opens onto galaxies at very different distances and cosmic epochs.",
  },
  {
    title: "The shadow of a black hole",
    label: "GRAVITY · OPEN QUESTIONS",
    query: "NASA black hole visualization accretion disk",
    alt: "A NASA visualization of the bright accretion flow and warped light around a black hole",
    detail: "Observations and relativity meet at one of the most extreme environments in the Universe.",
  },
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

function TapestryOpening({
  artwork,
  images,
}: {
  artwork: NasaImage | null;
  images: (NasaImage | null)[];
}) {
  return (
    <section className={styles.opening} aria-labelledby="tapestry-opening-title">
      <div className={styles.openingHead}>
        <div className={styles.openingCopy}>
          <span className={styles.overline}>ORBIT &amp; ORIGIN · THE COSMIC ATLAS / 01</span>
          <p className={styles.openingEyebrow}>A SCIENCE-LED JOURNEY THROUGH WORLDS</p>
          <h1 id="tapestry-opening-title">Tapestry<br /><em>of Worlds.</em></h1>
          <p className={styles.openingDeck}>
            Begin with the Sun and the worlds that travel around it. Then move outward—to stellar nurseries, distant galaxies, black holes and the questions that still stretch beyond our observations.
          </p>
          <p className={styles.openingNote}>
            An image-led astronomy journey inspired by <em>Tapestry of Worlds: Beyond Solar System and Universe</em>.
          </p>
          <div className={styles.openingAuthors}>
            <span>THE BOOK · A COLLABORATIVE ASTRONOMY PROJECT</span>
            <strong>Adarsh Kanojia</strong>
            <i>Author</i>
            <b>&amp;</b>
            <strong>Rishi K. Pal</strong>
            <i>Co-author</i>
          </div>
          <div className={styles.openingActions}>
            <a href="#tapestry-book">Meet the book <span aria-hidden="true">↘</span></a>
            <a href="#tapestry-visual-atlas">Explore the visual atlas <span aria-hidden="true">↘</span></a>
          </div>
        </div>
        <aside className={styles.openingAside} aria-label="Featured astronomical image">
          <figure className={styles.openingVisual}>
            {artwork ? (
              <a href={artwork.pageUrl} target="_blank" rel="noreferrer" aria-label={"Open NASA source record: " + artwork.title}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={artwork.imageUrl} alt="A star-forming nebula captured by a NASA space telescope" fetchPriority="high" decoding="async" />
              </a>
            ) : (
              <div className={styles.collageFallback}>
                <span>01 / STELLAR NURSERIES</span>
                <strong>Where stars begin</strong>
              </div>
            )}
            <figcaption>
              <span>01 / STELLAR NURSERIES</span>
              {artwork ? <a href={artwork.pageUrl} target="_blank" rel="noreferrer">View NASA source ↗</a> : <small>NASA IMAGE ARCHIVE</small>}
            </figcaption>
          </figure>
          <div className={styles.openingAsideMeta}>
            <span>FROM OUR SOLAR NEIGHBOURHOOD</span>
            <strong>to the observable Universe</strong>
            <p>PLANETS · STARS · NEBULAE · GALAXIES · GRAVITY</p>
          </div>
        </aside>
      </div>
      <div className={styles.collageHeading}>
        <div>
          <span className={styles.overline}>THE COSMIC ATLAS / FIRST LOOK</span>
          <h2>Worlds at <em>a glance.</em></h2>
        </div>
        <p>Four starting points for a much larger journey—from our nearest star to the worlds and landscapes explored by spacecraft.</p>
      </div>
      <div className={styles.collage} aria-label="NASA-sourced visual introduction to the Solar System">
        {tapestryOpeningFrames.map((frame, index) => {
          const image = images[index] ?? null;
          return (
            <figure className={styles.collageTile} key={frame.label}>
              {image ? (
                <a href={image.pageUrl} target="_blank" rel="noreferrer" aria-label={"Open NASA source record: " + image.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.imageUrl} alt={frame.alt} loading="lazy" decoding="async" />
                </a>
              ) : (
                <div className={styles.collageFallback}>
                  <span>0{index + 2} / COSMIC ATLAS</span>
                  <strong>{frame.label}</strong>
                </div>
              )}
              <figcaption>
                <span>0{index + 2} / {frame.label}</span>
                {image ? <a href={image.pageUrl} target="_blank" rel="noreferrer">NASA record ↗</a> : <small>IMAGE ARCHIVE</small>}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <div className={styles.openingFoot}>
        <span>OBSERVE / QUESTION / UNDERSTAND</span>
        <p>Follow the evidence from familiar worlds to the frontiers of cosmic discovery.</p>
        <small>NASA imagery · Original archive records linked · ORBIT &amp; ORIGIN is independent and not affiliated with NASA</small>
      </div>
    </section>
  );
}

function TapestryBookFeature() {
  return (
    <section className={styles.bookFeature} id="tapestry-book" aria-labelledby="tapestry-book-title">
      <div className={styles.bookCoverPanel}>
        <span className={styles.bookIndex}>THE BOOK / 001</span>
        <div className={styles.bookCoverFrame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={bookCover} alt="Cover of Tapestry of Worlds: Beyond Solar System and Universe by Adarsh Kanojia and Rishi K. Pal" width="1000" height="1376" loading="lazy" decoding="async" />
        </div>
        <span className={styles.bookCoverCaption}>A COLLABORATIVE ASTRONOMY BOOK</span>
      </div>
      <div className={styles.bookCopy}>
        <span className={styles.overline}>A BOOK AT THE HEART OF THIS DEPARTMENT</span>
        <h2 id="tapestry-book-title">A shared journey<br /><em>through the cosmos.</em></h2>
        <p>
          <em>Tapestry of Worlds: Beyond Solar System and Universe</em> brings together planetary portraits, the story of cosmic origins and questions about the wider Universe. Its path moves from the familiar worlds around our Sun toward the distant structures and extreme phenomena that challenge our understanding.
        </p>
        <div className={styles.authorCredits}>
          <div><span>AUTHOR</span><strong>Adarsh Kanojia</strong></div>
          <div><span>CO-AUTHOR</span><strong>Rishi K. Pal</strong></div>
        </div>
        <div className={styles.bookFacts}>
          <span><b>269</b> PAGES</span>
          <span><b>8 × 11</b> INCHES</span>
          <span><b>ENGLISH</b> PAPERBACK</span>
        </div>
        <a className={styles.bookLink} href={bookUrl} target="_blank" rel="noopener noreferrer">View the published book ↗</a>
        <p className={styles.bookDisclaimer}>This department is an editorial companion to the book, with additional NASA-sourced imagery and links to original archive records.</p>
      </div>
    </section>
  );
}

const tapestryJourney = [
  {
    number: "01",
    label: "COSMIC BEGINNINGS",
    title: "Origins and our star",
    chapters: ["Chaotic Origins", "Yellow Giant, Our Sun"],
    detail: "Start with the early Universe, then turn toward the star whose gravity and energy shape our planetary neighbourhood.",
  },
  {
    number: "02",
    label: "THE PLANETARY FAMILY",
    title: "Worlds around the Sun",
    chapters: ["Mercury · Venus · Earth · Mars", "Jupiter · Saturn · Uranus · Neptune", "Dwarf planets"],
    detail: "Compare rocky planets, giant worlds, rings, atmospheres and the smaller bodies beyond the familiar eight.",
  },
  {
    number: "03",
    label: "BEYOND THE SOLAR SYSTEM",
    title: "A wider cosmic horizon",
    chapters: ["Tapestry of the Universe", "Are We Alone?", "Steps into the Celestial Sea"],
    detail: "Move from our local system to galaxies, the large-scale Universe and the search for life beyond Earth.",
  },
  {
    number: "04",
    label: "LIGHT AND GRAVITY",
    title: "Nebulae and black holes",
    chapters: ["Dreamers of Light, Nebulae", "Dark Hearts of the Universe"],
    detail: "Explore regions where stars are born or leave remnants, and where gravity pushes familiar physics to its limits.",
  },
  {
    number: "05",
    label: "THE READER'S TOOLKIT",
    title: "Codes, facts and questions",
    chapters: ["Appendix", "The Cosmic Codes", "Facts", "Quiz Time!"],
    detail: "Finish with reference material, compact ideas and a chance to test what stayed with you.",
  },
];

function TapestryJourney() {
  return (
    <section className={styles.journey} aria-labelledby="tapestry-journey-title">
      <header className={styles.sectionHeading}>
        <div>
          <span className={styles.overline}>THE BOOK&apos;S CONTENT MAP</span>
          <h2 id="tapestry-journey-title">Five movements.<br /><em>One connected Universe.</em></h2>
        </div>
        <p>The department follows the book&apos;s progression—from origins and planetary worlds to deeper cosmic questions. These are reading paths, not separate or disconnected subjects.</p>
      </header>
      <div className={styles.journeyGrid}>
        {tapestryJourney.map((step) => (
          <article className={styles.journeyCard} key={step.number}>
            <span className={styles.journeyNumber}>{step.number}</span>
            <span className={styles.journeyLabel}>{step.label}</span>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
            <div className={styles.chapterList}>
              {step.chapters.map((chapter) => <span key={chapter}>{chapter}</span>)}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function TapestryGallery({ items }: { items: (NasaImage | null)[] }) {
  return (
    <section className={styles.atlas} id="tapestry-visual-atlas" aria-labelledby="tapestry-gallery-title">
      <header className={styles.sectionHeading}>
        <div>
          <span className={styles.overline}>THE DEEPER UNIVERSE / VISUAL ATLAS</span>
          <h2 id="tapestry-gallery-title">Look beyond.<br /><em>Keep asking.</em></h2>
        </div>
        <p>Giant-planet weather, distant galaxies and the dark influence of gravity: three windows into subjects explored in the book and its wider scientific context.</p>
      </header>
      <div className={styles.atlasGrid}>
        {tapestryDeepFrames.map((frame, index) => {
          const image = items[index] ?? null;
          return (
            <article className={styles.atlasCard} key={frame.label}>
              <figure className={styles.atlasFigure}>
                {image ? (
                  <a href={image.pageUrl} target="_blank" rel="noreferrer" aria-label={"Open NASA source record: " + image.title}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={image.imageUrl} alt={frame.alt} loading="lazy" decoding="async" />
                  </a>
                ) : <div className={styles.collageFallback}><span>{frame.label}</span><strong>{frame.title}</strong></div>}
                <figcaption><span>0{index + 1} / {frame.label}</span>{image && <a href={image.pageUrl} target="_blank" rel="noreferrer">NASA source ↗</a>}</figcaption>
              </figure>
              <div className={styles.atlasCopy}>
                <h3>{frame.title}</h3>
                <p>{frame.detail}</p>
                {image && <small>IMAGE: {image.title}</small>}
              </div>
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

const TAPESTRY_IMAGE_DEADLINE_MS = 4500;

export default async function DepartmentPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!Object.prototype.hasOwnProperty.call(departments, slug)) notFound();

  const department = departments[slug as ArticleDepartment];
  let artwork: NasaImage | null = null;
  let departmentImages: (NasaImage | null)[] = [];

  if (slug === "tapestry-of-worlds") {
    const controller = new AbortController();
    const deadline = setTimeout(
      () => controller.abort(new Error("Tapestry NASA image deadline reached")),
      TAPESTRY_IMAGE_DEADLINE_MS,
    );
    const imageWithFallback = async (queries: string[]) => {
      for (const query of queries) {
        if (controller.signal.aborted) return null;
        const image = await searchNasaImage(query, controller.signal);
        if (image) return image;
      }
      return null;
    };

    try {
      const [openingArtwork, ...tapestryImages] = await Promise.all([
        imageWithFallback(["Carina Nebula", "Pillars of Creation"]),
        ...tapestryOpeningFrames.map((frame) => imageWithFallback(
          frame.label === "OUR STAR" ? ["Solar Dynamics Observatory", "Sun"] : [frame.query]
        )),
        ...tapestryDeepFrames.map((frame) => imageWithFallback([frame.query])),
      ]);
      artwork = openingArtwork;
      departmentImages = tapestryImages;
    } finally {
      clearTimeout(deadline);
      if (!controller.signal.aborted) controller.abort();
    }
  } else {
    const departmentImageQueries = slug === "frontier-tech" ? frontierFrames : [];
    const images = await Promise.all([
      searchNasaImage(department.imageQuery),
      ...departmentImageQueries.map((frame) => searchNasaImage(frame.query)),
    ]);
    artwork = images[0] ?? null;
    departmentImages = images.slice(1);
  }

  return (
    <main className={"oo-department-page oo-department-editorial oo-department-" + slug}>
      {slug === "tapestry-of-worlds" ? (
        <TapestryOpening artwork={artwork} images={departmentImages.slice(0, 4)} />
      ) : (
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
      )}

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

      {slug === "tapestry-of-worlds" && <>
        <TapestryBookFeature />
        <TapestryJourney />
        <TapestryGallery items={departmentImages.slice(4)} />
      </>}
      {slug === "frontier-tech" && <FrontierGallery items={departmentImages} />}
      {slug === "universal-record" && <><UniversalRecordFeature image={artwork} /><UniversalRecordMethod /></>}

      <DepartmentKnowledgeDesk department={slug} />

      <footer className="oo-department-footer oo-department-footer-editorial"><div><span className="kicker">CONTINUE EXPLORING</span><h2>Follow the questions.<br /><em>Return to the evidence.</em></h2></div><div><Link href="/issues">Browse the issue archive ↗</Link><Link href="/special-issues">Explore Special Issues ↗</Link><Link href="/observatory">Enter the Science Observatory ↗</Link></div></footer>
    </main>
  );
}
