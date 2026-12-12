import Link from "next/link";
import QuickQuiz from "./quick-quiz";

export const revalidate = 3600;
export const metadata = {
  title: "Science Desk",
  description: "A compact learning hub for space history, physical principles, equations, facts, quizzes and downloadable field notes.",
};

type Milestone = { key:string; date:string; year:string; category:string; title:string; summary:string; significance:string; source:string; sourceLabel:string };

const milestones:Milestone[] = [
  {key:"01-14",date:"14 January",year:"2005",category:"PLANETARY EXPLORATION",title:"Huygens reaches Titan",summary:"After travelling with the Cassini spacecraft, ESA's Huygens probe descended through the atmosphere of Saturn's largest moon and landed on its surface.",significance:"It was the first successful landing of a probe on a world in the outer Solar System, opening a direct view of Titan's hazy environment.",source:"https://www.esa.int/Newsroom/Press_Releases/Europe_reaches_new_frontier_Huygens_lands_on_Titan",sourceLabel:"European Space Agency"},
  {key:"04-24",date:"24 April",year:"1990",category:"SPACE TELESCOPES",title:"Hubble is launched",summary:"The Space Shuttle Discovery carried the Hubble Space Telescope into orbit, beginning a mission that transformed observations across many areas of astronomy.",significance:"A space-based observatory avoids much of the blurring and absorption caused by Earth's atmosphere, giving astronomers a different window on the cosmos.",source:"https://science.nasa.gov/mission/hubble/overview/hubble-timeline/hubble-history-timeline-full-text/",sourceLabel:"NASA Hubble history"},
  {key:"07-20",date:"20 July",year:"1969",category:"HUMAN SPACEFLIGHT",title:"Apollo 11 lands on the Moon",summary:"The Apollo 11 lunar module Eagle touched down in the Sea of Tranquility with Neil Armstrong and Buzz Aldrin aboard, while Michael Collins remained in lunar orbit.",significance:"The mission demonstrated the extraordinary coordination of navigation, engineering, science and human exploration.",source:"https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html",sourceLabel:"NASA National Space Science Data Center"},
  {key:"08-12",date:"12 August",year:"2018",category:"SOLAR PHYSICS",title:"Parker Solar Probe begins its journey",summary:"NASA launched Parker Solar Probe on a mission to investigate the Sun's outer atmosphere, the corona, and the processes that drive the solar wind.",significance:"The mission was designed to make in-situ measurements in a region of the Sun's atmosphere that earlier spacecraft could not directly sample.",source:"https://www.nasa.gov/news-release/nasa-ula-launch-parker-solar-probe-on-historic-journey-to-touch-sun/",sourceLabel:"NASA"},
  {key:"10-04",date:"4 October",year:"1957",category:"THE SPACE AGE",title:"Sputnik 1 enters orbit",summary:"The Soviet Union launched Sputnik 1, the first artificial satellite to orbit Earth, carrying a radio transmitter that made its presence detectable from the ground.",significance:"The launch marked the beginning of the Space Age and accelerated scientific, engineering and political developments around spaceflight.",source:"https://www.nasa.gov/history/dawn-of-the-space-age/",sourceLabel:"NASA history"},
  {key:"12-12",date:"12 December",year:"1961",category:"AMATEUR RADIO · SMALL SATELLITES",title:"OSCAR I takes amateur radio into orbit",summary:"Project OSCAR's first satellite was launched as a secondary payload on the Discoverer 36 mission. Built by radio amateurs, OSCAR I carried a small beacon transmitter that could be received by ground stations.",significance:"It showed that satellite experimentation was not limited to large government programmes: a community-built spacecraft could reach orbit and involve radio enthusiasts in observing space.",source:"https://www.amsat.org/amsat-history/",sourceLabel:"AMSAT · A Brief History"},
  {key:"12-14",date:"14 December",year:"1962",category:"PLANETARY SCIENCE",title:"Mariner 2 flies past Venus",summary:"NASA's Mariner 2 completed the first successful close flyby of another planet, returning measurements that revealed important details about Venus and the solar environment.",significance:"The mission established a new era of robotic planetary science based on direct measurements from another world.",source:"https://science.nasa.gov/mission/mariner-2/",sourceLabel:"NASA Mariner 2 mission"},
  {key:"12-25",date:"25 December",year:"2021",category:"SPACE TELESCOPES",title:"The James Webb Space Telescope launches",summary:"NASA, ESA and Canada's CSA launched the James Webb Space Telescope aboard an Ariane 5 rocket from Europe's Spaceport in French Guiana.",significance:"Webb was built to observe the Universe primarily in infrared light, studying early galaxies, star formation and planetary systems.",source:"https://science.nasa.gov/mission/webb/launch/",sourceLabel:"NASA Webb mission"},
];

