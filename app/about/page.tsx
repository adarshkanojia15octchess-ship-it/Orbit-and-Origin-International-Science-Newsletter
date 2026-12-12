import Link from "next/link";
import Image from "next/image";
import { keepReaderInIssueLibrary } from "@/lib/auth/reader-access";
import { searchNasaImage } from "@/lib/science/nasa-images";

export const metadata = {
  title: "About ORBIT & ORIGIN",
  description: "The story, purpose and editorial principles behind ORBIT & ORIGIN — an independent science publication open to curiosity and committed to evidence.",
};

const departments = [
  {
    number: "01",
    name: "Tapestry of Worlds",
    theme: "THE COSMOS",
    description: "Astronomy, astrophysics, cosmology, planetary science and space exploration — from nearby worlds to the large-scale Universe.",
    href: "/departments/tapestry-of-worlds",
    imageQuery: "NASA James Webb deep field galaxies nebula",
  },
  {
    number: "02",
    name: "Frontier Tech",
    theme: "THE TOOLS OF DISCOVERY",
    description: "The instruments, engineering, computing and emerging technologies that extend what humanity can observe, measure and build.",
    href: "/departments/frontier-tech",
    imageQuery: "NASA James Webb Space Telescope engineering mirror clean room",
  },
  {
    number: "03",
    name: "The Universal Record",
    theme: "THE RECORD OF DISCOVERY",
    description: "Research, scientific milestones and discoveries placed in context — what happened, what the evidence says and why it matters.",
    href: "/departments/universal-record",
    imageQuery: "NASA Earth from space blue marble earth observation",
  },
];

const principles = [
  { number: "01 / EVIDENCE", title: "Begin with what can be checked.", body: "Important claims should lead back to research papers, mission teams, observatories, scientific institutions or other credible sources." },
  { number: "02 / CLARITY", title: "Make difficult ideas approachable.", body: "We explain without talking down to readers, and simplify language without flattening the science." },
  { number: "03 / CONTEXT", title: "Look beyond the headline.", body: "We ask how a result was obtained, how it fits with existing knowledge and which questions remain open." },
  { number: "04 / HUMILITY", title: "Stay ready to learn again.", body: "Evidence can change what we think. We distinguish established findings from interpretation, uncertainty and speculation." },
];

