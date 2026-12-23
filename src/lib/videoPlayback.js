// Reliable muted autoplay for <video autoplay> elements (iOS/Safari quirks):
// forces muted + playsinline, retries play(), and re-tries after the first
// touch or when the tab becomes visible again. Installed once on import.

const MAX_TRIES = 20;

const forceMuted = (video) => {
  video.defaultMuted = true;
  video.muted = true;
};

const tryPlay = (video, onPlaying, triesLeft = MAX_TRIES) => {
  if (!video.isConnected) return;
  video.play().then(onPlaying, () => {
    if (triesLeft > 1) window.setTimeout(() => tryPlay(video, onPlaying, triesLeft - 1), 600);
  });
};

const ensureAutoplay = (video) => {
  if (!video.autoplay || !video.paused || video.dataset.webildPlaying !== undefined) return;
  video.dataset.webildPlaying = "";
  tryPlay(video, () => {});
};

const prepareVideo = (video) => {
  if (video.dataset.webildVideo !== undefined) return;
  video.dataset.webildVideo = "";
  if (video.muted || video.hasAttribute("muted") || video.autoplay) forceMuted(video);
  video.setAttribute("playsinline", "");
  ensureAutoplay(video);
};

const prepareTree = (node) => {
  if (node instanceof HTMLVideoElement) prepareVideo(node);
  node.querySelectorAll?.("video").forEach(prepareVideo);
};

const retryAll = () =>
  document.querySelectorAll("video").forEach((video) => {
    delete video.dataset.webildPlaying;
    ensureAutoplay(video);
  });

let installed = false;
const install = () => {
  if (installed || typeof document === "undefined" || typeof MutationObserver === "undefined") return;
  installed = true;
  prepareTree(document);
  new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.type === "attributes") {
        if (!(m.target instanceof HTMLVideoElement)) continue;
        delete m.target.dataset.webildVideo;
        delete m.target.dataset.webildPlaying;
        prepareVideo(m.target);
      } else {
        m.addedNodes.forEach(
          (node) =>
            node instanceof Element &&
            prepareTree(node.tagName === "SOURCE" && node.parentElement ? node.parentElement : node),
        );
      }
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src", "autoplay"],
  });
  document.addEventListener("touchstart", retryAll, { once: true, passive: true });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") retryAll();
  });
};

/** Shows the first frame of a paused video (play, then pause immediately). */
export const primeVideo = (video) => {
  if (!video.paused || video.readyState >= 2) return;
  forceMuted(video);
  video.setAttribute("playsinline", "");
  tryPlay(video, () => video.pause());
};

install();
