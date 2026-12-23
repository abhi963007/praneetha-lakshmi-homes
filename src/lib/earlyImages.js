// Background loading of lazy media: images near the viewport switch to eager
// loading, the rest are decoded a few at a time when the browser is idle, and
// videos with preload="none" only play while they are on screen.

const LAZY_IMAGES = 'img[data-webild-media][loading="lazy"]';
const LAZY_VIDEOS = 'video[data-webild-media][preload="none"]';
const NEAR_MARGIN = "150% 0px";
const BATCH_SIZE = 3;
const DECODE_TIMEOUT = 8000;

let imageObserver = null;
let videoObserver = null;
let scheduled = false;
let draining = false;

const loadNow = (img) => {
  imageObserver?.unobserve(img);
  if (img.loading === "lazy") img.loading = "eager";
};

const whenIdle = (fn) => {
  if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(fn, { timeout: 2000 });
  else setTimeout(fn, 200);
};

const decodeAll = (imgs) =>
  Promise.race([
    Promise.allSettled(imgs.map((img) => img.decode())),
    new Promise((resolve) => window.setTimeout(resolve, DECODE_TIMEOUT)),
  ]);

/** Loads the next batch of still-lazy images, then queues the following batch. */
const drainNextBatch = () => {
  const batch = Array.from(document.querySelectorAll(LAZY_IMAGES)).slice(0, BATCH_SIZE);
  if (!batch.length) {
    draining = false;
    return;
  }
  for (const img of batch) {
    if (img.fetchPriority !== "high") img.fetchPriority = "low";
    loadNow(img);
  }
  decodeAll(batch).then(() => whenIdle(drainNextBatch));
};

/** Starts draining once the high-priority (hero) images have decoded. */
const startDraining = () => {
  if (draining) return;
  draining = true;
  const afterHero = () => {
    const pending = Array.from(document.querySelectorAll('img[fetchpriority="high"]')).filter((img) => !img.complete);
    decodeAll(pending).then(() => whenIdle(drainNextBatch));
  };
  if (document.readyState === "complete") whenIdle(afterHero);
  else window.addEventListener("load", () => whenIdle(afterHero), { once: true });
};

const observeMedia = () => {
  scheduled = false;
  imageObserver ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) if (entry.isIntersecting) loadNow(entry.target);
    },
    { rootMargin: NEAR_MARGIN },
  );
  imageObserver.disconnect();
  videoObserver ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    }
  });
  videoObserver.disconnect();
  document.querySelectorAll(LAZY_VIDEOS).forEach((video) => videoObserver?.observe(video));
  const images = document.querySelectorAll(LAZY_IMAGES);
  images.forEach((img) => imageObserver?.observe(img));
  if (images.length) startDraining();
};

/** Call after media mounts; batches into one frame. */
export const scheduleEarlyImages = () => {
  if (scheduled || typeof IntersectionObserver === "undefined") return;
  scheduled = true;
  window.requestAnimationFrame(observeMedia);
};
