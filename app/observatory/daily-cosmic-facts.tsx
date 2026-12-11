import { searchNasaImage, type NasaImage } from "@/lib/science/nasa-images";

/* eslint-disable @next/next/no-img-element */

type Fact = {
  title: string;
  statement: string;
  context: string;
  formula?: string;
  imageQuery: string;
  sourceLabel: string;
  sourceUrl: string;
};

type Level = {
  name: string;
  descriptor: string;
  facts: Fact[];
};

const levels: Level[] = [
  {
    name: "Foundation",
    descriptor: "Start with the scale of our neighbourhood.",
    facts: [
      {
        title: "The Moon is farther away than it looks.",
        statement: "The Moon is about 384,400 kilometres from Earth on average — roughly 30 Earth-sized planets could fit in the gap.",
        context: "Its orbit is elliptical, so the actual distance changes through the month. The quoted value is a mean, not a fixed separation.",
        formula: "mean distance ≈ 384,400 km",
        imageQuery: "NASA full Moon lunar surface Earth Moon distance",
        sourceLabel: "NASA · Moon facts",
        sourceUrl: "https://science.nasa.gov/moon/facts/",
      },
      {
        title: "One astronomical unit is an Earth–Sun distance.",
        statement: "The astronomical unit (AU) is defined as exactly 149,597,870.7 kilometres. It gives astronomers a convenient scale for the Solar System.",
        context: "Planetary distances vary as planets move along their orbits. One AU is the exact unit definition, not every planet's instantaneous distance.",
        formula: "1 AU = 149,597,870.7 km",
        imageQuery: "NASA Earth and Sun from space Solar System",
        sourceLabel: "NASA · Facts about Earth",
        sourceUrl: "https://science.nasa.gov/earth/facts/",
      },
      {
        title: "Sunlight has a travel time.",
        statement: "Light from the Sun takes about 8.3 minutes to reach Earth. Looking at the Sun means seeing it as it was a little over eight minutes ago.",
        context: "The time follows from the Earth–Sun distance divided by the speed of light. Radio signals between Earth and spacecraft have the same one-way light-time delay.",
        formula: "t = d ÷ c",
        imageQuery: "NASA Sun solar corona full disk solar imagery",
        sourceLabel: "NASA · Solar System distances",
        sourceUrl: "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-1/",
      },
      {
        title: "An Earth year contains a quarter-day extra.",
        statement: "Earth's orbital year is about 365.25 days. The extra quarter-day is why the calendar uses leap years to stay aligned with the seasons.",
        context: "The civil calendar is a carefully designed approximation to Earth's orbit, rather than a perfect count of whole days.",
        formula: "1 year ≈ 365.25 days",
        imageQuery: "NASA Earth seasons axial tilt view from space",
        sourceLabel: "NASA · Facts about Earth",
        sourceUrl: "https://science.nasa.gov/earth/facts/",
      },
      {
        title: "The Moon keeps nearly the same face toward Earth.",
        statement: "The Moon rotates once in about the same time it takes to orbit Earth. This synchronous rotation is why the same lunar hemisphere generally faces us.",
        context: "The far side is not permanently dark: it receives sunlight during the lunar day just like the near side.",
        formula: "rotation period ≈ orbital period",
        imageQuery: "NASA Lunar Reconnaissance Orbiter far side of the Moon",
        sourceLabel: "NASA · Moon facts",
        sourceUrl: "https://science.nasa.gov/moon/facts/",
      },
    ],
  },
  {
    name: "Core idea",
    descriptor: "Connect the facts to motion and measurement.",
    facts: [
      {
        title: "Earth travels around the Sun at nearly 30 km/s.",
        statement: "NASA lists Earth's mean orbital speed at about 29.78 kilometres per second — more than 100,000 kilometres per hour.",
        context: "The speed is not perfectly constant. Earth moves faster near perihelion and slower near aphelion because its orbit is slightly elliptical.",
        formula: "v̄ ≈ 29.78 km/s",
        imageQuery: "NASA Earth orbit Sun Solar System illustration",
        sourceLabel: "NASA · Solar System data",
        sourceUrl: "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/",
      },
      {
        title: "A year on Mercury is shorter than three Earth months.",
        statement: "Mercury completes one orbit around the Sun in about 88 Earth days.",
        context: "Its close orbit means it moves around the Sun much more quickly than Earth. Its rotation period is a different quantity from its orbital period.",
        formula: "Mercury year ≈ 88 Earth days",
        imageQuery: "NASA MESSENGER Mercury planet global image",
        sourceLabel: "NASA · Solar System data",
        sourceUrl: "https://science.nasa.gov/learn/basics-of-space-flight/chapter1-2/",
      },
      {
        title: "Mars orbits at about one and a half AU.",
        statement: "Mars's mean distance from the Sun is about 1.524 AU, compared with Earth's 1 AU.",
        context: "An AU is a distance unit. It does not mean Mars is always exactly 1.524 AU from the Sun, because the orbit is elliptical.",
        formula: "a(Mars) ≈ 1.524 AU",
        imageQuery: "NASA Mars full globe planet image",
        sourceLabel: "NASA · Solar System planet data",
        sourceUrl: "https://science.nasa.gov/solar-system/planet-sizes-and-locations-in-our-solar-system/",
      },
      {
        title: "The Webb telescope's mirror is made from 18 segments.",
        statement: "The James Webb Space Telescope's primary mirror is a hexagonal array of 18 individual segments, forming a mirror about 6.5 metres across.",
        context: "The segments were designed to unfold in space and align as one optical surface after launch.",
        formula: "18 segments · ~6.5 m across",
        imageQuery: "NASA James Webb Space Telescope 18 gold mirror segments",
        sourceLabel: "NASA · Webb fact sheet",
        sourceUrl: "https://science.nasa.gov/mission/webb/fact-sheet/",
      },
      {
        title: "Webb works around the Sun–Earth L2 region.",
        statement: "Webb operates near the second Sun–Earth Lagrange point, about 1.5 million kilometres from Earth.",
        context: "This location helps the telescope keep the Sun, Earth and Moon on the same side of its sunshield while it observes the deep sky.",
        formula: "Earth–L2 distance ≈ 1.5 million km",
        imageQuery: "NASA James Webb Space Telescope Sun Earth L2 orbit diagram",
        sourceLabel: "NASA · About Webb",
        sourceUrl: "https://science.nasa.gov/asset/webb/about-the-james-webb-space-telescope/",
      },
    ],
  },
  {
    name: "Intermediate",
    descriptor: "Use equations to infer what cannot be measured directly.",
    facts: [
      {
        title: "Kepler's third law links orbital size to orbital time.",
        statement: "For objects orbiting the Sun, when the period is measured in years and the semi-major axis in AU, the relation becomes a simple square–cube rule.",
        context: "A larger orbit generally means a longer year. Newton later showed how the masses of the bodies enter the more general form.",
        formula: "P² = a³",
        imageQuery: "NASA Kepler planetary orbits elliptical orbit illustration",
        sourceLabel: "NASA · Orbits and Kepler's laws",
        sourceUrl: "https://science.nasa.gov/solar-system/orbits-and-keplers-laws/",
      },
      {
        title: "An exoplanet transit reveals a planet's size.",
        statement: "In a simplified transit model, the fractional drop in a star's brightness is approximately the ratio of the planet's projected area to the star's projected area.",
        context: "This approximation assumes a small planet and a uniform stellar disc. Real analyses account for limb darkening, orbital geometry and instrument effects.",
        formula: "δ ≈ (Rₚ / R★)²",
        imageQuery: "NASA exoplanet transit method planet crossing star illustration",
        sourceLabel: "NASA · Exoplanet Watch glossary",
        sourceUrl: "https://science.nasa.gov/citizen-science/exoplanet-watch/exoplanet-watch-glossary/",
      },
      {
        title: "The expansion of space links distance and recession speed.",
        statement: "For sufficiently distant galaxies in the nearby-universe approximation, Hubble's law relates recession velocity to distance through the Hubble constant.",
        context: "The relation is a cornerstone of observational cosmology. Precision values are still actively investigated, and local motions matter for nearby galaxies.",
        formula: "v ≈ H₀ d",
        imageQuery: "NASA Hubble deep field galaxies redshift universe expansion illustration",
        sourceLabel: "NASA · Hubble's law",
        sourceUrl: "https://science.nasa.gov/mission/hubble/multimedia/hubble-glossary/",
      },
      {
        title: "A parsec is defined through stellar parallax.",
        statement: "A star at one parsec would show a parallax angle of one arcsecond as Earth's observing position changes across its orbit. One parsec is about 3.26 light-years.",
        context: "Parallax is geometric: nearby stars shift slightly against much more distant background stars as Earth moves around the Sun.",
        formula: "d(pc) = 1 ÷ p(arcsec)",
        imageQuery: "ESA Gaia stellar parallax star position diagram",
        sourceLabel: "ESA · Cosmic distances",
        sourceUrl: "https://www.esa.int/articles/about-us/directorates/science/gaia/cosmic-distances",
      },
      {
        title: "White dwarfs have a theoretical mass limit.",
        statement: "The Chandrasekhar limit is about 1.4 times the mass of the Sun. It marks the approximate maximum mass for a stable, non-rotating white dwarf supported by electron degeneracy pressure.",
        context: "The limit describes the point where electron degeneracy pressure alone can no longer support a white dwarf. What follows depends on the star's physical circumstances and environment.",
        formula: "M₍Ch₎ ≈ 1.4 M☉",
        imageQuery: "NASA white dwarf star Sirius B Hubble image",
        sourceLabel: "NASA · Universe glossary",
        sourceUrl: "https://science.nasa.gov/universe/glossary-3/a-g/",
      },
    ],
  },
  {
    name: "Advanced",
    descriptor: "Explore the physics behind the observations.",
    facts: [
      {
        title: "The cosmic microwave background is close to 2.725 K.",
        statement: "The cosmic microwave background has an average blackbody temperature of about 2.725 kelvin, with tiny variations across the sky.",
        context: "Those minute temperature variations trace early density differences that later helped structure grow into stars and galaxies.",
        formula: "T₍CMB₎ ≈ 2.725 K",
        imageQuery: "NASA WMAP cosmic microwave background full sky map",
        sourceLabel: "NASA · Universe glossary",
        sourceUrl: "https://science.nasa.gov/universe/glossary/",
      },
      {
        title: "A Sun-mass black hole would have a radius of about 3 km.",
        statement: "The Schwarzschild radius is the radius associated with the event horizon of a non-rotating, uncharged black hole. For one solar mass it is roughly three kilometres.",
        context: "The Sun is not a black hole: its actual radius is hundreds of thousands of kilometres. The comparison illustrates how compact the same mass would have to become.",
        formula: "rₛ = 2GM / c²",
        imageQuery: "NASA black hole event horizon accretion disk visualization",
        sourceLabel: "NASA · Black holes",
        sourceUrl: "https://imagine.gsfc.nasa.gov/science/objects/black_holes2.html",
      },
      {
        title: "A star's colour is connected to its surface temperature.",
        statement: "Hotter stars tend to emit more strongly at shorter visible wavelengths, while cooler stars emit more strongly at longer wavelengths.",
        context: "Astronomers use spectra and calibrated colours to estimate stellar temperatures, while correcting for dust and other effects.",
        formula: "λₘₐₓ T ≈ 2.90 × 10⁻³ m·K",
        imageQuery: "NASA star cluster blue hot stars red cool stars Hubble",
        sourceLabel: "NASA · Stellar spectra and colour",
        sourceUrl: "https://science.nasa.gov/universe/glossary/",
      },
      {
        title: "The Hubble constant sets a scale for cosmic expansion.",
        statement: "The Hubble constant describes the present-day expansion rate: it relates a galaxy's recession velocity to its distance in the Hubble-flow approximation.",
        context: "Different measurement approaches have produced values that do not perfectly agree. The difference is known as the Hubble tension and remains an active research question.",
        formula: "H₀ ≈ v / d",
        imageQuery: "NASA Hubble Space Telescope galaxy redshift deep field",
        sourceLabel: "NASA · Hubble constant and tension",
        sourceUrl: "https://science.nasa.gov/mission/hubble/science/science-behind-the-discoveries/hubble-constant-and-tension/",
      },
      {
        title: "Gaia's new major release maps 2.8 billion stars and objects.",
        statement: "On 2 December 2026, ESA announced Gaia Data Release 4, containing about 1.5 trillion observations of 2.8 billion stars and other celestial objects.",
        context: "The release uses about half of Gaia's 11-year mission observations. It is a catalogue milestone: observations are not the same thing as 2.8 billion individually confirmed new discoveries.",
        formula: "DR4 ≈ 1.5 trillion observations",
        imageQuery: "ESA Gaia all sky Milky Way star density map",
        sourceLabel: "ESA · Gaia Data Release 4 announcement",
        sourceUrl: "https://www.esa.int/articles/about-us/directorates/science/gaia/gaia-unveils-two-billion-star-map-of-our-galaxy-and-beyond",
      },
    ],
  },
  {
    name: "Research frontier",
    descriptor: "Move toward the methods used in current research.",
    facts: [
      {
        title: "Gravitational-wave detectors measure an extraordinarily small strain.",
        statement: "A gravitational-wave strain is a fractional change in length. LIGO infers it by comparing the changing optical path lengths in two perpendicular interferometer arms.",
        context: "The signal is not a normal vibration travelling through the instrument; it is the tiny differential stretching and squeezing of spacetime that changes the arms' relative lengths.",
        formula: "h = ΔL / L",
        imageQuery: "LIGO gravitational wave detector interferometer laser arms facility",
        sourceLabel: "LIGO Scientific Collaboration · Gravitational-wave science",
        sourceUrl: "https://ligo.org/gravitational-wave-science/",
      },
      {
        title: "The Webb telescope spans visible red to mid-infrared light.",
        statement: "Webb's science instruments cover roughly 0.6 to 28.5 micrometres, allowing observations across near- and mid-infrared wavelengths.",
        context: "Different wavelengths reveal different physical processes. Infrared observations can pass through some dust that obscures visible light and can detect cooler objects.",
        formula: "0.6 μm ≤ λ ≤ 28.5 μm",
        imageQuery: "NASA James Webb telescope infrared deep field galaxies nebula",
        sourceLabel: "NASA · Webb fact sheet",
        sourceUrl: "https://science.nasa.gov/mission/webb/fact-sheet/",
      },
      {
        title: "CMB temperature anisotropies are tiny but cosmologically important.",
        statement: "The cosmic microwave background is remarkably uniform, yet its small temperature differences contain information about early density variations.",
        context: "Those fluctuations are the initial conditions from which cosmic structure grew. Cosmologists compare their measured pattern with theoretical models of the early Universe.",
        formula: "ΔT / T ~ 10⁻⁵",
        imageQuery: "NASA Planck cosmic microwave background anisotropy map",
        sourceLabel: "NASA · Universe glossary",
        sourceUrl: "https://science.nasa.gov/universe/glossary/",
      },
      {
        title: "LIGO's two arms form a precision interferometer.",
        statement: "The Hanford and Livingston LIGO observatories each use perpendicular, four-kilometre arms. A passing gravitational wave changes their relative lengths, shifting the laser interference pattern.",
        context: "Using separated detectors helps distinguish a real astrophysical signal from local disturbances and helps constrain the source's direction.",
        formula: "ΔL = Lₓ − Lᵧ",
        imageQuery: "LIGO Hanford observatory aerial view interferometer arms",
        sourceLabel: "LIGO Scientific Collaboration · GW150914",
        sourceUrl: "https://ligo.org/science-summaries/gw150914/",
      },
      {
        title: "A parsec turns a tiny angle into a distance scale.",
        statement: "ESA's Gaia measures stellar positions with extremely high angular precision. Parallax links the apparent shift of a star to its distance.",
        context: "Better angular measurements improve the three-dimensional map of the Milky Way, but the uncertainty in parallax becomes increasingly important for distant or faint stars.",
        formula: "1 pc ≈ 3.26 light-years",
        imageQuery: "ESA Gaia satellite star field Milky Way star map",
        sourceLabel: "ESA · Cosmic distances",
        sourceUrl: "https://www.esa.int/articles/about-us/directorates/science/gaia/cosmic-distances",
      },
    ],
  },
];

