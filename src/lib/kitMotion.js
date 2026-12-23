import { useEffect, useState } from "react";

/** Switches lazy images inside `ref` to eager once the section is within `margin` of the viewport. */
export function useEagerImagesNear(ref, margin = "150%") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          el.querySelectorAll("img").forEach((img) => {
            if (img.loading === "lazy") img.loading = "eager";
          });
          observer.disconnect();
        }
      },
      { rootMargin: `${margin} 0px` },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, margin]);
}

/**
 * True once the image in `ref` (or its first <img>) has loaded or failed,
 * or after `timeout` ms. Used to hold reveal animations until a photo is ready.
 */
export function useImageReady(ref, enabled = true, timeout = 2500) {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!enabled || ready) return;
    const el = ref.current;
    const img = el instanceof HTMLImageElement ? el : el?.querySelector("img");
    if (!img || img.complete) {
      setReady(true);
      return;
    }
    if (img.loading === "lazy") img.setAttribute("loading", "eager");
    const done = () => setReady(true);
    img.addEventListener("load", done);
    img.addEventListener("error", done);
    const timer = window.setTimeout(done, timeout);
    return () => {
      img.removeEventListener("load", done);
      img.removeEventListener("error", done);
      window.clearTimeout(timer);
    };
  }, [ref, enabled, ready, timeout]);
  return ready;
}

/** Clamps a [start, end] scroll range into 0–1 with start < end. */
export function clampRange(start, end) {
  const e = Math.min(1, Math.max(0.001, end));
  return [Math.min(e - 0.001, Math.max(0, start)), e];
}
