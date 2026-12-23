import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "motion/react";
import { MotionMedia } from "../kit/Media";
import { EraTitle } from "../kit/EraTitle";
import { IMAGES } from "./images";
import Marquee from "./Marquee";
import { EASE, EASE_IN_OUT } from "./motion";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 1, ease: EASE, delay },
});

function Chips({ chips, delay = 1 }) {
  if (!chips?.length) return null;
  return (
    <motion.ul className="ip-chips ip-chips-center" {...fadeUp(delay)}>
      {chips.map((c) => (
        <li key={c}>{c}</li>
      ))}
    </motion.ul>
  );
}

/**
 * Full-height (100svh) centered inner-page hero inspired by Saanvi Infra,
 * styled with Abinandana Infra's typography, script accent, and warm palette.
 */
export default function PageIntro({
  label,
  title = "",
  script,
  text,
  image = IMAGES.towers,
  imageAlt = "",
  chips,
  marquee,
}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.1, 1]);
  const shade = useTransform(scrollYProgress, [0, 1], [0.42, 0.72]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-18%"]);

  return (
    <section ref={ref} className="ip-intro ip-intro-poster">
      <div className="ip-poster-sticky">
        <motion.div
          className="ip-poster-media"
          initial={reduce ? false : { clipPath: "inset(8% 5% 8% 5% round 1.75rem)" }}
          animate={{ clipPath: "inset(0% 0% 0% 0% round 0rem)" }}
          transition={{ duration: 1.4, ease: EASE_IN_OUT, delay: 0.08 }}
        >
          <MotionMedia
            src={image}
            alt={imageAlt}
            fetchPriority="high"
            style={reduce ? undefined : { scale }}
            className="size-full object-cover"
          />
          <motion.div className="ip-poster-shade" style={{ opacity: reduce ? 0.5 : shade }} />
        </motion.div>

        <motion.div className="ip-wrap ip-poster-text" style={reduce ? undefined : { y: textY }}>
          {label ? (
            <motion.p className="ip-label ip-label-light" {...fadeUp(0.45)}>
              {label}
            </motion.p>
          ) : null}
          {text ? (
            <motion.p className="ip-lede ip-lede-light ip-center" {...fadeUp(0.65)}>
              {text}
            </motion.p>
          ) : null}
          <EraTitle
            as="h1"
            text={title}
            script={script}
            play
            align="center"
            delay={0.55}
            className={`ip-display ip-display-light${title.length > 24 ? " ip-display-long" : ""}`}
            scriptClassName="ip-display-script"
          />
          <Chips chips={chips} delay={1.2} />
        </motion.div>

        {marquee ? (
          <motion.div className="ip-poster-marquee" {...fadeUp(1.35)}>
            <Marquee items={marquee} speed={36} />
          </motion.div>
        ) : null}

        <motion.span className="ip-scroll-cue" aria-hidden="true" {...fadeUp(1.5)}>
          Scroll
        </motion.span>
      </div>
    </section>
  );
}
