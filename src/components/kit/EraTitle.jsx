import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { cn } from "../../lib/cn";
import { DrawOnScroll } from "./DrawOnScroll";
import { useWordLines } from "../../hooks/useWordLines";

const EASE = [0.25, 1, 0.5, 1];
const isEm = (w) => /^\*.+\*[,.]?$/.test(w);
const clean = (w) => w.replace(/\*/g, "");

/**
 * Era-style heading: words rise line by line, then a handwritten script word
 * wipes in under the title. Optional vertical rule that draws on scroll.
 * Plays when in view, or when `play` becomes true if it is provided.
 */
export function EraTitle({
  text,
  script,
  as: Tag = "h2",
  align = "center",
  rule = false,
  delay = 0,
  play,
  className,
  scriptClassName,
}) {
  const reduceMotion = useReducedMotion();
  const wordsRef = useRef(null);
  const words = (text ?? "").split(/\s+/).filter(Boolean);
  const wordLine = useWordLines(wordsRef, text ?? "");
  const lineCount = words.length ? Math.max(0, ...wordLine) + 1 : 0;
  if (!words.length && !script) return null;

  const trigger =
    play === undefined
      ? {
          initial: reduceMotion ? false : "hidden",
          whileInView: "show",
          viewport: { once: true, amount: 0.3 },
        }
      : {
          initial: reduceMotion ? false : "hidden",
          animate: play ? "show" : "hidden",
        };
  const wordRise = (line) => ({
    hidden: { y: "105%" },
    show: {
      y: "0%",
      transition: { duration: 1.2, ease: EASE, delay: delay + line * 0.08 },
    },
  });
  const scriptWipe = {
    hidden: { clipPath: "inset(-30% 100% -30% -40%)" },
    show: {
      clipPath: "inset(-30% -40% -30% -40%)",
      transition: {
        duration: 1.2,
        ease: [0.75, 0, 0.25, 1],
        delay: delay + 0.35 + lineCount * 0.08,
      },
    },
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col",
        align === "center"
          ? "items-center text-center"
          : "items-start text-left",
      )}
    >
      <motion.div className="relative" {...trigger}>
        {words.length > 0 && (
          <Tag
            aria-label={clean(text)}
            className={cn(
              "text-[length:var(--text-h1)] [overflow-wrap:anywhere]",
              className,
            )}
          >
            <div ref={wordsRef} aria-hidden="true">
              {words.flatMap((word, i) => [
                <div
                  key={i}
                  data-word
                  className="inline-block overflow-hidden pb-[0.06em] align-top"
                >
                  <motion.div
                    className="block"
                    variants={wordRise(wordLine[i] ?? 0)}
                  >
                    {isEm(word) ? <em className="gold-em">{clean(word)}</em> : word}
                  </motion.div>
                </div>,
                i < words.length - 1 ? " " : null,
              ])}
            </div>
          </Tag>
        )}
        {script && (
          <motion.p
            aria-hidden={words.length ? true : undefined}
            className={cn(
              "pointer-events-none font-[family-name:var(--font-script)] text-[length:calc(var(--text-h1)*0.62)] leading-none tracking-normal normal-case",
              words.length ? "ml-auto mt-[0.1em] w-max -rotate-6" : "relative",
              scriptClassName,
            )}
            variants={scriptWipe}
          >
            {script}
          </motion.p>
        )}
      </motion.div>
      {rule && (
        <div className={cn("h-12 w-px", script ? "mt-10" : "mt-6")}>
          <DrawOnScroll
            d="M0.5 0 V48"
            viewBox="0 0 1 48"
            strokeWidth={1}
            className="h-12 text-current opacity-50"
          />
        </div>
      )}
    </div>
  );
}
