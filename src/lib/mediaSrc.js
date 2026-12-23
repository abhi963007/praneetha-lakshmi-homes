// Helpers for <Media>: video detection and responsive srcset for our images.

const VIDEO_EXT = /\.(?:mp4|webm|mov|m4v|ogv|ogg)(?:$|[?#&])/i;

/** True when the source points at a video file. */
export const isVideoSrc = (src) => !!src && VIDEO_EXT.test(src.trim());

/** Hook point for rewriting media URLs (CDN etc.). Currently a pass-through. */
export const resolveMediaSrc = (src) => src;

/**
 * Builds a srcset for images named `<name>-1600.webp` / `<name>-800.webp`
 * (both sizes live in /public/images).
 */
export const getSrcSet = (src) => {
  const base = src?.trim().match(/^(.+)-(?:1600|800)\.webp$/)?.[1];
  return base ? `${base}-800.webp 800w, ${base}-1600.webp 1600w` : undefined;
};
