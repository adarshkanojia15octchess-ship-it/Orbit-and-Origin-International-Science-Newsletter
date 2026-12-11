# Homepage background film

The homepage hero uses a native HTML video element with no player controls. The video is muted, loops silently, plays inline on mobile and pauses when the document is hidden. It also respects the visitor's reduced-motion preference; a static NASA image remains as the fallback poster/background.

## Install the prepared video

Place the prepared file at:

```text
public/videos/hubble-homepage.mp4
```

The file prepared from the founder-supplied Hubble photo sequence is an H.264 MP4, 1280 × 720, 8 fps, 105.125 seconds and approximately 3.75 MB. It contains a video stream only; the original audio track has been removed. The source footage itself is not altered.

The repository's code branch does not include this binary attachment. Add the prepared file to the path above before promoting the homepage-video change to production. If the file is absent, the NASA poster remains visible, but the Hubble sequence will not play.

## Playback and accessibility

- The browser starts playback only when autoplay is permitted; the poster remains visible if playback is blocked.
- Playback pauses when the page is hidden and resumes when the page is visible, unless the visitor requests reduced motion.
- No audio element, external video iframe, autoplay sound or player controls are used.
- The video is decorative background media. The hero text and navigation remain readable independently of it.
