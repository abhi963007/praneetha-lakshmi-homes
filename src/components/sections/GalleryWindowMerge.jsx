import { useCallback, useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useMotionTemplate,
  useReducedMotion,
  useInView,
} from "motion/react";
import { cn } from "../../lib/cn";
import { MotionMedia, Media } from "../kit/Media";
import {
  useEagerImagesNear,
  clampRange,
  useImageReady,
} from "../../lib/kitMotion";
import useEmblaCarousel from "embla-carousel-react";
import { EraArchWindow } from "../kit/EraArchWindow";
const pexels = (e) =>
  `https://images.pexels.com/photos/${e}/pexels-photo-${e}.jpeg?auto=compress&w=1200`;
const DEFAULT_ITEMS = [
  {
    title: `The lemon courtyard`,
    imageSrc: pexels(13888606),
    imageAlt: `Courtyard with lemon trees`,
  },
  {
    title: `The garden path`,
    imageSrc: pexels(17086146),
    imageAlt: `Stone path under a pergola`,
  },
  {
    title: `The shutters`,
    imageSrc: pexels(3445683),
    imageAlt: `White facade with blue shutters`,
  },
];
const EASE = [0.25, 1, 0.5, 1];
const MERGE_STEPS = [0, 0.55, 0.8];
const useInsetClip = (e, t, n, r, i) =>
  useMotionTemplate`inset(${useTransform(e, MERGE_STEPS, t)}% ${useTransform(e, MERGE_STEPS, n)}% ${useTransform(e, MERGE_STEPS, r)}% ${useTransform(e, MERGE_STEPS, i)}%)`;
