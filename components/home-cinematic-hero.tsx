"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function HomeCinematicHero({ hasLatestEdition }: { hasLatestEdition: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches || document.visibilityState !== "visible") {
        video.pause();
        return;
      }

      const playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(() => {
          // The poster remains visible when a browser or data policy blocks autoplay.
        });
      }
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      video.pause();
    };
  }, []);

  return (
    <section className="home-cinematic-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-media" aria-hidden="true">
        <video
          ref={videoRef}
          className="home-hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="https://images-assets.nasa.gov/image/PIA12348/PIA12348~orig.jpg"
          tabIndex={-1}
        >
          <source src="/videos/hubble-homepage.mp4" type="video/mp4" />
        </video>
        <div className="home-hero-vignette" />
        <div className="home-hero-grain" />
      </div>

      <div className="home-hero-topline">
        <span>INDEPENDENT SCIENCE &amp; ASTRONOMY</span>
        <span>OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</span>
      </div>

      <div className="home-hero-content">
        <div className="home-hero-copy">
          <p className="home-hero-kicker"><span /> A publication for the curious</p>
          <h1 id="home-hero-title">The Universe,<br /><em>in perspective.</em></h1>
          <p className="home-hero-deck">
            Astronomy, science and the frontiers of discovery—explored with intellectual
            curiosity, editorial care and a deep respect for evidence.
          </p>
          <div className="home-hero-actions">
            <Link className="home-hero-primary" href={hasLatestEdition ? "/latest" : "/issues"}>{hasLatestEdition ? "Enter the latest edition" : "Browse the issue archive"} <span>↗</span></Link>
            <Link className="home-hero-secondary" href="/sky-explorer">Explore the sky <span>↗</span></Link>
          </div>
        </div>

        <div className="home-hero-side-note">
          <span className="home-hero-side-rule" />
          <span>LOOK CLOSER.</span>
          <span>THINK BIGGER.</span>
          <span>STAY CURIOUS.</span>
        </div>
      </div>

      <div className="home-hero-bottom">
        <div className="home-hero-bottom-label">
          <span className="home-hero-index">01</span>
          <span>EXPLORING THE UNIVERSE<br />UNDERSTANDING OUR PLACE</span>
        </div>
        <div className="home-hero-media-credit">
          <span>HUBBLE IMAGERY · SILENT VISUAL SEQUENCE</span>
          <span>Prepared for ORBIT &amp; ORIGIN · No audio</span>
        </div>
        <span className="home-hero-silent-mark" aria-label="Background video is muted">SILENT FILM</span>
      </div>
    </section>
  );
}
