import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";

function StackCard({ index, count, progress, children }) {
  // each card shrinks and dims slightly as the next one slides over it
  const start = index / count;
  const scale = useTransform(progress, [start, 1], [1, 1 - (count - index - 1) * 0.04]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / count)], [0, index < count - 1 ? 0.35 : 0]);
  return (
    <div className="ip-stack-slot" style={{ top: `calc(7rem + ${index * 1.75}rem)` }}>
      <motion.div className="ip-stack-card" style={{ scale }}>
        {children}
        <motion.div className="ip-stack-dim" style={{ opacity: dim }} aria-hidden="true" />
      </motion.div>
    </div>
  );
}

/** Cards that pin and stack on top of each other while scrolling. */
export default function StickyStack({ items, renderCard, className = "" }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  if (reduce)
    return (
      <div className={`ip-stack is-static ${className}`}>
        {items.map((it, i) => (
          <div key={i} className="ip-stack-card">
            {renderCard(it, i)}
          </div>
        ))}
      </div>
    );
  return (
    <div ref={ref} className={`ip-stack ${className}`}>
      {items.map((it, i) => (
        <StackCard key={i} index={i} count={items.length} progress={scrollYProgress}>
          {renderCard(it, i)}
        </StackCard>
      ))}
    </div>
  );
}