const GalleryWindowMerge = ({
  word = `Sitges`,
  kicker,
  subtitle,
  quote = `We kept the old garden walls and let the light do the rest.`,
  credit = `Marta Roig, architect`,
  imageSrc = pexels(36808514),
  imageAlt = `White house with terraces under a blue sky`,
  items = DEFAULT_ITEMS,
  ariaLabel,
  className,
}) => {
  const pinRef = useRef(null);
  const sectionRef = useRef(null);
  useEagerImagesNear(sectionRef, `200%`);
  const reduceMotion = useReducedMotion();
  const mobileImageRef = useRef(null);
  const mobileInView = useInView(mobileImageRef, {
    once: true,
    amount: 0.2,
  });
  const mobileImageReady = useImageReady(mobileImageRef, mobileInView);
  const { scrollYProgress } = useScroll({
    target: pinRef,
    offset: [`start start`, `end end`],
  });
  const leftClip = useInsetClip(
    scrollYProgress,
    [10, 18.5, 0],
    [56, 50, 0],
    [45, 18.5, 0],
    [1, 1, 0],
  );
  const rightClip = useInsetClip(
    scrollYProgress,
    [45, 18.5, 0],
    [1, 1, 0],
    [10, 18.5, 0],
    [56, 50, 0],
  );
  const seamOpacity = useTransform(
    scrollYProgress,
    [0.45, 0.55, 0.62],
    [0, 1, 0],
  );
  const imageScale = useTransform(
    scrollYProgress,
    clampRange(0, 0.8),
    [1.12, 1],
  );
  const wordY = useTransform(
    scrollYProgress,
    clampRange(0.58, 0.8),
    [`105%`, `0%`],
    {
      ease: (e) => 1 - (1 - e) ** 3,
    },
  );
  const quoteOpacity = useTransform(
    scrollYProgress,
    clampRange(0.72, 0.86),
    [0, 1],
  );
  const quoteY = useTransform(scrollYProgress, clampRange(0.72, 0.86), [24, 0]);
  const overlayOpacity = useTransform(
    scrollYProgress,
    clampRange(0.66, 0.84),
    [0, 1],
  );
  const wordSize = (180 / Math.max(word?.length ?? 0, 6)).toFixed(1);
  const count = items.length;
  const [emblaRef, embla] = useEmblaCarousel({
    loop: count > 1,
    align: `center`,
    active: count > 1,
  });
  const [selected, setSelected] = useState(0);
  const onSelect = useCallback((e) => setSelected(e.selectedScrollSnap()), []);
  useEffect(() => {
    if (embla) {
      onSelect(embla);
      embla.on(`select`, onSelect).on(`reInit`, onSelect);
      return () => {
        embla.off(`select`, onSelect).off(`reInit`, onSelect);
      };
    }
  }, [embla, onSelect]);
  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? word ?? `Gallery`}
      data-scene
      className={cn(
        `relative bg-background py-[var(--section-space)] text-foreground`,
        className,
      )}
    >
      {!reduceMotion && (
        <div ref={pinRef} className="relative hidden h-[300svh] lg:block">
          <div className="sticky top-0 h-svh w-full overflow-hidden">
            <motion.div
              style={{
                clipPath: leftClip,
              }}
              className="absolute inset-0"
            >
              <MotionMedia
                src={imageSrc}
                alt={imageAlt}
                loading="lazy"
                decoding="async"
                style={{
                  scale: imageScale,
                }}
                className="gw-img h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              aria-hidden="true"
              style={{
                clipPath: rightClip,
              }}
              className="absolute inset-0"
            >
              <MotionMedia
                src={imageSrc}
                alt=""
                loading="lazy"
                decoding="async"
                style={{
                  scale: imageScale,
                }}
                className="gw-img h-full w-full object-cover"
              />
            </motion.div>
            <motion.div
              aria-hidden="true"
              style={{
                opacity: seamOpacity,
              }}
              className="absolute left-1/2 top-[18.5%] h-[63%] w-px -translate-x-1/2 bg-background"
            />
            <motion.div
              aria-hidden="true"
              style={{
                opacity: overlayOpacity,
              }}
              className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent gw-word-shade"
            />
            <div className="gw-word-wrap absolute inset-0 flex flex-col items-center justify-start px-[var(--gutter)] pt-[4svh] text-center text-white">
              {kicker && <motion.p style={{ opacity: overlayOpacity }} className="gw-kicker">{kicker}<span aria-hidden="true" /></motion.p>}
              <div className="overflow-hidden pb-[0.06em]">
                <motion.h2
                  style={{
                    y: wordY,
                    fontSize: `min(calc(var(--text-display) * 1.6), ${wordSize}vw)`,
                  }}
                  className="gw-word uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
                >
                  {String(word).includes(` `) ? (<><span className="gw-the">{String(word).split(` `)[0]}</span><span className="gw-main">{String(word).split(` `).slice(1).join(` `)}</span></>) : word}
                </motion.h2>
              </div>
              {subtitle && <motion.p style={{ opacity: overlayOpacity }} className="gw-sub">{subtitle}</motion.p>}
            </div>
            {(quote || credit) && (
              <motion.div
                style={{
                  opacity: quoteOpacity,
                  y: quoteY,
                }}
                className="absolute inset-x-0 bottom-[clamp(2rem,6svh,4rem)] mx-auto flex w-[var(--container)] flex-col items-center gap-3 text-center text-white"
              >
                {quote && (
                  <p className="max-w-[34rem] text-balance text-[length:var(--text-body-lg)] leading-[1.4]">
                    {quote}
                  </p>
                )}
                {credit && (
                  <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                    {credit}
                  </p>
                )}
              </motion.div>
            )}
          </div>
        </div>
      )}
      <div
        ref={mobileImageRef}
        className={cn(
          `relative h-[85svh] min-h-[28rem] w-full overflow-hidden`,
          !reduceMotion && `lg:hidden`,
        )}
      >
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          initial={
            reduceMotion
              ? false
              : {
                  scale: 1.15,
                }
          }
          animate={
            mobileInView && mobileImageReady
              ? {
                  scale: 1,
                }
              : undefined
          }
          transition={{
            duration: 1.2,
            ease: EASE,
          }}
          className="gw-img absolute inset-0 h-full w-full object-cover"
        />
        <motion.div
          aria-hidden="true"
          initial={reduceMotion ? false : { opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1, ease: EASE, delay: 0.7 }}
          className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent gw-word-shade"
        />
        <div className="gw-word-wrap absolute inset-0 flex items-start justify-center px-[var(--gutter)] pt-[6svh] text-center text-white">
          <div className="gw-mob-stack">
          {kicker && <motion.p initial={reduceMotion ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.3 }} className="gw-kicker">{kicker}<span aria-hidden="true" /></motion.p>}
          <motion.div
            initial={reduceMotion ? false : `hidden`}
            whileInView="show"
            viewport={{
              once: true,
              amount: 0.4,
            }}
            className="overflow-hidden pb-[0.06em]"
          >
            <motion.h2
              variants={{
                hidden: {
                  y: `105%`,
                },
                show: {
                  y: `0%`,
                  transition: {
                    duration: 1.2,
                    ease: EASE,
                  },
                },
              }}
              style={{
                fontSize: `min(calc(var(--text-display) * 1.2), 18vw, ${wordSize}vw)`,
              }}
              className="gw-word uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
            >
              {String(word).includes(` `) ? (<><span className="gw-the">{String(word).split(` `)[0]}</span><span className="gw-main">{String(word).split(` `).slice(1).join(` `)}</span></>) : word}
            </motion.h2>
          </motion.div>
          {subtitle && <motion.p initial={reduceMotion ? false : { opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1, delay: 0.8 }} className="gw-sub">{subtitle}</motion.p>}
          </div>
        </div>
        {(quote || credit) && (
          <div className="absolute inset-x-0 bottom-8 mx-auto flex w-[var(--container)] flex-col items-center gap-3 text-center text-white">
            {quote && (
              <p className="max-w-[34rem] text-balance text-[length:var(--text-body)] leading-[1.4]">
                {quote}
              </p>
            )}
            {credit && (
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)]">
                {credit}
              </p>
            )}
          </div>
        )}
      </div>
      {count > 0 && (
        <div className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex">
              {items.map((e, t) => (
                <li
                  aria-roledescription="slide"
                  aria-label={`${t + 1} of ${count}`}
                  className="min-w-0 shrink-0 grow-0 basis-full px-[calc(var(--gap)/2)] lg:basis-[78%]"
                  key={t}
                >
                  <div className="border border-foreground/20 p-2">
                    <EraArchWindow className="aspect-[4/3] w-full rounded-[var(--radius-image)] lg:aspect-[16/9]">
                      <Media
                        src={e.imageSrc}
                        alt={e.imageAlt ?? e.title}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="absolute inset-0 h-full w-full object-cover"
                      />
                    </EraArchWindow>
                  </div>
                  <p
                    className={cn(
                      `mt-4 text-center text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground transition-opacity duration-[var(--dur-base)] [overflow-wrap:anywhere]`,
                      t === selected ? `opacity-100` : `opacity-0`,
                    )}
                  >
                    {e.title}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          {count > 1 && (
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => embla?.scrollPrev()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 transition-colors duration-[var(--dur-fast)] hover:border-foreground"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M15 8H2M7 3 2 8l5 5" />
                </svg>
              </button>
              <div className="flex items-center gap-4 text-[length:var(--text-label)] font-semibold tabular-nums">
                <p aria-hidden="true">{selected + 1}</p>
                <div aria-hidden="true" className="h-px w-16 bg-current" />
                <p aria-hidden="true">{count}</p>
              </div>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => embla?.scrollNext()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 transition-colors duration-[var(--dur-fast)] hover:border-foreground"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  className="size-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <path d="M1 8h13M9 3l5 5-5 5" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
};
export default GalleryWindowMerge;
