import { Suspense } from "react";
import Link from "next/link";
import { searchNasaImages, type NasaImage } from "@/lib/science/nasa-images";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export const metadata = {
  title: "Visual Archive",
  description: "A growing, source-linked visual archive of galaxies, worlds, scientific instruments and our planet.",
};

const collection = [
  { number:"01", category:"THE DEEP COSMOS", title:"Galaxies at the edge of view", detail:"Deep-field observations reveal that apparently dark patches of sky can contain thousands of distant galaxies.", query:"NASA James Webb deep field galaxies galaxy cluster", alt:"Distant galaxies in a deep-field space telescope observation" },
  { number:"02", category:"STELLAR LANDSCAPES", title:"Where stars take shape", detail:"Nebulae are places where gas, dust, radiation and gravity interact.", query:"NASA Hubble nebula star formation pillars of creation", alt:"A nebula and star-forming region observed by a space telescope" },
  { number:"03", category:"PLANETARY WORLDS", title:"Saturn and its rings", detail:"A close look at a giant planet whose rings, moons and atmosphere form a connected dynamical system.", query:"NASA Cassini Saturn rings full planet", alt:"Saturn and its rings photographed by the Cassini mission" },
  { number:"04", category:"PLANETARY EXPLORATION", title:"A field view from Mars", detail:"Robotic explorers turn another world into a place that can be mapped, measured and studied in detail.", query:"NASA Mars Perseverance rover landscape panorama", alt:"The Martian landscape photographed by a NASA rover" },
  { number:"05", category:"OUR HOME PLANET", title:"Earth, seen from space", detail:"Orbital observations help us study oceans, clouds, land, weather and the interconnected systems of Earth.", query:"NASA Blue Marble Earth full planet from space", alt:"Earth seen from space" },
  { number:"06", category:"THE TOOLS OF DISCOVERY", title:"Engineering a new view", detail:"Telescopes and spacecraft are carefully engineered systems: optics, structures, thermal design and instruments working together.", query:"NASA James Webb Space Telescope mirror engineering clean room", alt:"Space telescope engineering and mirror assembly" },
  { number:"07", category:"THE SUN", title:"Studying our nearest star", detail:"Solar missions measure the environment around the Sun and investigate how it drives space weather.", query:"NASA Parker Solar Probe spacecraft Sun corona", alt:"NASA solar exploration spacecraft" },
];

type VisualArchiveCardsProps = {
  images: (NasaImage | null)[];
  pending?: boolean;
};

function VisualArchiveCards({ images, pending = false }: VisualArchiveCardsProps) {
  return (
    <section className="oo-gallery-grid" aria-label="Visual archive collection" aria-busy={pending}>
      {collection.map((item, index) => {
        const image = images[index] ?? null;
        return (
          <article className={"oo-gallery-card oo-gallery-card-" + item.number} key={item.number}>
            <figure>
              {image ? (
                <a className="oo-gallery-image-link" href={image.pageUrl} target="_blank" rel="noreferrer" aria-label={"Open original NASA record for " + image.title}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.imageUrl} alt={item.alt} loading={index < 2 ? "eager" : "lazy"} decoding="async" />
                </a>
              ) : (
                <div className={"oo-gallery-fallback" + (pending ? " is-loading" : "")}>
                  <span>{pending ? "NASA IMAGE ARCHIVE" : "ORBIT & ORIGIN"}</span>
                  <strong>{item.category}</strong>
                  {pending && <small>Retrieving the original image record…</small>}
                </div>
              )}
              <figcaption><span>{item.number} / {item.category}</span><span>VISUAL RECORD</span></figcaption>
            </figure>
            <div className="oo-gallery-card-copy">
              <h2>{item.title}</h2>
              <p>{item.detail}</p>
              {image ? (
                <a href={image.pageUrl} target="_blank" rel="noreferrer">
                  NASA image record ↗ <small>{image.title}</small>
                </a>
              ) : (
                <span className="oo-gallery-source-pending">
                  {pending ? "Loading NASA source…" : "Source image temporarily unavailable"}
                </span>
              )}
            </div>
          </article>
        );
      })}
    </section>
  );
}

async function VisualArchiveResults() {
  const images = await searchNasaImages(collection.map((item) => item.query), 4500);
  return <VisualArchiveCards images={images} />;
}

const pendingImages: (NasaImage | null)[] = collection.map(() => null);

export default function VisualArchivePage() {
  return (
    <main className="oo-gallery-page">
      <header className="oo-gallery-hero">
        <div className="oo-gallery-hero-copy">
          <span className="kicker">ORBIT &amp; ORIGIN · VISUAL DEPARTMENT</span>
          <h1>Look closer.<br /><em>Keep the record.</em></h1>
          <p>A growing visual collection of the cosmos, our planetary neighbours, the instruments of discovery and the world we share. Each image leads back to its original NASA Image and Video Library record.</p>
          <div className="oo-gallery-hero-meta"><span>07 COLLECTION THEMES</span><span>ORIGINAL SOURCE LINKS</span><span>NASA IMAGE LIBRARY</span></div>
        </div>
        <div className="oo-gallery-hero-aside">
          <span>THE VISUAL ARCHIVE / 001</span>
          <p>Every frame is an invitation to ask a better question. Every credit is part of the record.</p>
          <Link href="/science-desk">Continue to the Science Desk ↗</Link>
        </div>
      </header>
      <section className="oo-gallery-intro" aria-labelledby="oo-gallery-intro-title">
        <div><span className="kicker">A COLLECTION THAT GROWS</span><h2 id="oo-gallery-intro-title">The universe, <em>in view.</em></h2></div>
        <p>Browse by theme, follow the source record and return as new visual collections are added alongside future editions. We favour original mission and observatory imagery, with attribution kept close to every frame.</p>
      </section>
      <Suspense fallback={<VisualArchiveCards images={pendingImages} pending />}>
        <VisualArchiveResults />
      </Suspense>
      <section className="oo-gallery-principle">
        <span className="kicker">OUR VISUAL STANDARD</span>
        <p>Images should do more than decorate a page. We keep the original record, credit and scientific context close—so that a striking view remains connected to the evidence behind it.</p>
        <Link href="/editorial-standards">Read our editorial standards ↗</Link>
      </section>
    </main>
  );
}
