import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];

/**
 * Amenities (home): clubhouse card | centred heading | clubhouse card, with
 * arrows at the sides that swap the two cards. Hovering a card shows its details.
 */
export default function ClubhouseCards({ clubhouses = [], intro = {} }) {
  const reduce = useReducedMotion();
  const [swap, setSwap] = useState(false);
  const order = swap ? [...clubhouses].reverse() : clubhouses;
  const rise = (delay = 0, x = 0) => ({
    initial: reduce ? false : { opacity: 0, y: x ? 0 : 28, x },
    whileInView: { opacity: 1, y: 0, x: 0 },
    viewport: { once: true, amount: 0.3 },
    transition: { duration: 1, ease: EASE, delay },
  });
  const card = (c, side) => (
    <motion.article key={c.name} layout className="chc-card" tabIndex={0} {...rise(0.15, side === "l" ? -60 : 60)}>
      <div className="chc-media">
        <img src={c.imageSrc} alt={c.imageAlt || c.name} loading="lazy" decoding="async" />
        <span className="chc-num">{c.badge}</span>
        <div className="chc-overlay">
          <h3 className="chc-name">{c.name}</h3>
          <ul className="chc-details">{c.details.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
    </motion.article>
  );
  return (
    <section className="chc" aria-labelledby="chc-title">
      <button type="button" className="chc-arrow chc-arrow-l" aria-label="Previous view" onClick={() => setSwap((s) => !s)}>‹</button>
      <div className="chc-row">
        {order[0] && card(order[0], "l")}
        <motion.div className="chc-head" {...rise()}>
          {intro.label && <p className="chc-label"><span aria-hidden="true" />{intro.label}<span aria-hidden="true" /></p>}
          <h2 id="chc-title" className="chc-title">{intro.title}</h2>
          <p className="chc-script">{intro.script}</p>
          <p className="chc-sub">{intro.text}</p>
          <a href={intro.href || "#footer"} className="chc-cta">{intro.cta} <span aria-hidden="true">→</span></a>
        </motion.div>
        {order[1] && card(order[1], "r")}
      </div>
      <button type="button" className="chc-arrow chc-arrow-r" aria-label="Next view" onClick={() => setSwap((s) => !s)}>›</button>
    </section>
  );
}
