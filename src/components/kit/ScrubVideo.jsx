import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import { isVideoSrc } from "../../lib/mediaSrc";
import { getSrcSet } from "../../lib/mediaSrc";

/* Scroll-scrubbed video: shows the first frame on load and plays
   forward/backward as the page is scrolled. The video reaches its last
   frame when `progress` reaches `span` (0–1). */
export function ScrubVideo({ src, alt, progress, span = 0.7, style, className }) {
  const videoRef = useRef(null);
  const isVideo = isVideoSrc(src);
  useEffect(() => {
    const v = videoRef.current;
    if (!v || !isVideo) {
      return;
    }
    v.muted = true;
    let target = 0;
    let raf = 0;
    const update = () => {
      const d = v.duration;
      if (d && isFinite(d)) {
        target = Math.min(1, Math.max(0, progress.get() / span)) * d;
      }
    };
    const tick = () => {
      if (v.duration && isFinite(v.duration)) {
        update();
        const diff = target - v.currentTime;
        if (Math.abs(diff) > 0.01 && !v.seeking) {
          v.currentTime =
            Math.abs(diff) < 0.04 ? target : v.currentTime + diff * 0.25;
        }
      }
      raf = requestAnimationFrame(tick);
    };
    v.pause();
    tick();
    return () => cancelAnimationFrame(raf);
  }, [progress, span, isVideo]);
  if (!isVideo) {
    // Still image (The Legacey hero): the scroll parallax in the hero still applies.
    return (
      <motion.img
        src={src}
        srcSet={getSrcSet(src)}
        sizes="100vw"
        alt={alt}
        fetchPriority="high"
        decoding="async"
        style={style}
        className={className}
      />
    );
  }
  return (
    <motion.video
      ref={videoRef}
      src={src}
      poster={src.replace(/\.[a-z0-9]+$/i, `-poster.jpg`)}
      muted
      playsInline
      preload="auto"
      aria-label={alt}
      style={style}
      className={className}
    />
  );
}