function indiaDayIndex(date: Date) {
  const parts = new Intl.DateTimeFormat("en", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const ordinal = Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day));
  return Math.floor(ordinal / 86_400_000);
}

function formatIndiaDate(date: Date) {
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

export default async function DailyCosmicFacts() {
  const today = new Date();
  const dayIndex = indiaDayIndex(today);
  const selected = levels.map((level) => ({
    ...level,
    fact: level.facts[dayIndex % level.facts.length],
  }));
  const images = await Promise.all(selected.map((entry) => searchNasaImage(entry.fact.imageQuery)));

  return (
    <section className="oo-daily-cosmos" aria-labelledby="oo-daily-cosmos-title">
      <div className="oo-daily-cosmos-heading">
        <div>
          <span className="oo-eyebrow">THE DAILY COSMOS · FIVE LEVELS OF DISCOVERY</span>
          <h2 id="oo-daily-cosmos-title">Five facts.<br /><em>One deeper Universe.</em></h2>
          <p>One carefully sourced idea at each level, from first principles to research methods. The selection rotates daily using India Standard Time; every card links to its scientific source.</p>
        </div>
        <div className="oo-daily-cosmos-date">
          <span>DAILY EDITION</span>
          <strong>{formatIndiaDate(today)}</strong>
          <small>01 FOUNDATION → 05 RESEARCH FRONTIER</small>
        </div>
      </div>

      <div className="oo-daily-cosmos-grid">
        {selected.map((entry, index) => {
          const image: NasaImage | null = images[index];
          return (
            <article className={"oo-daily-fact oo-daily-fact-" + (index + 1)} key={entry.name}>
              <figure className="oo-daily-fact-art">
                {image
                  ? <a href={image.pageUrl} target="_blank" rel="noreferrer"><img src={image.imageUrl} alt={entry.fact.title} loading="lazy" decoding="async" /></a>
                  : <div className="oo-daily-fact-fallback"><span>ORBIT &amp; ORIGIN</span><strong>0{index + 1}</strong></div>}
                <figcaption>0{index + 1} / {entry.name.toUpperCase()}</figcaption>
              </figure>
              <div className="oo-daily-fact-copy">
                <div className="oo-daily-fact-level"><span>LEVEL 0{index + 1}</span><strong>{entry.name}</strong></div>
                <p className="oo-daily-fact-descriptor">{entry.descriptor}</p>
                <h3>{entry.fact.title}</h3>
                <p>{entry.fact.statement}</p>
                {entry.fact.formula && <div className="oo-daily-fact-equation"><span>SCIENCE IN SYMBOLS</span><code>{entry.fact.formula}</code></div>}
                <p className="oo-daily-fact-context">{entry.fact.context}</p>
                <a className="oo-daily-fact-source" href={entry.fact.sourceUrl} target="_blank" rel="noreferrer">{entry.fact.sourceLabel} ↗</a>
              </div>
            </article>
          );
        })}
      </div>
      <p className="oo-daily-cosmos-method">A reviewed fact bank is rotated daily; it is not a live-discovery feed. Scientific claims are kept separate from interpretation, and the linked agency or collaboration page is the source of record.</p>
    </section>
  );
}
