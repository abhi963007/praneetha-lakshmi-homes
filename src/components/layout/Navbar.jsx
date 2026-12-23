import { useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";
import { useMenuDialog } from "../../hooks/useMenuDialog";
import MenuPanel from "./MenuPanel";
import PillNav from "./PillNav";
import LogoMark from "./LogoMark";
const Navbar = ({
  brand = `Villa Solenne`,
  navItems = [],
  cta = {
    text: `Book a stay`,
    href: `#contact`,
  },
  menuText = `Menu`,
  closeText = `Close`,
  delay = 2.2,
  pillNav = true, // centred link bar at the top (turned off on the home page)
}) => {
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const panelRef = useRef(null);
  const { scrollYProgress } = useScroll();
  const atTop = true;
  const progressLabel = useTransform(scrollYProgress, (e) =>
    String(Math.round(e * 100)).padStart(2, `0`),
  );
  useMenuDialog(open, panelRef, () => setOpen(false));
  return (
    <>
      <a
        href="/"
        aria-label={brand}
        className="ab-logo-link pointer-events-auto fixed z-50 left-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] block size-[4.5rem]"
      >
        <LogoMark className="ab-logo-mark" delay={(delay || 0) + 0.2} />
      </a>
      <motion.nav
        aria-label="Main"
        initial={
          reduceMotion || !delay
            ? false
            : {
                opacity: 0,
              }
        }
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay,
        }}
        className="ab-nav ab-nav-solid pointer-events-none fixed inset-0 z-50"
      >
        <div
          data-top={pillNav && atTop && navItems.length > 0 ? "true" : undefined}
          className="ab-nav-actions pointer-events-auto absolute right-[var(--gutter)] top-[clamp(1rem,3vh,1.75rem)] flex h-[4.5rem] items-center gap-[0.75rem]"
        >
          {cta && (
            <a
              href={cta.href}
              aria-label={cta.text}
              className="ab-cta flex h-[2.75rem] items-center whitespace-nowrap rounded-full border border-current px-[1.25rem] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] transition-opacity duration-300 hover:opacity-70"
            >
              <span className="ab-cta-full">{cta.text}</span>
              <span className="ab-cta-short" aria-hidden="true">
                ENQ
              </span>
            </a>
          )}
          {navItems.length > 0 && (
            <button
              type="button"
              aria-expanded={open}
              aria-label={open ? closeText : menuText}
              onClick={() => setOpen((e) => !e)}
              className="flex size-[2.75rem] flex-col items-center justify-center gap-[0.3rem] rounded-full border border-current"
            >
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
              <div aria-hidden="true" className="h-px w-[1rem] bg-current" />
            </button>
          )}
        </div>
      </motion.nav>
      {/* scroll progress keeps the difference blend; the buttons above stay solid */}
      <motion.div
        aria-hidden="true"
        initial={
          reduceMotion || !delay
            ? false
            : {
                opacity: 0,
              }
        }
        animate={{
          opacity: 1,
        }}
        transition={{
          duration: 0.8,
          delay,
        }}
        className="pointer-events-none fixed inset-0 z-50 text-white mix-blend-difference"
      >
        <div className="absolute left-[calc(var(--gutter)+2.25rem)] top-1/2 hidden -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-[0.75rem] lg:flex">
          <div className="relative h-[8rem] w-px bg-current/25">
            <motion.div
              style={{
                scaleY: scrollYProgress,
              }}
              className="absolute inset-0 origin-top bg-current"
            />
          </div>
          <motion.p
            aria-hidden="true"
            className="text-[length:var(--text-label)] tabular-nums tracking-[0.1em]"
          >
            {progressLabel}
          </motion.p>
        </div>
      </motion.div>
      {pillNav && navItems.length > 0 && <PillNav items={navItems} hidden={!atTop || open} delay={delay} reduceMotion={reduceMotion} />}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={menuText}
            initial={
              reduceMotion
                ? {
                    opacity: 0,
                  }
                : {
                    clipPath: `inset(0% 0% 100% 0% round 0 0 50vw 50vw)`,
                  }
            }
            animate={
              reduceMotion
                ? {
                    opacity: 1,
                  }
                : {
                    clipPath: `inset(0% 0% 0% 0% round 0 0 0vw 0vw)`,
                  }
            }
            exit={
              reduceMotion
                ? {
                    opacity: 0,
                  }
                : {
                    clipPath: `inset(0% 0% 100% 0% round 0 0 50vw 50vw)`,
                  }
            }
            transition={{
              duration: 0.8,
              ease: [0.75, 0, 0.25, 1],
            }}
            className="ab-menu fixed inset-0 z-[70] bg-deep text-deep-foreground"
            key={`panel`}
          >
            <MenuPanel
              items={navItems}
              cta={cta}
              close={() => setOpen(false)}
              closeLabel={closeText}
              reduce={reduceMotion}
              brand={brand}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
export default Navbar;
