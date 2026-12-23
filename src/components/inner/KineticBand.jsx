import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

/**
 * Scroll-driven opposing kinetic typography band — two editorial lines drift in opposite
 * horizontal directions as the user scrolls past.
 */
export default function KineticBand({ top = "", bottom = "", className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const xLeft = useTransform(scrollYProgress, [0, 1], ["4%", "-16%"]);
  const xRight = useTransform(scrollYProgress, [0, 1], ["-12%", "8%"]);

  return (
    <div ref={ref} className={`ip-kinetic ${className}`} aria-hidden="true">
      <motion.div className="ip-kinetic-row" style={reduce ? undefined : { x: xLeft }}>
        <span>{top}</span>
        <span>{top}</span>
      </motion.div>
      <motion.div className="ip-kinetic-row ip-kinetic-outline" style={reduce ? undefined : { x: xRight }}>
        <span>{bottom}</span>
        <span>{bottom}</span>
      </motion.div>
    </div>
  );
}
