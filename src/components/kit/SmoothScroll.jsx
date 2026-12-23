import { useEffect, useState } from "react";
import { ReactLenis } from "lenis/react";

/**
 * Page-wide smooth scrolling (Lenis). Skipped for visitors who prefer reduced motion.
 */
export function SmoothScroll({ options }) {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  if (!enabled) return null;
  return <ReactLenis root options={{ lerp: 0.1, anchors: true, ...options }} />;
}
