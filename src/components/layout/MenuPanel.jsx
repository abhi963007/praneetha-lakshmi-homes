import { useState } from "react";
import { motion } from "motion/react";
const EASE = [0.25, 1, 0.5, 1];
const IMG = `/images/`;
const PREVIEW = [
  [/villas/, `lh-elevation-east-day-1600.webp`, `East & West facing`],
  [/amenities/, `lh-clubhouse-day-1600.webp`, `Clubhouse & greens`],
  [/location/, `lh-street-west-day-1600.webp`, `Kardanur, Hyderabad`],
  [/developer/, `lh-street-west-night-1600.webp`, `Since 2005`],
  [/contact/, `lh-clubhouse-night-1600.webp`, `Visit us`],
  [/.*/, `lh-street-east-night-1600.webp`, `New launch`],
];
const pick = (href) =>
  PREVIEW.find((p) => p[0].test(href || ``)) || PREVIEW[PREVIEW.length - 1];
function Ico({ d }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={18}
      height={18}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      aria-hidden="true"
    >
      {d.map((p, i) => (
        <path d={p} key={i} />
      ))}
    </svg>
  );
}
const IG = [
  `M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4z`,
  `M12 8.5a3.5 3.5 0 1 1 0 7 3.5 3.5 0 0 1 0-7z`,
  `M17.5 6.5h.01`,
];
const YT = [
  `M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2C2 8.8 2 12 2 12s0 3.2.4 4.8a2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8c.4-1.6.4-4.8.4-4.8s0-3.2-.4-4.8z`,
  `M10 9.5v5l4.5-2.5z`,
];
const LI = [
  `M4 9h4v11H4zM6 3.5a2 2 0 1 1 0 4 2 2 0 0 1 0-4z`,
  `M10 9h3.8v1.6c.6-1.1 2-1.9 3.7-1.9 3 0 3.5 2 3.5 4.6V20h-4v-5.8c0-1.4 0-2.6-1.6-2.6s-1.8 1.2-1.8 2.5V20h-4z`,
];
const FB = [
  `M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1z`,
];

/* Full-screen menu: a row of tall photo tiles (one per page) that expand on
   hover, with a contact strip underneath. Stacks into rows on small screens. */
function MenuPanel({ items = [], cta, close, closeLabel, reduce, brand }) {
  const here =
    typeof window > `u` ? `` : window.location.pathname.replace(/\/+$/, ``);
  const [hover, setHover] = useState(() => {
    const i = items.findIndex((it) => it.href.replace(/\/+$/, ``) === here);
    return i < 0 ? 0 : i;
  });
  const prev = pick(items[hover] && items[hover].href);
  const rise = (i) => ({
    initial: reduce
      ? false
      : {
          y: `110%`,
        },
    animate: {
      y: `0%`,
    },
    transition: {
      duration: 0.9,
      ease: EASE,
      delay: 0.35 + i * 0.06,
    },
  });
  const fade = (dl) => ({
    initial: reduce
      ? false
      : {
          opacity: 0,
          y: 24,
        },
    animate: {
      opacity: 1,
      y: 0,
    },
    transition: {
      duration: 0.8,
      ease: EASE,
      delay: dl,
    },
  });
  return (
    <div className="mp-root">
      <div className="mp-top">
        <a href="/" onClick={close} className="mp-brand" aria-label={brand}>
          <img src="/brand/logo-full-white.png" alt={brand} className="mp-brand-logo" />
        </a>
        <button
          type="button"
          onClick={close}
          aria-label={closeLabel}
          className="mp-close"
        >
          <span className="mp-close-t">{closeLabel}</span>
          <span className="mp-x" aria-hidden="true" />
        </button>
      </div>
      <div className="mp2-body">
        <nav className="mp2-tiles" aria-label="Menu">
          {items.map((it, i) => {
            const pv = pick(it.href);
            const current = it.href.replace(/\/+$/, ``) === here;
            return (
              <motion.a
                key={it.href}
                href={it.href}
                onClick={close}
                onMouseEnter={() => setHover(i)}
                onFocus={() => setHover(i)}
                className={`mp2-tile` + (i === hover ? ` is-active` : ``) + (current ? ` is-current` : ``)}
                initial={reduce ? false : { opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.25 + i * 0.07 }}
              >
                <img src={IMG + pv[1]} alt="" loading="lazy" />
                <span className="mp2-shade" aria-hidden="true" />
                <span className="mp2-num">{String(i + 1).padStart(2, `0`)}</span>
                <span className="mp2-text">
                  <span className="mp2-name">{it.name}</span>
                  <span className="mp2-cap">{pv[2]}</span>
                </span>
                <span className="mp2-arrow" aria-hidden="true">
                  →
                </span>
              </motion.a>
            );
          })}
        </nav>
        <motion.div className="mp2-foot" {...fade(0.7)}>
          <div className="mp2-col">
            <p className="mp-h">Call us</p>
            <span className="mp2-phones">
              <a href="tel:+916293222333">+91 62932 22333</a>
            </span>
          </div>
          <div className="mp2-col">
            <p className="mp-h">Write to us</p>
            <a href="mailto:info@praneetadevelopers.in">info@praneetadevelopers.in</a>
          </div>
          <div className="mp2-col mp2-addr">
            <p className="mp-h">Visit us</p>
            <p>
              3rd Floor, Vista Hermosa – Lumbini Enclave, Gachibowli, Hyderabad 500032
            </p>
          </div>
          <div className="mp2-actions">
            {cta ? (
              <a href={cta.href} onClick={close} className="mp-cta">
                {cta.text}
              </a>
            ) : null}
            <div className="mp-social">
              <a href="https://wa.me/916293222333" target="_blank" rel="noopener" aria-label="WhatsApp" className="mp-wa">
                WhatsApp
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
export default MenuPanel;