export default async function AboutPage() {
  await keepReaderInIssueLibrary();

  const [deepField, instruments, earth] = await Promise.all([
    searchNasaImage("NASA Hubble deep field galaxies wide view"),
    searchNasaImage("NASA space telescope engineering instrument spacecraft"),
    searchNasaImage("NASA Earth from space blue marble full globe"),
  ]);

  const departmentPhotos = [deepField, instruments, earth];

  const photoEssay = [
    { image: deepField, number: "01", title: "A universe still unfolding", label: "THE COSMOS", alt: "Distant galaxies in a deep-field observation" },
    { image: instruments, number: "02", title: "The means to see farther", label: "FRONTIER TECHNOLOGY", alt: "A space telescope or scientific instrument" },
    { image: earth, number: "03", title: "One world, many questions", label: "OUR SHARED HOME", alt: "Earth observed from space" },
  ];

  return (
    <main className="oo-about-page oo-about-editorial">
      <section className="oo-about-editorial-hero" aria-labelledby="about-title">
        <div className="oo-about-editorial-copy">
          <span className="kicker">ABOUT THE PUBLICATION · EST. 2026</span>
          <p className="oo-about-overline">OPEN TO CURIOSITY. COMMITTED TO EVIDENCE.</p>
          <h1 id="about-title">Look closely.<br /><em>Keep learning.</em></h1>
          <p className="oo-about-lede">
            ORBIT &amp; ORIGIN is an independent science publication built around a simple habit: looking up, asking why and following the evidence. We explore astronomy, technology and the discoveries that help us understand our place in the Universe.
          </p>
          <div className="oo-about-actions">
            <Link className="primary-link" href="/issues">Explore the editions ↗</Link>
            <Link className="oo-about-text-link" href="/editorial-standards">Our editorial standards</Link>
          </div>
        </div>
        <figure className="oo-about-hero-photo">
          {deepField ? <a href={deepField.pageUrl} target="_blank" rel="noreferrer"><img src={deepField.imageUrl} alt="A deep-field view of distant galaxies" fetchPriority="high" decoding="async" /></a> : <div className="oo-about-photo-fallback">THE UNIVERSE, IN VIEW</div>}
          <figcaption><span>01 / OBSERVE · QUESTION · UNDERSTAND</span>{deepField && <a href={deepField.pageUrl} target="_blank" rel="noreferrer">NASA archive · {deepField.title} ↗</a>}</figcaption>
        </figure>
      </section>

      <section className="oo-about-manifesto oo-about-manifesto-editorial" aria-label="Our guiding idea">
        <span className="kicker">WHY WE EXIST</span>
        <p>Science is not only a collection of answers. It is a way of asking better questions — and learning to change our minds when the evidence asks us to.</p>
        <small>OUR POINT OF VIEW / 001</small>
      </section>

      <section className="oo-about-photo-story" aria-labelledby="about-photo-story-title">
        <header className="oo-about-editorial-heading">
          <div><span className="kicker">A WORLD WORTH LOOKING AT</span><h2 id="about-photo-story-title">Wonder is a beginning.<br /><em>Understanding is a practice.</em></h2></div>
          <p>We observe the natural world, build tools to investigate it and keep a record of what humanity discovers. Each photograph opens a door to a much larger story.</p>
        </header>
        <div className="oo-about-photo-grid">
          {photoEssay.map((item, index) => (
            <figure className={"oo-about-photo-card oo-about-photo-card-" + item.number} key={item.number}>
              {item.image ? <a href={item.image.pageUrl} target="_blank" rel="noreferrer"><img src={item.image.imageUrl} alt={item.alt} loading="lazy" decoding="async" /></a> : <div className="oo-about-photo-fallback">{item.label}</div>}
              <figcaption><span>{item.number} / {item.label}</span><strong>{item.title}</strong>{item.image && <a href={item.image.pageUrl} target="_blank" rel="noreferrer">NASA Image and Video Library · {item.image.title} ↗</a>}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="oo-about-section oo-about-departments-editorial" aria-labelledby="departments-title">
        <div className="oo-about-section-heading">
          <div><span className="kicker">THREE EDITORIAL DEPARTMENTS</span><h2 id="departments-title">Three ways in.<br /><em>One expanding picture.</em></h2></div>
          <p>Each department has its own perspective. Together they connect the Universe, the tools that help us study it and the shared record of scientific progress.</p>
        </div>
        <div className="oo-about-departments oo-about-photo-departments">
          {departments.map((department, index) => {
            const image = departmentPhotos[index];
            return (
              <article className="oo-about-department" key={department.number}>
                <div className="oo-about-dept-photo">
                  {image ? <a href={image.pageUrl} target="_blank" rel="noreferrer"><img src={image.imageUrl} alt={department.name + " editorial imagery"} loading="lazy" decoding="async" /></a> : <div className="oo-about-photo-fallback">{department.theme}</div>}
                  <span>{department.number} / 03</span>
                </div>
                <span className="oo-about-dept-number">{department.number} / {department.theme}</span>
                <h3>{department.name}</h3>
                <p>{department.description}</p>
                <Link href={department.href}>Explore department <span aria-hidden="true">↗</span></Link>
              </article>
            );
          })}
        </div>
      </section>

      <section className="oo-about-method oo-about-method-editorial" aria-labelledby="method-title">
        <div className="oo-about-method-heading">
          <span className="kicker">HOW WE APPROACH SCIENCE</span>
          <h2 id="method-title">Ambition with care.<br /><em>Wonder with evidence.</em></h2>
          <p>We are learning as we build. Our responsibility is to communicate clearly, check what we publish and be open about what is not yet known.</p>
          <Link className="oo-about-text-link" href="/editorial-standards">Read the full editorial standards ↗</Link>
        </div>
        <div className="oo-about-principles">
          {principles.map((principle) => (
            <article className="oo-about-principle" key={principle.number}>
              <span>{principle.number}</span>
              <div><h3>{principle.title}</h3><p>{principle.body}</p></div>
            </article>
          ))}
        </div>
      </section>

      <section className="oo-about-identity" aria-labelledby="oo-about-identity-title">
        <div className="oo-about-identity-mark">
          <Image src="/images/orbit-origin-mark.webp" alt="The ORBIT & ORIGIN emblem: a luminous central octagon surrounded by concentric orbital paths and radial antenna-like lines." width={420} height={420} />
          <span>THE ORBIT &amp; ORIGIN EMBLEM</span>
        </div>
        <div className="oo-about-identity-copy">
          <span className="kicker">A MARK OF EXPLORATION</span>
          <h2 id="oo-about-identity-title">A small mark.<br /><em>A wide horizon.</em></h2>
          <p>Our emblem is an original, Sputnik-inspired interpretation of the early satellite age: a reminder of the moment humanity began extending its instruments and questions beyond Earth.</p>
          <p>The central light represents curiosity at the heart of discovery. The surrounding octagonal paths suggest orbits, measurement and successive layers of understanding; the outward lines nod to antennas and signals reaching into the unknown. Together, they express the publication’s point of view: explore widely, observe carefully and keep the evidence in view.</p>
          <p className="oo-about-identity-note">Inspired by the spirit of Sputnik—not a reproduction of the historical spacecraft.</p>
          <Link className="oo-about-text-link" href="/gallery">Explore the Visual Archive ↗</Link>
        </div>
      </section>

      <section className="oo-about-founder oo-about-founder-editorial" aria-labelledby="founder-title">
        <div className="oo-about-founder-art">
          <img src="/images/founder-portrait.png" alt="Portrait of ORBIT & ORIGIN founder and editor Adarsh Kanojia" loading="lazy" />
          <span>FOUNDER &amp; EDITOR-IN-CHIEF</span>
        </div>
        <div className="oo-about-founder-copy">
          <span className="kicker">THE PERSON BEHIND THE PUBLICATION</span>
          <h2 id="founder-title">A curiosity that<br /><em>became a shared project.</em></h2>
          <p>ORBIT &amp; ORIGIN was founded by Adarsh Kanojia, a student with a deep interest in astronomy, astrophysics and the wider scientific enterprise. It began with the desire to explore those interests more carefully and to make that exploration welcoming to other curious readers.</p>
          <p>The work is a continuing process: observe, question, study, improve and try again. The aim is not to appear to know everything. It is to keep becoming better-informed through honest inquiry.</p>
          <Link className="primary-link" href="/about/founder">Meet the founder ↗</Link>
        </div>
      </section>

      <section className="oo-about-closing oo-about-closing-editorial">
        <span className="kicker">ORBIT &amp; ORIGIN</span>
        <h2>Look further.<br /><em>Become more curious.</em></h2>
        <p>Open to curiosity. Committed to evidence.</p>
        <Link className="primary-link" href="/issues">Begin exploring ↗</Link>
      </section>
    </main>
  );
}
