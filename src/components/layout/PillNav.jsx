import { useRef, useState } from "react";
import { motion } from "motion/react";

const EASE = [0.25, 1, 0.5, 1];

/**
 * Centred, rounded navigation bar shown at the top of every page (desktop).
 * A soft highlight glides to the hovered link and rests on the current page.
 * Hidden once the visitor scrolls (`hidden`), when the Enquire + menu buttons take over.
 */
export default function PillNav({ items, hidden, delay = 0, reduceMotion }) {
  const here = typeof window === "undefined" ? "/" : window.location.pathname.replace(/\/+$/, "") || "/";
  const isCurrent = (href) => (href === "/" ? here === "/" : here === href || here.startsWith(href + "/"));
  const currentIndex = items.findIndex((it) => isCurrent(it.href));
  const [hover, setHover] = useState(null);
  const introDone = useRef(false); // the entrance delay applies only to the first appearance
  const highlight = hover ?? (currentIndex >= 0 ? currentIndex : null);

  return (
    <motion.nav
      aria-label="Primary"
      className="pill-nav"
      initial={reduceMotion ? false : { opacity: 0, y: -24 }}
      animate={hidden ? { opacity: 0, y: -90, pointerEvents: "none" } : { opacity: 1, y: 0, pointerEvents: "auto" }}
      transition={{ duration: 0.7, ease: EASE, delay: hidden || introDone.current ? 0 : delay }}
      onAnimationComplete={() => {
        introDone.current = true;
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ul className="pill-nav-list">
        {items.map((it, i) => (
          <li key={it.href}>
            <a
              href={it.href}
              className={`pill-nav-link${i === currentIndex ? " is-current" : ""}${i === highlight ? " is-lit" : ""}`}
              aria-current={i === currentIndex ? "page" : undefined}
              onMouseEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
            >
              {i === highlight && (
                <motion.span layoutId="pill-nav-highlight" className="pill-nav-highlight" transition={{ type: "spring", stiffness: 380, damping: 32 }} />
              )}
              <span className="pill-nav-text">{it.name}</span>
            </a>
          </li>
        ))}
      </ul>
    </motion.nav>
  );
}