const equations = [
  {
    label:"01 / UNIVERSAL GRAVITATION",
    name:"Newton's law of gravitation",
    latex:String.raw`F = G\frac{m_1m_2}{r^2}`,
    meaning:"The gravitational force between two point masses is proportional to the product of their masses and inversely proportional to the square of their separation.",
    note:"Ideal point-mass model; r is the distance between the mass centres.",
    formula:(
      <math display="block" aria-label="F equals G times m one times m two divided by r squared">
        <mrow>
          <mi>F</mi><mo>=</mo><mi>G</mi>
          <mfrac>
            <mrow><msub><mi>m</mi><mn>1</mn></msub><msub><mi>m</mi><mn>2</mn></msub></mrow>
            <msup><mi>r</mi><mn>2</mn></msup>
          </mfrac>
        </mrow>
      </math>
    ),
  },
  {
    label:"02 / CIRCULAR ORBITS",
    name:"Orbital speed",
    latex:String.raw`v = \sqrt{\frac{GM}{r}}`,
    meaning:"For a circular orbit, gravity supplies the centripetal acceleration required to keep the object on its path.",
    note:"Assumes a two-body system with the orbiting body's mass negligible compared with the central mass M.",
    formula:(
      <math display="block" aria-label="v equals the square root of G M divided by r">
        <mrow>
          <mi>v</mi><mo>=</mo>
          <msqrt><mfrac><mrow><mi>G</mi><mi>M</mi></mrow><mi>r</mi></mfrac></msqrt>
        </mrow>
      </math>
    ),
  },
  {
    label:"03 / WAVES & LIGHT",
    name:"Wave relation",
    latex:String.raw`v = f\lambda,\qquad c = f\lambda\;\text{(vacuum)}`,
    meaning:"Wave speed is the product of frequency and wavelength. For electromagnetic radiation in vacuum, that speed is c.",
    note:"f is frequency, λ is wavelength, and c is the vacuum speed of light.",
    formula:(
      <math display="block" aria-label="v equals f lambda; c equals f lambda in a vacuum">
        <mrow>
          <mi>v</mi><mo>=</mo><mi>f</mi><mi>λ</mi>
          <mspace width="1em"/>
          <mtext>and</mtext>
          <mspace width="1em"/>
          <mi>c</mi><mo>=</mo><mi>f</mi><mi>λ</mi>
        </mrow>
      </math>
    ),
  },
  {
    label:"04 / LIGHT & DISTANCE",
    name:"Inverse-square flux",
    latex:String.raw`F = \frac{L}{4\pi d^2}`,
    meaning:"For an isotropic source, emitted power spreads over spherical surfaces, so the received flux decreases with the square of distance.",
    note:"L is luminosity and d is distance from the source; absorption is neglected.",
    formula:(
      <math display="block" aria-label="F equals L divided by four pi d squared">
        <mrow>
          <mi>F</mi><mo>=</mo>
          <mfrac>
            <mi>L</mi>
            <mrow><mn>4</mn><mi>π</mi><msup><mi>d</mi><mn>2</mn></msup></mrow>
          </mfrac>
        </mrow>
      </math>
    ),
  },
  {
    label:"05 / COSMOLOGY",
    name:"Hubble–Lemaître relation",
    latex:String.raw`v \approx H_0 d`,
    meaning:"At relatively small cosmological redshifts, recession speed is approximately proportional to distance.",
    note:"A low-redshift approximation; precision cosmology uses the full expansion history of the Universe.",
    formula:(
      <math display="block" aria-label="v is approximately H zero times d">
        <mrow><mi>v</mi><mo>≈</mo><msub><mi>H</mi><mn>0</mn></msub><mi>d</mi></mrow>
      </math>
    ),
  },
  {
    label:"06 / KINETIC ENERGY",
    name:"Classical kinetic energy",
    latex:String.raw`K = \frac{1}{2}mv^2`,
    meaning:"The kinetic energy of a non-relativistic object depends on its mass and the square of its speed.",
    note:"Use classical mechanics when the object's speed is much smaller than the speed of light.",
    formula:(
      <math display="block" aria-label="K equals one half m v squared">
        <mrow>
          <mi>K</mi><mo>=</mo>
          <mfrac><mn>1</mn><mn>2</mn></mfrac>
          <mi>m</mi><msup><mi>v</mi><mn>2</mn></msup>
        </mrow>
      </math>
    ),
  },
  {
    label:"07 / KEPLERIAN MOTION",
    name:"Kepler's third law",
    latex:String.raw`T^2 = \frac{4\pi^2}{GM}a^3`,
    meaning:"For a body orbiting a much more massive central object, the square of the orbital period is proportional to the cube of the semi-major axis.",
    note:"Newtonian two-body form with the orbiting body's mass treated as negligible. For the Solar System, T² = a³ when T is in years and a is in AU.",
    formula:(
      <math display="block" aria-label="T squared equals four pi squared times a cubed divided by G M">
        <mrow>
          <msup><mi>T</mi><mn>2</mn></msup><mo>=</mo>
          <mfrac>
            <mrow><mn>4</mn><msup><mi>π</mi><mn>2</mn></msup></mrow>
            <mrow><mi>G</mi><mi>M</mi></mrow>
          </mfrac>
          <msup><mi>a</mi><mn>3</mn></msup>
        </mrow>
      </math>
    ),
  },
  {
    label:"08 / GRAVITATIONAL ENERGY",
    name:"Escape speed",
    latex:String.raw`v_{\mathrm{esc}} = \sqrt{\frac{2GM}{r}}`,
    meaning:"Escape speed is the minimum launch speed needed to reach infinitely far away with zero remaining speed in an ideal, time-independent gravitational field.",
    note:"Neglects atmosphere, rotation, other bodies and propulsion after launch.",
    formula:(
      <math display="block" aria-label="v escape equals the square root of two G M divided by r">
        <mrow>
          <msub><mi>v</mi><mtext>esc</mtext></msub><mo>=</mo>
          <msqrt>
            <mfrac><mrow><mn>2</mn><mi>G</mi><mi>M</mi></mrow><mi>r</mi></mfrac>
          </msqrt>
        </mrow>
      </math>
    ),
  },
];

