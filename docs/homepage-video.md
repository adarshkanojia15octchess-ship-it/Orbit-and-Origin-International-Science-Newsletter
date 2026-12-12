# Homepage Hubble background film

The homepage hero uses the uploaded MP4 as a native HTML `<video>` background. It is not embedded through YouTube or another player platform. The source is served locally from the site's own `public/videos` directory.

## Uploaded source asset

The video uploaded for release PR #61 is stored at:

```text
public/videos/hubble-homepage.mp4
```

The Git object for the uploaded asset is 25,820,856 bytes. This release keeps the uploaded file intact rather than claiming to transcode it. The hero player is always muted, contains no caption/subtitle `<track>` element, and has native controls, picture-in-picture and remote playback disabled. The muted playback guarantees that no source audio is heard on the homepage; it does not alter the audio data inside the uploaded master file.

## Playback behaviour

- Native HTML video only; no YouTube iframe, logo, player controls, play button or end-screen UI.
- Autoplay is muted and inline, with no visible player chrome.
- The video starts at 25% of its runtime and loops back at 75%, so visitors see only the central half of the uploaded sequence.
- The video is a full-bleed responsive background using `object-fit: cover`; pointer events pass through to the page.
- Playback pauses when the browser tab is hidden and when reduced motion is requested. It resumes when the page becomes visible or the visitor's motion preference allows it.
- The local WebP poster at `/images/hubble-homepage-poster.webp` is the fallback if playback is unavailable.

The video remains behind the homepage typography and navigation. Attribution stays in the global footer, not over the film.

## Attribution

Homepage film reference: [NASA — “The Hubble Space Telescope: Three Decades of Discovery”](https://science.nasa.gov/asset/hubble/the-hubble-space-telescope-three-decades-of-discovery/).

Credit: NASA, ESA, D. Player, J. DePasquale, and M. Carruthers (STScI). The page presentation is muted.

## Release verification

The repository tests verify that the canonical MP4 exists, is an MP4 container, is the source requested by the homepage, and is rendered as a muted, non-interactive background. The standard Node 20/22 CI pipeline also runs the project tests, ESLint, TypeScript and production build.
