import { motion, useReducedMotion } from "motion/react";

const EASE_OUT = [0.25, 1, 0.5, 1];

/**
 * The Legacey "L" monogram (towers rising inside the letter).
 * tone="white" is used in the navbar (it sits over photos with a blend mode);
 * tone="gold" on dark maroon surfaces such as the footer.
 */
export default function LogoMark({ className, delay = 0, tone = "white" }) {
  const reduce = useReducedMotion();
  return (
    <motion.img
      src={tone === "color" ? "/brand/logo-mark.png" : "/brand/logo-mark-white.png"}
      alt=""
      aria-hidden="true"
      width={229}
      height={275}
      className={className}
      style={{ objectFit: "contain" }}
      initial={reduce ? false : { opacity: 0, y: 14, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      whileHover={reduce ? undefined : { scale: 1.06 }}
      transition={{ duration: 0.9, ease: EASE_OUT, delay }}
    />
  );
}
