import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];
const isVideo = (s) => /\.(mp4|webm|mov)(\?|$)/i.test(s || "");

/**
 * Hero (design reference): full-bleed elevation behind a big serif
 * two-line lock-up. The background takes an image or, when imageSrc is a
 * video file, a looping muted video.
 */
export default function HeroLakshmi({ labelLeft, labelRight, the, word, imageSrc, imageAlt = "", script, tagline = [] }) {
  const reduce = useReducedMotion();
  // Soft fade into the next section: invisible on load, eases in as the visitor scrolls down.
  const { scrollY } = useScroll();
  const fade = useTransform(scrollY, (y) => Math.min(1, y / (window.innerHeight * 0.4)));
  const rise = (delay = 0, y = 28) => ({
    initial: reduce ? false : { opacity: 0, y },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1.1, ease: EASE, delay },
  });
  return (
    <section className="hl" aria-label="Praneeta's Lakshmi Homes">
      <div className="hl-bg" aria-hidden={!imageAlt}>
        {isVideo(imageSrc) ? (
          <video src={imageSrc} autoPlay muted loop playsInline preload="auto" />
        ) : (
          <motion.img src={imageSrc} alt={imageAlt} initial={reduce ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }} fetchPriority="high" />
        )}
        {!isVideo(imageSrc) && (
          <motion.img className="hl-fg" src={imageSrc} alt="" aria-hidden="true" initial={reduce ? false : { scale: 1.08 }} animate={{ scale: 1 }} transition={{ duration: 2.4, ease: EASE }} />
        )}
        <div className="hl-shade" />
        <motion.div className="hl-fade" style={{ opacity: fade }} />
      </div>
      <div className="hl-inner hl-inner-down">
        <motion.div className="hl-top" {...rise(0.15)}>
          <span className="hl-side">{labelLeft}</span>
          <span className="hl-rule" />
          <span className="hl-the">{the}</span>
          <span className="hl-rule" />
          <span className="hl-side">{labelRight}</span>
        </motion.div>
        <motion.h1 className="hl-word" {...rise(0.4, 40)}>{word}</motion.h1>
        <motion.p className="hl-by" {...rise(0.8, 16)}>{script}</motion.p>
        <motion.p className="hl-tag" {...rise(1, 12)}>
          {tagline.map((t, i) => (<span key={t}>{i > 0 && <i aria-hidden="true">|</i>}{t}</span>))}
        </motion.p>
      </div>
      {/* Same lock-up again, above the towers: only the small line + tagline show here, so the
          big word can sit behind the buildings while the small lines stay readable. */}
      <div className="hl-inner hl-inner-up" aria-hidden="true">
        <motion.div className="hl-top" {...rise(0.15)}>
          <span className="hl-side">{labelLeft}</span>
          <span className="hl-rule" />
          <span className="hl-the">{the}</span>
          <span className="hl-rule" />
          <span className="hl-side">{labelRight}</span>
        </motion.div>
        <motion.h1 className="hl-word" {...rise(0.4, 40)}>{word}</motion.h1>
        <motion.p className="hl-by" {...rise(0.8, 16)}>{script}</motion.p>
        <motion.p className="hl-tag" {...rise(1, 12)}>
          {tagline.map((t, i) => (<span key={t}>{i > 0 && <i aria-hidden="true">|</i>}{t}</span>))}
        </motion.p>
      </div>
    </section>
  );
}
