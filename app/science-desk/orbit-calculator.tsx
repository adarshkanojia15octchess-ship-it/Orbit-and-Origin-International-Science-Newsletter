"use client";

import { useState } from "react";

const EARTH_GRAVITATIONAL_PARAMETER = 3.986004418e14; // m^3 s^-2
const EARTH_MEAN_RADIUS_KM = 6371;
const INITIAL_ALTITUDE_KM = 400;

export default function OrbitCalculator() {
  const [altitudeKm, setAltitudeKm] = useState(INITIAL_ALTITUDE_KM);
  const orbitRadiusMetres = (EARTH_MEAN_RADIUS_KM + altitudeKm) * 1000;
  const orbitalSpeedKmPerSecond =
    Math.sqrt(EARTH_GRAVITATIONAL_PARAMETER / orbitRadiusMetres) / 1000;
  const orbitalPeriodMinutes =
    (2 * Math.PI * Math.sqrt(orbitRadiusMetres ** 3 / EARTH_GRAVITATIONAL_PARAMETER)) / 60;

  return (
    <section className="oo-sd-orbit-lab" id="orbit-calculator" aria-labelledby="oo-sd-orbit-lab-title">
      <div className="oo-sd-orbit-lab-head">
        <span className="kicker">INTERACTIVE MODEL · TWO-BODY GRAVITATION</span>
        <h2 id="oo-sd-orbit-lab-title">Orbit <em>laboratory.</em></h2>
        <p>Move the spacecraft farther from Earth and see how its ideal circular-orbit speed and period change. A small model, built from Newtonian gravity.</p>
      </div>
      <div className="oo-sd-orbit-lab-grid">
        <div className="oo-sd-orbit-control">
          <label htmlFor="oo-sd-orbit-altitude">
            <span>Altitude above Earth’s mean surface</span>
            <output htmlFor="oo-sd-orbit-altitude">{altitudeKm.toLocaleString("en-IN")} km</output>
          </label>
          <input id="oo-sd-orbit-altitude" type="range" min={200} max={36000} step={100} value={altitudeKm}
            onChange={(event) => setAltitudeKm(Number(event.target.value))} />
          <div className="oo-sd-orbit-scale"><span>200 km · low orbit</span><span>36,000 km · high orbit</span></div>
          <p>The slider changes orbital altitude, not distance from Earth’s centre. The calculation adds Earth’s mean radius before applying the equations.</p>
        </div>
        <div className="oo-sd-orbit-results" aria-live="polite">
          <article className="oo-sd-orbit-metric"><span>IDEAL ORBITAL SPEED</span><strong>{orbitalSpeedKmPerSecond.toFixed(2)} <small>km/s</small></strong></article>
          <article className="oo-sd-orbit-metric"><span>TIME FOR ONE REVOLUTION</span><strong>{orbitalPeriodMinutes.toFixed(1)} <small>min</small></strong></article>
          <article className="oo-sd-orbit-metric"><span>ORBITAL RADIUS FROM EARTH’S CENTRE</span><strong>{Math.round(orbitRadiusMetres / 1000).toLocaleString("en-IN")} <small>km</small></strong></article>
          <article className="oo-sd-orbit-metric"><span>EARTH GRAVITATIONAL PARAMETER</span><strong>3.986 × 10<small>¹⁴ m³/s²</small></strong></article>
        </div>
      </div>
      <p className="oo-sd-orbit-note">Idealised circular orbit around a spherical, non-rotating Earth. Atmospheric drag, Earth’s oblateness and gravitational perturbations from the Moon and Sun are omitted. Educational model only—not a spacecraft mission-planning tool.</p>
    </section>
  );
}
