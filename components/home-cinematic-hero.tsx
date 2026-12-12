"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

export default function HomeCinematicHero({ hasLatestEdition }: { hasLatestEdition: boolean }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Use the central half of the uploaded film, regardless of its runtime.
    const segmentStart = () => video.duration * 0.25;
    const segmentEnd = () => video.duration * 0.75;
    const hasKnownDuration = () => Number.isFinite(video.duration) && video.duration > 0;

    const syncPlayback = () => {
      if (motionPreference.matches || document.visibilityState !== "visible") {
        video.pause();
        return;
      }

      if (!hasKnownDuration()) return;

      const start = segmentStart();
      const end = segmentEnd();
      if (video.currentTime < start || video.currentTime >= end) {
        video.currentTime = start;
      }

      const playback = video.play();
      if (playback && typeof playback.catch === "function") {
        playback.catch(() => {
          // Keep the local poster visible if the browser blocks background autoplay.
        });
      }
    };

    const keepMiddleSegmentLooping = () => {
      if (!hasKnownDuration() || video.currentTime < segmentEnd()) return;
      video.currentTime = segmentStart();
    };

    video.addEventListener("loadedmetadata", syncPlayback);
    video.addEventListener("timeupdate", keepMiddleSegmentLooping);
    motionPreference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    // The metadata event may have fired before the effect was attached.
    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) syncPlayback();

    return () => {
      video.removeEventListener("loadedmetadata", syncPlayback);
      video.removeEventListener("timeupdate", keepMiddleSegmentLooping);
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
          playsInline
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          preload="metadata"
          poster="/images/hubble-homepage-poster.webp"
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
      </div>
    </section>
  );
}
