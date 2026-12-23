import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { EASE } from "./motion";

/**
 * Interactive 3D perspective card with spring pointer-tilt and staggered flip-in reveal.
 */
export default function TiltCard({ className = "", delay = 0, children }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 180, damping: 22 });
  const sy = useSpring(y, { stiffness: 180, damping: 22 });
  const rotateX = useTransform(sy, [-0.5, 0.5], [7, -7]);
  const rotateY = useTransform(sx, [-0.5, 0.5], [-7, 7]);

  const onMove = (e) => {
    if (reduce) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={`ip-tilt-wrap ${className}`}
      initial={reduce ? false : { opacity: 0, y: 44, rotateX: 14, transformPerspective: 1200 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1200 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 1.0, ease: EASE, delay }}
      style={reduce ? undefined : { rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {children}
    </motion.div>
  );
}
