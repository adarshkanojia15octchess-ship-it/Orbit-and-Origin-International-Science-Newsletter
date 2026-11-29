"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const videoId = "fyjmIkUrYJY";
const videoStartSeconds = 48;
const youtubeOrigin = "https://www.youtube-nocookie.com";

type YouTubePlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  destroy: () => void;
};

type YouTubeApi = {
  Player: new (
    iframe: HTMLIFrameElement,
    options: {
      events: {
        onReady: (event: { target: YouTubePlayer }) => void;
        onStateChange: (event: { data: number }) => void;
        onError: () => void;
      };
    },
  ) => YouTubePlayer;
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadYouTubeIframeApi(): Promise<YouTubeApi> {
  return new Promise((resolve, reject) => {
    if (window.YT?.Player) {
      resolve(window.YT);
      return;
    }

    const previousReadyHandler = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      previousReadyHandler?.();
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error("YouTube player API did not initialise."));
    };

    let script = document.getElementById("oo-youtube-iframe-api") as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.id = "oo-youtube-iframe-api";
      script.src = "https://www.youtube.com/iframe_api";
      script.async = true;
      script.onerror = () => reject(new Error("YouTube player API could not be loaded."));
      document.head.appendChild(script);
    }
  });
}

export default function HomeCinematicHero({ hasLatestEdition }: { hasLatestEdition: boolean }) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<YouTubePlayer | null>(null);
  const desiredPlayingRef = useRef(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(true);
  const [pageOrigin, setPageOrigin] = useState("");
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVideo, setHasVideo] = useState(true);

  useEffect(() => {
    setPageOrigin(window.location.origin);
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => {
      const shouldPlay = !preference.matches;
      setPrefersReducedMotion(preference.matches);
      desiredPlayingRef.current = shouldPlay;
      setIsPlaying(shouldPlay);

      const player = playerRef.current;
      if (player) {
        if (shouldPlay) player.playVideo();
        else player.pauseVideo();
      }
    };

    syncMotionPreference();
    preference.addEventListener("change", syncMotionPreference);
    return () => preference.removeEventListener("change", syncMotionPreference);
  }, []);

  useEffect(() => {
    if (!pageOrigin) return;

    let cancelled = false;
    let createdPlayer: YouTubePlayer | null = null;

    loadYouTubeIframeApi()
      .then((youtube) => {
        const iframe = iframeRef.current;
        if (cancelled || !iframe) return;

        createdPlayer = new youtube.Player(iframe, {
          events: {
            onReady: (event) => {
              playerRef.current = event.target;
              if (desiredPlayingRef.current) event.target.playVideo();
              else event.target.pauseVideo();
            },
            onStateChange: (event) => {
              setIsPlaying(event.data === 1);
            },
            onError: () => setHasVideo(false),
          },
        });
      })
      .catch(() => setHasVideo(false));

    return () => {
      cancelled = true;
      if (playerRef.current === createdPlayer) playerRef.current = null;
      createdPlayer?.destroy();
    };
  }, [pageOrigin]);

  const embedUrl =
    `${youtubeOrigin}/embed/${videoId}?autoplay=0&mute=1&controls=0&loop=1&playlist=${videoId}&start=${videoStartSeconds}&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(pageOrigin)}`;

  const toggleMotion = () => {
    const shouldPlay = !desiredPlayingRef.current;
    desiredPlayingRef.current = shouldPlay;
    setIsPlaying(shouldPlay);

    const player = playerRef.current;
    if (player) {
      if (shouldPlay) player.playVideo();
      else player.pauseVideo();
    }
  };

  return (
    <section className="home-cinematic-hero" aria-labelledby="home-hero-title">
      <div className="home-hero-media" aria-hidden="true">
        {hasVideo && pageOrigin && (
          <div className="home-hero-youtube-wrap">
            <iframe
              ref={iframeRef}
              className="home-hero-youtube-frame"
              src={embedUrl}
              title="Muted ambient background film from YouTube"
              allow="autoplay; encrypted-media; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              loading="eager"
              tabIndex={-1}
              aria-hidden="true"
            />
          </div>
        )}
        <div className="home-hero-vignette" />
        <div className="home-hero-grain" />
      </div>

      <div className="home-hero-topline">
        <span>INDEPENDENT SCIENCE &amp; ASTRONOMY</span>
        <span>OPEN TO CURIOSITY · COMMITTED TO EVIDENCE</span>
      </div>

      <div className="home-hero-celestial" aria-hidden="true">
        <span className="home-hero-celestial-orbit home-hero-celestial-orbit-a" />
        <span className="home-hero-celestial-orbit home-hero-celestial-orbit-b" />
        <span className="home-hero-celestial-orbit home-hero-celestial-orbit-c" />
        <span className="home-hero-celestial-world" />
        <i />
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
          <a href="https://www.youtube.com/watch?v=fyjmIkUrYJY&amp;t=48s" target="_blank" rel="noopener noreferrer">
            Background film: YouTube · starts at 0:48 ↗
          </a>
          <span>Privacy-enhanced embed · muted ambient visual</span>
        </div>
        <button
          className="home-hero-motion-toggle"
          type="button"
          onClick={toggleMotion}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Pause the background video" : "Play the background video"}
          disabled={!hasVideo}
        >
          <span className={isPlaying ? "home-motion-icon is-playing" : "home-motion-icon"} aria-hidden="true">
            {isPlaying ? "Ⅱ" : "▶"}
          </span>
          {isPlaying ? "PAUSE MOTION" : "PLAY MOTION"}
        </button>
      </div>
    </section>
  );
}
