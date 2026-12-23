import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];

/**
 * Compact location section (The Legacey): one band with a heading and the
 * nearby places in a single row, in place of four full-screen slides.
 */
export default function LocationCompact({ label, title, text, features = [], reach, mapUrl }) {
  const reduce = useReducedMotion();
  const [reachIdx, setReachIdx] = useState(0);
  const [reachHold, setReachHold] = useState(false);
  const reachImages = (reach && (reach.images || [reach.imageSrc])) || [];
  useEffect(() => {
    if (reduce || reachHold || reachImages.length < 2) return;
    const id = setInterval(() => setReachIdx((n) => (n + 1) % reachImages.length), 3800);
    return () => clearInterval(id);
  }, [reduce, reachHold, reachImages.length]);
  const rise = (delay = 0) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.9, ease: EASE, delay },
  });
  return (
    <>
    <section className="loc-compact" aria-labelledby="loc-compact-title">
      <div className="loc-compact-wrap">
        <motion.div className="loc-compact-head" {...rise()}>
          {label && <p className="loc-compact-label">{label}</p>}
          <h2 id="loc-compact-title" className="loc-compact-title">
            {String(title).split(/(\*[^*]+\*)/).map((part, i) => /^\*.+\*$/.test(part) ? <em className="gold-em" key={i}>{part.replace(/\*/g, "")}</em> : part)}
          </h2>
        </motion.div>
        {features.length > 0 && (
          <div className="loc-feats">
            {features.map((f, i) => (
              <motion.div key={f.kicker} className={`loc-feat ${i % 2 ? "loc-feat-r" : ""}`} {...rise(0.1)}>
                <div className="loc-glass"><img src={f.imageSrc} alt={f.imageAlt || ""} loading="lazy" decoding="async" /></div>
                <div className="loc-feat-text">
                  <span className="loc-feat-rule" aria-hidden="true" />
                  <p className="loc-feat-kicker">{f.kicker}</p>
                  <p className="loc-feat-body">{f.text}</p>
                  <p className="loc-feat-by">Praneeta's Lakshmi Homes</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
    {reach && (
      <section className="reach-sec" aria-label={String(reach.title).replace(/\*/g, "")}>
        {reach && (
          <div className="reach">
            <motion.div className="reach-text" {...rise()}>
              <p className="reach-label">{reach.label}<span aria-hidden="true" /></p>
              <h3 className="reach-title">
                {String(reach.title).split(/(\*[^*]+\*)/).map((part, i) => /^\*.+\*$/.test(part) ? <em className="gold-em" key={i}>{part.replace(/\*/g, "")}</em> : part)}
              </h3>
              <p className="reach-sub">{reach.text}</p>
              <ul className="reach-list">
                {reach.items.map((it, n) => (
                  <li key={it.title} className={reachIdx === n ? "is-active" : undefined}
                    onMouseEnter={() => { setReachHold(true); setReachIdx(n); }} onMouseLeave={() => setReachHold(false)}>
                    <ReachIcon name={it.icon} />
                    <span>{it.title}</span>
                  </li>
                ))}
              </ul>
              {mapUrl && reach.cta && (
                <a className="reach-cta" href={mapUrl} target="_blank" rel="noopener">
                  {reach.cta} <span aria-hidden="true">→</span>
                </a>
              )}
            </motion.div>
            <motion.div className="reach-arch" {...rise(0.15)}>
              <ArchSlides images={reachImages} index={reachIdx} />
            </motion.div>
          </div>
        )}
      </section>
    )}
    </>
  );
}

function ArchSlides({ images, index }) {
  return (
    <AnimatePresence initial={false}>
      <motion.img
        key={images[index]}
        src={images[index]}
        alt=""
        decoding="async"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ opacity: { duration: 1.2 }, scale: { duration: 4.5, ease: "linear" } }}
      />
    </AnimatePresence>
  );
}

function ReachIcon({ name }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" };
  const paths = {
    car: <><path {...p} d="M5 16V11l2-5h14l2 5v5" /><path {...p} d="M4 16h20v4H4z" /><circle {...p} cx="8.5" cy="20" r="1.5" /><circle {...p} cx="19.5" cy="20" r="1.5" /><path {...p} d="M5 11h18" /></>,
    cap: <><path {...p} d="M2 10l12-5 12 5-12 5z" /><path {...p} d="M7 12.5V18c2 2 12 2 14 0v-5.5" /><path {...p} d="M26 10v6" /></>,
    plus: <path {...p} d="M11 3h6v8h8v6h-8v8h-6v-8H3v-6h8z" />,
    building: <><path {...p} d="M4 24h20" /><path {...p} d="M6 24V10h7v14" /><path {...p} d="M13 24V4h9v20" /><path {...p} d="M9.5 14v0M9.5 18v0M17.5 9v0M17.5 13v0M17.5 17v0" /></>,
    bag: <><path {...p} d="M6 9h16l-1 16H7z" /><path {...p} d="M10 12V7a4 4 0 0 1 8 0v5" /></>,
  };
  return <svg viewBox="0 0 28 28" width="30" height="30" aria-hidden="true" className="reach-icon">{paths[name]}</svg>;
}
