import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

function Word({ children, progress, range }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <span className="ip-scrolltext-word">
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </span>
  );
}

/** Large paragraph whose words light up one by one as it scrolls through the view. */
export default function ScrollText({ text, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(/\s+/);
  if (reduce) return <p className={`ip-scrolltext ${className}`}>{text}</p>;
  return (
    <p ref={ref} className={`ip-scrolltext ${className}`}>
      {words.map((w, i) => (
        <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {w}
        </Word>
      ))}
    </p>
  );
}
