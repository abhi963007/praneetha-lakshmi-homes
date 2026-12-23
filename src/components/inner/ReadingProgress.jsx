import { motion, useScroll, useSpring } from "motion/react";

/** Thin gold bar across the top that fills as the article is read. */
export default function ReadingProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });
  return <motion.div className="ip-progress" style={{ scaleX }} aria-hidden="true" />;
}
