import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";
import { MotionMedia } from "../kit/Media";
import { useEagerImagesNear } from "../../lib/kitMotion";
import { EraTitle } from "../kit/EraTitle";
const EASE = [0.25, 1, 0.5, 1];
const CtaPosterPhoto = ({
  title = `Sea views from the roof`,
  script = `always`,
  description = `Open all year`,
  imageSrc = `https://images.pexels.com/photos/1449773/pexels-photo-1449773.jpeg?auto=compress&cs=tinysrgb&w=1600`,
  imageAlt = `Friends on a beach`,
  primaryButton = {
    text: `Book a stay`,
    href: `#contact`,
  },
  secondaryButton,
  ariaLabel,
  contentOffset,
  poster,
}) => {
  const sectionRef = useRef(null);
  useEagerImagesNear(sectionRef, `200%`);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: [`start end`, `end end`],
  });
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.15, 1]);
  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      className="relative -mb-[100svh] h-[200svh] bg-deep text-white"
    >
      <div className="sticky top-0 flex h-svh items-center justify-center overflow-hidden">
        <MotionMedia
          src={imageSrc}
          poster={poster}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          style={
            reduceMotion
              ? undefined
              : {
                  scale: imageScale,
                }
          }
          className="absolute inset-0 size-full object-cover object-center"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-black/35" />
        <div
          className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center"
          style={contentOffset ? { transform: `translateY(${contentOffset})` } : undefined}
        >
          <EraTitle
            text={title}
            script={script}
            className="max-w-[4.3em] text-[length:var(--text-display)] leading-[0.86] text-white"
            scriptClassName="text-[length:calc(var(--text-display)*0.42)] text-white"
          />
          {description && (
            <motion.p
              initial={
                reduceMotion
                  ? false
                  : {
                      opacity: 0,
                      y: 16,
                    }
              }
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
              }}
              transition={{
                duration: 0.8,
                ease: EASE,
                delay: 0.5,
              }}
              className="mt-14 text-[length:var(--text-label)] font-semibold uppercase tracking-[0.4em]"
            >
              {description}
            </motion.p>
          )}
          <motion.div
            initial={
              reduceMotion
                ? false
                : {
                    opacity: 0,
                    y: 16,
                  }
            }
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.8,
              ease: EASE,
              delay: 0.65,
            }}
            className="mt-10 flex flex-col items-center gap-6 lg:flex-row lg:gap-10"
          >
            {primaryButton && (
              <a
                href={primaryButton.href}
                className="group relative flex size-28 items-center justify-center rounded-full p-3 text-center"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 100"
                  className="absolute inset-0 size-full -rotate-90"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                >
                  <circle cx="50" cy="50" r="49.5" className="opacity-45" />
                  <circle
                    cx="50"
                    cy="50"
                    r="49.5"
                    pathLength={1}
                    strokeDasharray="1"
                    strokeDashoffset="1"
                    className="transition-[stroke-dashoffset] duration-[var(--dur-slow)] ease-[var(--ease-in-out)] group-hover:[stroke-dashoffset:0] group-focus-visible:[stroke-dashoffset:0] motion-reduce:transition-none"
                  />
                </svg>
                <p className="relative text-[length:var(--text-label)] font-semibold uppercase leading-[1.3] tracking-[0.14em]">
                  {primaryButton.text}
                </p>
              </a>
            )}
            {secondaryButton && (
              <a href={secondaryButton.href} className="btn-secondary">
                <p className="btn-label">{secondaryButton.text}</p>
              </a>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};
export default CtaPosterPhoto;
