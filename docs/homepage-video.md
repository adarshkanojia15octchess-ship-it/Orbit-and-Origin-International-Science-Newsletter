# Homepage Hubble background film

The homepage hero uses a native HTML `<video>` element only. It must not use an embedded YouTube player or any other third-party video player: the visible hero area should contain the film itself, without platform branding, end cards, play buttons, control bars, captions, subtitles or audio.

## Required media file

Place the prepared video at:

```text
public/videos/hubble-homepage.mp4
```

The selected homepage cut is the middle portion of the supplied sequence:

- Container: MP4 / H.264
- Picture: 1280 × 720 (web-optimized 720p derivative)
- Duration: 53 seconds (53 frames at 1 frame per second; 519,713 bytes)
- Selection: 00:26–01:19 of the 104.938-second source; the output is a one-image-per-second visual sequence
- Audio: removed; video-only stream
- Captions/subtitles: none
- Playback: muted, autoplay, inline and looping; controls disabled
- Rendering: `object-fit: cover` for full-bleed responsive cropping

The browser pauses the decorative background when the document is hidden and respects reduced-motion preferences. If playback is blocked or motion is disabled, a locally hosted WebP still extracted from the supplied Hubble sequence remains visible at `public/images/hubble-homepage-poster.webp`. The video poster attribute and every `.home-hero-media` CSS background rule point to the same local file; no third-party image host is requested. Hero copy and navigation remain independent of the video.

**Current branch state:** the WebP fallback image is committed, but the MP4 binary is not yet present in this branch. Until `public/videos/hubble-homepage.mp4` is uploaded, the browser will show the still image and the video source will not play. This is an explicit release blocker, not a successful video deployment.

## Attribution

The film attribution belongs in the global site footer, never on top of the hero. The fallback is a locally served frame extracted from the supplied sequence:

https://science.nasa.gov/asset/hubble/the-hubble-space-telescope-three-decades-of-discovery/

Credit: NASA, ESA, D. Player, J. DePasquale, and M. Carruthers (STScI). The soundtrack from the source film is not used.

Fallback still: `public/images/hubble-homepage-poster.webp` (WebP, 480 × 270, extracted locally from the supplied source sequence).

## Release verification

Before this change is promoted:
1. Verify `public/videos/hubble-homepage.mp4` and `public/images/hubble-homepage-poster.webp` exist in the deployed source.
2. Verify the MP4 contains a video stream only.
3. Open the homepage on desktop and mobile and confirm the visible hero contains no third-party player interface, logo, end card, controls, captions or sound.
4. Confirm the middle 53-second selection loops as the decorative background.

A missing media file is an incomplete release, not a successful video deployment.
