"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

const HUBBLE_VIDEO_ID = "fyjmIkUrYJY";

export default function HomeCinematicHero({ hasLatestEdition }: { hasLatestEdition: boolean }) {
  const frameRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;

    const sendPlayerCommand = (func: "playVideo" | "pauseVideo") => {
      frame.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*",
      );
    };

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncPlayback = () => {
      if (motionPreference.matches || document.visibilityState !== "visible") {
        sendPlayerCommand("pauseVideo");
        return;
      }

      sendPlayerCommand("playVideo");
    };

    syncPlayback();
    motionPreference.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      motionPreference.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      sendPlayerCommand("pauseVideo");
    };
  }, []);

  const embedUrl =
    "https://www.youtube-nocookie.com/embed/" +
    HUBBLE_VIDEO_ID +
    "?autoplay=1&mute=1&controls=0&loop=1&playlist=" +
    HUBBLE_VIDEO_ID +
    "&playsinline=1&cc_load_policy=0&disablekb=1&fs=0&iv_load_policy=3&rel=0&start=26&end=79&vq=hd1080&enablejsapi=1";

  return (
    <section className="home-cinematic-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-media" aria-hidden="true">
        <div className="home-hero-youtube-wrap">
          <iframe
            ref={frameRef}
            className="home-hero-youtube-frame"
            src={embedUrl}
            title="The Hubble Space Telescope: Three Decades of Discovery — silent background film"
            allow="autoplay; encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
            tabIndex={-1}
          />
        </div>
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
