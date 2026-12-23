import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/**
 * Counts the leading number of `value` up from 0 when it scrolls into view
 * ("40+" → 0…40 then "+"). Non-numeric values just fade in unchanged.
 */
export default function Counter({ value, duration = 1.8, className }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  // only plain numbers count up (not years like 2005 or ranges like 3200-5200)
  const raw = String(value).match(/^([^\d]*)(\d[\d,]*)([^\d]*)$/);
  const m = raw && !/^(19|20)\d\d$/.test(raw[2]) ? raw : null;
  const target = m ? Number(m[2].replace(/,/g, "")) : null;
  const [shown, setShown] = useState(m && !reduce ? `${m[1]}0${m[3]}` : String(value));

  useEffect(() => {
    if (!inView || target === null || reduce) return;
    const useCommas = m[2].includes(",");
    const controls = animate(0, target, {
      duration,
      ease: [0.25, 1, 0.5, 1],
      onUpdate: (v) => {
        const n = Math.round(v);
        setShown(`${m[1]}${useCommas ? n.toLocaleString("en-IN") : n}${m[3]}`);
      },
    });
    return () => controls.stop();
  }, [inView]); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <span ref={ref} className={className}>
      {shown}
    </span>
  );
}
