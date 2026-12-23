import { useEffect, useId, useMemo, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  useInView,
  useScroll,
  useTransform,
} from "motion/react";
import { cn } from "../../lib/cn";
import { MotionMedia } from "../kit/Media";
import { useEagerImagesNear, useImageReady } from "../../lib/kitMotion";
import { DrawOnScroll } from "../kit/DrawOnScroll";
import { ScrubVideo } from "../kit/ScrubVideo";
import Counter from "../inner/Counter";
import { EraTitle } from "../kit/EraTitle";
const EASE = [0.25, 1, 0.5, 1];
const pexels = (e) =>
  `https://images.pexels.com/photos/${e}/pexels-photo-${e}.jpeg?auto=compress&cs=tinysrgb&w=1200`;
/* Large serif statement whose words light up one by one as it scrolls into view. */
function StatementWord({ children, progress, range, em }) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  return (
    <>
      <motion.span
        style={{ opacity }}
        className={em ? `about-statement-em` : undefined}
      >
        {children}
      </motion.span>{" "}
    </>
  );
}
function AboutStatement({ text, highlight, reduceMotion }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start 0.92`, `end 0.6`],
  });
  const words = text.split(/\s+/);
  const hl = highlight ? highlight.split(/\s+/) : [];
  let hlStart = -1;
  if (hl.length) {
    hlStart = words.findIndex((_, i) =>
      hl.every((w, j) => words[i + j] === w),
    );
  }
  const isEm = (i) => hlStart >= 0 && i >= hlStart && i < hlStart + hl.length;
  if (reduceMotion) {
    return (
      <p className="about-statement">
        {words.map((w, i) => (
          <span key={i} className={isEm(i) ? `about-statement-em` : undefined}>
            {w}{" "}
          </span>
        ))}
      </p>
    );
  }
  return (
    <p ref={ref} className="about-statement">
      {words.map((w, i) => (
        <StatementWord
          key={i}
          progress={scrollYProgress}
          range={[i / words.length, (i + 1) / words.length]}
          em={isEm(i)}
        >
          {w}
        </StatementWord>
      ))}
    </p>
  );
}

/* "40+ projects delivered" as a big counting number between two drawn rules. */
/** A row of key project stats, each shown once. */
function AboutStats({ stats, reduceMotion }) {
  return (
    <motion.dl
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="about-stats"
    >
      {stats.map((st) => (
        <div key={st.label} className="about-stats-item">
          <dt className="about-stats-num">{st.value}</dt>
          <dd className="about-stats-label">{st.label}</dd>
        </div>
      ))}
    </motion.dl>
  );
}

function AboutStat({ note, script, reduceMotion }) {
  const m = String(note).match(/^(\S*\d\S*)\s+(.+)$/);
  const value = m ? m[1] : null;
  const label = m ? m[2] : note;
  const line = (origin) => ({
    initial: reduceMotion ? false : { scaleX: 0 },
    whileInView: { scaleX: 1 },
    viewport: { once: true, amount: 0.8 },
    transition: { duration: 1.2, ease: [0.75, 0, 0.25, 1], delay: 0.15 },
    style: { originX: origin },
  });
  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="about-stat"
    >
      <motion.span aria-hidden="true" className="about-stat-line" {...line(1)} />
      <div className="about-stat-core">
        {value && <Counter value={value} className="about-stat-num" />}
        <span className="about-stat-label">{label}</span>
        {script && <span className="about-stat-script">{script}</span>}
      </div>
      <motion.span aria-hidden="true" className="about-stat-line" {...line(0)} />
    </motion.div>
  );
}

const AboutArchCurve = ({
  title = `Three reasons to stay`,
  label = `A place to return to, year after year`,
  placeTitle = `By the sea`,
  description = `A small house on the Ribera, two minutes from the beach and the lanes of old Sitges, with Barcelona forty minutes up the coast.`,
  note = `A house, not a hotel`,
  items = [
    {
      imageSrc: pexels(9500327),
      imageAlt: `Bay with white houses and boats`,
    },
    {
      imageSrc: pexels(31711941),
      imageAlt: `White terraces above the sea`,
    },
  ],
  // Optional phrase inside `description` shown in the accent colour.
  descriptionHighlight,
  // Optional handwritten accent under the note's number.
  noteScript,
  // Optional row of stats (replaces the single note).
  stats,
  // Optional scroll-scrubbed video shown instead of the photo slider.
  videoSrc,
  videoAlt = ``,
  className,
}) => {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef(null);
  useEagerImagesNear(sectionRef, `200%`);
  const photoRef = useRef(null);
  const photoInView = useInView(photoRef, {
    once: true,
    amount: 0.3,
  });
  const photoReady = useImageReady(photoRef, photoInView);
  // Video runs from first to last frame as the box scrolls from just
  // entering the screen to sitting a little above the middle.
  const { scrollYProgress: videoProgress } = useScroll({
    target: photoRef,
    offset: [`start 80%`, `center 35%`],
  });
  // The video must not move until the box has finished rising into view:
  // hold it on frame one until the reveal animation completes.
  // Scrubbing then starts from frame one at the scroll position where the
  // reveal finished (baseline), so the video never jumps ahead.
  const revealedRef = useRef(false);
  const baseRef = useRef(0);
  const gatedProgress = useMemo(
    () => ({
      get: () => {
        if (!revealedRef.current) {
          return 0;
        }
        const base = baseRef.current;
        const p = videoProgress.get();
        return Math.min(1, Math.max(0, (p - base) / Math.max(0.0001, 1 - base)));
      },
    }),
    [videoProgress],
  );
  // The heart overlaps the bottom of the hero photo. On load it waits just
  // below the fold so the hero fills the first screen alone, then rises into
  // place as the visitor scrolls.
  const [overlap, setOverlap] = useState(0);
  useEffect(() => {
    const m = () => setOverlap(window.innerHeight * (window.innerWidth <= 700 ? 0.26 : 0.42));
    m();
    window.addEventListener(`resize`, m);
    return () => window.removeEventListener(`resize`, m);
  }, []);
  const { scrollY: pageY } = useScroll();
  const heartRise = useTransform(pageY, [0, Math.max(1, overlap)], [overlap, 0]);
  const arcPathId = useId().replace(/:/g, ``);
  const count = videoSrc ? 0 : items.length;
  const [slide, setSlide] = useState(0);
  const active = count ? slide % count : 0;
  const step = (e) => setSlide((t) => (t + e + count) % count);
  useEffect(() => {
    if (reduceMotion || count < 2) {
      return;
    }
    const e = window.setInterval(() => setSlide((e) => (e + 1) % count), 5e3);
    return () => window.clearInterval(e);
  }, [reduceMotion, count]);
  return (
    <section
      ref={sectionRef}
      aria-label={title || `About`}
      className={cn(
        `relative z-10 text-secondary-foreground`,
        className,
      )}
    >
      <motion.div className="about-heart-back" style={{ y: heartRise }}>
      <div className="about-heart">
        <svg
          viewBox="0 0 1000 900"
          preserveAspectRatio="xMidYMid meet"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full text-secondary"
        >
          <path
            fill="currentColor"
            d="M500 175 C470 70 370 0 250 0 C100 0 0 115 0 280 C0 500 300 720 500 900 C700 720 1000 500 1000 280 C1000 115 900 0 750 0 C630 0 530 70 500 175 Z"
          />
        </svg>
        {title && (
          <svg
            viewBox="0 0 1000 900"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <path id={arcPathId} d="M 190 520 A 310 310 0 0 1 810 520" fill="none" />
            </defs>
            <motion.text
              fill="currentColor"
              fontSize={46}
              textAnchor="middle"
              className="uppercase [font-family:var(--font-heading)]"
              initial={reduceMotion ? false : { letterSpacing: `0em` }}
              whileInView={{ letterSpacing: `0.12em` }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 2.2, ease: EASE }}
            >
              <textPath href={`#${arcPathId}`} startOffset="50%">
                {String(title).toUpperCase()}
              </textPath>
            </motion.text>
          </svg>
        )}
        {title && <h2 className="sr-only">{title}</h2>}
        <div className="about-heart-content absolute inset-0 flex flex-col items-center">
          {label && (
            <p className="about-heart-label">{label}</p>
          )}
          {placeTitle && <EraTitle text={placeTitle} className="about-place-title" />}
        {(count > 0 || videoSrc) && (
          <motion.div
            ref={photoRef}
            initial={reduceMotion ? false : `hidden`}
            animate={
              reduceMotion || (photoInView && photoReady) ? `show` : `hidden`
            }
            className="about-photo-wrap about-heart-photo"
          >
            <motion.div
              variants={{
                hidden: {
                  clipPath: `inset(100% 0% 0% 0%)`,
                },
                show: {
                  clipPath: `inset(0% 0% 0% 0%)`,
                  transition: {
                    duration: 1.2,
                    ease: [0.75, 0, 0.25, 1],
                  },
                },
              }}
              onAnimationComplete={(def) => {
                if (def === `show` && !revealedRef.current) {
                  baseRef.current = videoProgress.get();
                  revealedRef.current = true;
                }
              }}
              className="about-photo relative aspect-[16/9] w-full overflow-hidden"
            >
              {videoSrc ? (
                <ScrubVideo
                  src={videoSrc}
                  alt={videoAlt}
                  progress={gatedProgress}
                  span={1}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              ) : (
              <AnimatePresence initial={false}>
                <MotionMedia
                  src={items[active].imageSrc}
                  alt={items[active].imageAlt ?? ``}
                  loading="lazy"
                  decoding="async"
                  initial={
                    reduceMotion
                      ? false
                      : {
                          opacity: 0,
                          scale: 1.08,
                        }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                  }}
                  exit={{
                    opacity: 0,
                  }}
                  transition={{
                    duration: 1.2,
                    ease: EASE,
                  }}
                  className="absolute inset-0 h-full w-full object-cover"
                  key={active}
                />
              </AnimatePresence>
              )}
            </motion.div>
          </motion.div>
        )}
        {count > 1 && (
          <div className="about-heart-ctrl mt-6 flex items-center gap-6">
            <button
              type="button"
              aria-label="Previous photo"
              onClick={() => step(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:border-current"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth={1} />
              </svg>
            </button>
            <div className="flex items-center gap-4">
              <p className="text-[length:var(--text-label)] font-semibold tabular-nums">
                {active + 1}
              </p>
              <div aria-hidden="true" className="h-px w-16 bg-current/40">
                <motion.div
                  initial={
                    reduceMotion
                      ? false
                      : {
                          scaleX: 0,
                        }
                  }
                  animate={{
                    scaleX: 1,
                  }}
                  transition={{
                    duration: reduceMotion ? 0 : 5,
                    ease: `linear`,
                  }}
                  className="h-px w-full origin-left bg-current"
                  key={active}
                />
              </div>
              <p
                aria-hidden="true"
                className="text-[length:var(--text-label)] font-semibold tabular-nums"
              >
                {count}
              </p>
            </div>
            <button
              type="button"
              aria-label="Next photo"
              onClick={() => step(1)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:border-current"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth={1} />
              </svg>
            </button>
          </div>
        )}
        </div>
      </div>
      </motion.div>
      <div className="about-below">
        <div className="mx-auto flex w-[var(--container)] flex-col items-center">
        {description && (
          <AboutStatement
            text={description}
            highlight={descriptionHighlight}
            reduceMotion={reduceMotion}
          />
        )}
        {stats?.length ? <AboutStats stats={stats} reduceMotion={reduceMotion} /> : null}
        {!stats?.length && note && (
          <AboutStat note={note} script={noteScript} reduceMotion={reduceMotion} />
        )}
        </div>
      </div>
    </section>
  );
};
export default AboutArchCurve;
