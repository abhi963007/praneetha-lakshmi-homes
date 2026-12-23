import { useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "motion/react";
import { EASE } from "./motion";

/**
 * Editorial list of rows. On desktop a photo floats after the cursor while a
 * row is hovered; rows animate in/out when the list is filtered.
 */
export default function HoverRevealList({ items, getKey, getImage, renderRow }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [active, setActive] = useState(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26 });
  const sy = useSpring(y, { stiffness: 220, damping: 26 });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };
  return (
    <div ref={ref} className="ip-hover-list" onMouseMove={onMove} onMouseLeave={() => setActive(null)}>
      <AnimatePresence mode="popLayout" initial={false}>
        {items.map((item, i) => (
          <motion.div
            key={getKey(item)}
            layout
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6, ease: EASE, delay: Math.min(i, 8) * 0.04 }}
            className={`ip-hover-row${active === i ? " is-active" : ""}`}
            onMouseEnter={() => setActive(i)}
          >
            {renderRow(item, i)}
          </motion.div>
        ))}
      </AnimatePresence>
      {!reduce && (
        <motion.div className="ip-hover-float" style={{ x: sx, y: sy }} aria-hidden="true">
          <AnimatePresence>
            {active !== null && items[active] && getImage(items[active], active) && (
              <motion.img
                key={getKey(items[active])}
                src={getImage(items[active], active)}
                alt=""
                initial={{ opacity: 0, scale: 0.85, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
