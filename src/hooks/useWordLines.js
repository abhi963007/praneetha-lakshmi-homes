import { useLayoutEffect, useState } from "react";

/**
 * Measures which visual line each `[data-word]` child of `ref` sits on.
 * Returns an array of line indexes (one per word), updated on resize/font load.
 */
export function useWordLines(ref, deps) {
  const [lines, setLines] = useState([]);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    let frame = 0;
    let alive = true;
    const measure = () => {
      const next = [];
      let lastTop = NaN;
      let line = -1;
      el.querySelectorAll("[data-word]").forEach((word) => {
        if (line < 0 || Math.abs(word.offsetTop - lastTop) > 2) {
          line++;
          lastTop = word.offsetTop;
        }
        next.push(line);
      });
      setLines((prev) => (prev.join() === next.join() ? prev : next));
    };
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    document.fonts.ready.then(() => alive && schedule());
    const resize = new ResizeObserver(schedule);
    resize.observe(el);
    return () => {
      alive = false;
      cancelAnimationFrame(frame);
      resize.disconnect();
    };
  }, [ref, deps]);
  return lines;
}