const facts = [
  {value:"299,792,458",unit:"m/s",title:"Speed of light in vacuum",detail:"The speed of light in vacuum is exact in the SI system."},
  {value:"149,597,870,700",unit:"m",title:"One astronomical unit",detail:"The AU is an exact unit of length closely associated with the mean Earth–Sun distance."},
  {value:"≈ 3.26",unit:"light-years",title:"One parsec",detail:"A parsec is the distance at which one astronomical unit subtends an angle of one arcsecond."},
  {value:"≈ 8 min 20 s",unit:"light-travel time",title:"Sunlight to Earth",detail:"The value varies slightly with the changing Earth–Sun distance."},
  {value:"≈ 1.28",unit:"seconds",title:"Moonlight to Earth",detail:"Light takes about this long to cross the average Earth–Moon distance."},
  {value:"≈ 6,371",unit:"km",title:"Mean Earth radius",detail:"Earth is not a perfect sphere, so its equatorial and polar radii differ."},
];

function getUtcDateKey(date:Date){
  const parts=new Intl.DateTimeFormat("en-US",{timeZone:"UTC",month:"2-digit",day:"2-digit"}).formatToParts(date);
  const month=parts.find(part=>part.type==="month")?.value||"01";
  const day=parts.find(part=>part.type==="day")?.value||"01";
  return month+"-"+day;
}

