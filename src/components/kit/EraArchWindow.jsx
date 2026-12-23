import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
} from "motion/react";
import { cn } from "../../lib/cn";

/**
 * Arch-shaped window that opens up (clip-path) and gently zooms/parallaxes
 * its children as it scrolls through the viewport.
 */
export function EraArchWindow({ children, className }) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const insetTop = useTransform(scrollYProgress, [0, 0.5], [38, -45], {
    clamp: true,
  });
  const insetSide = useTransform(scrollYProgress, [0, 0.5], [24, -45], {
    clamp: true,
  });
  const clipPath = useMotionTemplate`inset(${insetTop}% ${insetSide}% 0% ${insetSide}% round 9999px 9999px 0px 0px)`;
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 1.05, 1]);
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className={cn("relative overflow-hidden", className)}>
      <motion.div
        style={reduceMotion ? undefined : { clipPath }}
        className="absolute inset-0"
      >
        <motion.div
          style={reduceMotion ? undefined : { scale, y }}
          className="absolute inset-0"
        >
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
