import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { cn } from "../../lib/cn";

/**
 * SVG line(s) that draw themselves as the element scrolls through the
 * viewport (`scrub`), or once when it comes into view.
 */
export function DrawOnScroll({
  d,
  viewBox,
  className = "",
  strokeWidth = 2,
  scrub = true,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();
  const paths = Array.isArray(d) ? d : [d];
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.3"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.02], [0, 1]);
  const [, , width = 1, height = 1] = viewBox.split(/[\s,]+/).map(Number);
  const isHairline = height / width < 0.05;
  const stroke = {
    stroke: "currentColor",
    strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn("relative w-full text-foreground", className)}
    >
      <svg
        viewBox={viewBox}
        fill="none"
        preserveAspectRatio={isHairline ? "none" : undefined}
        className={cn(
          "block w-full overflow-visible",
          isHairline ? "h-px" : "h-full",
        )}
      >
        {paths.map((path, i) =>
          reduceMotion ? (
            <path key={i} d={path} {...stroke} />
          ) : scrub ? (
            <motion.path
              key={i}
              d={path}
              {...stroke}
              style={{ pathLength: scrollYProgress, opacity }}
            />
          ) : (
            <motion.path
              key={i}
              d={path}
              {...stroke}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -20% 0px" }}
              transition={{
                pathLength: {
                  duration: 1.6,
                  delay: i * 0.15,
                  ease: [0.65, 0, 0.35, 1],
                },
                opacity: { duration: 0.01, delay: i * 0.15 },
              }}
            />
          ),
        )}
      </svg>
    </div>
  );
}
