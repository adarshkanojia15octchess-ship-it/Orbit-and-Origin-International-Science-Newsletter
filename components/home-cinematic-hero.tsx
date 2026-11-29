"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import Script from "next/script";

const videoId = "fyjmIkUrYJY";
const videoStartSeconds = 48;
const youtubeOrigin = "https://www.youtube-nocookie.com";

type YouTubePlayer = {
  playVideo(): void;
  pauseVideo(): void;
  mute(): void;
  destroy(): void;
};

type YouTubeWindow = Window & {
  onYouTubeIframeAPIReady?: () => void;
  YT?: {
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
};

export default function HomeCinematicHero({ hasLatestEdition }: { hasLatestEdition: boolean }) {
  const playerContainerRef = useRef<HTMLDivElement>(null);
  const readyPlayerRef = useRef<YouTubePlayer | null>(null);
  const desiredPlaybackRef = useRef(false);
  const videoUnavailableRef = useRef(false);
  const pendingPlaybackRef = useRef<boolean | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasVideo, setHasVideo] = useState(true);

  const markVideoUnavailable = useCallback(() => {
    videoUnavailableRef.current = true;
    readyPlayerRef.current = null;
    pendingPlaybackRef.current = null;
    setIsPlaying(false);
    setHasVideo(false);
  }, []);

  const setDesiredPlayback = useCallback((shouldPlay: boolean) => {
    if (videoUnavailableRef.current) return;

    desiredPlaybackRef.current = shouldPlay;
    pendingPlaybackRef.current = shouldPlay;
    setIsPlaying(shouldPlay);

    const player = readyPlayerRef.current;
    if (shouldPlay) player?.playVideo();
    else player?.pauseVideo();
  }, []);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotionPreference = () => setDesiredPlayback(!preference.matches);

    syncMotionPreference();
    preference.addEventListener("change", syncMotionPreference);

    return () => preference.removeEventListener("change", syncMotionPreference);
  }, [setDesiredPlayback]);

  useEffect(() => {
    const youtube = window as YouTubeWindow;
    const container = playerContainerRef.current;
    if (!container) return;

    let player: YouTubePlayer | undefined;
    let disposed = false;
    const initializePlayer = () => {
      const Player = youtube.YT?.Player;
      if (!Player || player || disposed || videoUnavailableRef.current) return;

      // The API removes the iframe on destroy, so keep it outside React's DOM ownership.
      const iframe = document.createElement("iframe");
      iframe.className = "home-hero-youtube-frame";
      iframe.src = `${youtubeOrigin}/embed/${videoId}?autoplay=0&mute=1&controls=0&loop=1&playlist=${videoId}&start=${videoStartSeconds}&playsinline=1&rel=0&disablekb=1&iv_load_policy=3&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`;
      iframe.title = "Muted ambient background film from YouTube";
      iframe.allow = "autoplay; encrypted-media; picture-in-picture";
      iframe.referrerPolicy = "strict-origin-when-cross-origin";
      iframe.tabIndex = -1;
      container.append(iframe);

      player = new Player(iframe, {
        events: {
          onReady: ({ target }) => {
            if (disposed || videoUnavailableRef.current) return;

            target.mute();
            readyPlayerRef.current = target;
            if (desiredPlaybackRef.current) target.playVideo();
            else target.pauseVideo();
          },
          onStateChange: ({ data }) => {
            if (disposed || videoUnavailableRef.current || !readyPlayerRef.current) return;
            if (data !== 0 && data !== 1 && data !== 2) return;

            const playing = data === 1;
            const pending = pendingPlaybackRef.current;
            // Buffering and acknowledgments of an earlier command must not replace the latest choice.
            if (pending !== null && pending !== playing) return;

            pendingPlaybackRef.current = null;
            desiredPlaybackRef.current = playing;
            setIsPlaying(playing);
          },
          onError: () => {
            if (!disposed) markVideoUnavailable();
          },
        },
      });
    };

    const previous = youtube.onYouTubeIframeAPIReady;
    const onApiReady = () => {
      previous?.();
      initializePlayer();
    };

    if (youtube.YT?.Player) initializePlayer();
    else youtube.onYouTubeIframeAPIReady = onApiReady;

    return () => {
      disposed = true;
      if (youtube.onYouTubeIframeAPIReady === onApiReady) {
        youtube.onYouTubeIframeAPIReady = previous;
      }
      readyPlayerRef.current = null;
      player?.destroy();
    };
  }, [markVideoUnavailable]);

  const toggleMotion = () => setDesiredPlayback(!desiredPlaybackRef.current);

  return (
    <section className="home-cinematic-hero" aria-labelledby="home-hero-title">
      <Script src="https://www.youtube.com/iframe_api" onError={markVideoUnavailable} />
      <div className="home-hero-media" aria-hidden="true">
        <div className="home-hero-youtube-wrap" ref={playerContainerRef} hidden={!hasVideo} />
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