export default function ScienceDeskPage(){
  const todayDate = new Date();
  const todayKey = getUtcDateKey(todayDate);
  const today = milestones.find((item) => item.key === todayKey);
  const todayLabel = new Intl.DateTimeFormat("en-GB", {
    timeZone: "UTC",
    dateStyle: "full",
  }).format(todayDate);
  return (
    <main className="oo-science-desk-page">
      <header className="oo-sd-hero">
        <div>
          <span className="kicker">ORBIT &amp; ORIGIN · THE LEARNING HUB</span>
          <h1>The Science<br/><em>Desk.</em></h1>
          <p>A compact place to explore the history of discovery, understand the mathematics behind the universe and check what you know.</p>
          <div className="oo-sd-hero-links"><a href="#on-this-day">On this day ↓</a><a href="#equations">Theory &amp; equations ↓</a><a href="#quick-quiz">Quick quiz ↓</a></div>
        </div>
        <aside><span>OBSERVE / UNDERSTAND / QUESTION</span><p>From a single equation to a mission that changed our view of the cosmos, every subject is another way into the science.</p><small>FIELD NOTES · 001</small></aside>
      </header>

      <section className="oo-sd-on-this-day" id="on-this-day" aria-labelledby="oo-sd-day-title">
        <div className="oo-sd-day-index"><span className="kicker">THE UNIVERSAL RECORD</span><span className="oo-sd-day-number">{today?today.year:"TODAY"}</span><small>ON THIS DAY<br/>IN SCIENCE &amp; SPACE</small></div>
        <div className="oo-sd-day-copy">
          <span className="oo-sd-date-label">{todayLabel} · UTC</span>
          {today?<><span className="kicker">{today.category}</span><h2 id="oo-sd-day-title">{today.title}</h2><p>{today.summary}</p><p className="oo-sd-significance">{today.significance}</p><a href={today.source} target="_blank" rel="noreferrer">Read the original record · {today.sourceLabel} ↗</a></>:<><span className="kicker">THE HISTORICAL ARCHIVE</span><h2 id="oo-sd-day-title">A date is a doorway<br/><em>into the record.</em></h2><p>There is no featured milestone indexed for this calendar date yet. Explore the selected events below; the archive will grow as more verified records are added.</p><a href="#milestone-archive">Browse selected milestones ↓</a></>}
        </div>
      </section>

      <section className="oo-sd-milestones" id="milestone-archive" aria-labelledby="oo-sd-milestones-title">
        <div className="oo-sd-section-heading"><div><span className="kicker">SELECTED MOMENTS</span><h2 id="oo-sd-milestones-title">A timeline of <em>discovery.</em></h2></div><p>Selected space-science milestones, each linked to a primary mission, agency or community-history source.</p></div>
        <div className="oo-sd-milestone-grid">{milestones.filter(item=>item!==today).map(item=><article key={item.key}><span>{item.date.toUpperCase()} · {item.year}</span><small>{item.category}</small><h3>{item.title}</h3><p>{item.summary}</p><a href={item.source} target="_blank" rel="noreferrer">{item.sourceLabel} ↗</a></article>)}</div>
      </section>

      <section className="oo-sd-equations" id="equations" aria-labelledby="oo-sd-equations-title">
        <div className="oo-sd-section-heading"><div><span className="kicker">THEORY, MADE VISIBLE</span><h2 id="oo-sd-equations-title">A few powerful <em>relationships.</em></h2></div><p>Mathematical notation, rendered clearly. Open any card to inspect its LaTeX source and the assumptions behind the equation.</p></div>
        <div className="oo-sd-equation-grid">
          {equations.map((item,index)=>(
            <article className="oo-sd-equation-card" key={item.label}>
              <div className="oo-sd-equation-card-top">
                <span>{item.label}</span>
                <span className="oo-sd-equation-index">0{index+1}</span>
              </div>
              <h3>{item.name}</h3>
              <div className="oo-sd-equation-display" data-latex={item.latex}>{item.formula}</div>
              <p>{item.meaning}</p>
              <div className="oo-sd-equation-foot">
                <small>{item.note}</small>
                <details className="oo-sd-equation-source">
                  <summary>View LaTeX source <span aria-hidden="true">＋</span></summary>
                  <code>{item.latex}</code>
                </details>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="oo-sd-facts" aria-labelledby="oo-sd-facts-title">
        <div className="oo-sd-section-heading"><div><span className="kicker">THE REFERENCE SHELF</span><h2 id="oo-sd-facts-title">Numbers worth <em>knowing.</em></h2></div><p>Useful scale markers for astronomy and physics. Approximate values are marked with ≈.</p></div>
        <div className="oo-sd-fact-grid">{facts.map(item=><article key={item.title}><strong>{item.value}</strong><span>{item.unit}</span><h3>{item.title}</h3><p>{item.detail}</p></article>)}</div>
      </section>

      <div id="quick-quiz"><QuickQuiz/></div>

      <section className="oo-sd-resources" aria-labelledby="oo-sd-resources-title">
        <div><span className="kicker">TAKE THE NOTES WITH YOU</span><h2 id="oo-sd-resources-title">A pocket-sized <em>reference.</em></h2><p>Download a concise field-notes file with core equations, reference values and source links. It is designed to grow as this learning hub grows.</p></div>
        <div className="oo-sd-download"><span>ORBIT &amp; ORIGIN / FIELD NOTES 001</span><strong>Science Desk — Quick Reference</strong><small>Markdown · equations · constants · source list</small><a href="/downloads/orbit-origin-field-notes.md" download>Download field notes ↓</a></div>
      </section>
      <footer className="oo-sd-footer"><Link href="/observatory">Open the Science Observatory ↗</Link><Link href="/gallery">Visit the Visual Archive ↗</Link><Link href="/issues">Return to the reading room ↗</Link></footer>
    </main>
  );
}
