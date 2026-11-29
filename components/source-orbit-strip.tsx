"use client";

import { useState } from "react";

const sources = [
  { name: "NASA Science", mark: "NASA", detail: "MISSIONS & IMAGERY", href: "https://science.nasa.gov/", style: "nasa" },
  { name: "ESA Gaia Archive", mark: "ESA", detail: "GAIA ASTROMETRY", href: "https://gea.esac.esa.int/archive/", style: "esa" },
  { name: "ESA Euclid Archive", mark: "EUCLID", detail: "COSMOLOGY DATA", href: "https://eas.esac.esa.int/", style: "euclid" },
  { name: "JPL Solar System Dynamics", mark: "JPL", detail: "SOLAR SYSTEM DATA", href: "https://ssd.jpl.nasa.gov/", style: "jpl" },
  { name: "arXiv", mark: "arXiv", detail: "RESEARCH PREPRINTS", href: "https://arxiv.org/", style: "arxiv" },
  { name: "Crossref", mark: "Crossref", detail: "PUBLICATION METADATA", href: "https://www.crossref.org/", style: "crossref" },
  { name: "USGS ComCat", mark: "USGS", detail: "EARTH SCIENCE DATA", href: "https://earthquake.usgs.gov/earthquakes/map/", style: "usgs" },
  { name: "NASA Exoplanet Archive", mark: "EXOPLANET", detail: "PLANETARY SYSTEMS", href: "https://exoplanetarchive.ipac.caltech.edu/", style: "exoplanet" },
];

function SourceGroup({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul className="home-source-marquee-group" aria-hidden={duplicate ? "true" : undefined}>
      {sources.map((source) => (
        <li key={source.name}>
          <a
            className={"home-source-wordmark home-source-" + source.style}
            href={source.href}
            target="_blank"
            rel="noopener noreferrer"
            tabIndex={duplicate ? -1 : undefined}
            aria-label={"Visit " + source.name + " (opens in a new tab)"}
          >
            <span>{source.mark}</span>
            <small>{source.detail}</small>
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function SourceOrbitStrip() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="home-source-marquee" aria-labelledby="home-source-title">
      <div className="home-source-marquee-heading">
        <div>
          <span className="home-eyebrow">THE RESEARCH TRAIL · SOURCES &amp; DATA</span>
          <h2 id="home-source-title">Wonder is the beginning.<br /><em>Evidence is the way forward.</em></h2>
        </div>
        <p>The archives, observatories and research services we return to when following discoveries and checking the record.</p>
      </div>
      <div className="home-source-marquee-window" aria-label="Linked scientific sources">
        <div className={"home-source-marquee-track" + (isPaused ? " is-paused" : "")}>
          <SourceGroup />
          <SourceGroup duplicate />
        </div>
      </div>
      <div className="home-source-marquee-controls">
        <span aria-live="polite" aria-atomic="true">{isPaused ? "SOURCE MOVEMENT PAUSED" : "SLOW SOURCE MOVEMENT"}</span>
        <button
          className="home-source-motion-toggle"
          type="button"
          aria-label="Toggle source credits movement"
          aria-pressed={isPaused}
          onClick={() => setIsPaused((paused) => !paused)}
        >
          {isPaused ? "Resume motion" : "Pause motion"} <span aria-hidden="true">{isPaused ? "▶" : "Ⅱ"}</span>
        </button>
      </div>
      <p className="home-source-marquee-note">
        Source names link to their original institutions and services. Inclusion indicates a research or data reference, not sponsorship, partnership or endorsement.
        <a href="/editorial-standards">Our sourcing standards ↗</a>
      </p>
    </section>
  );
}
