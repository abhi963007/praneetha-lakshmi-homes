import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { EASE } from "./motion";

/** Accordion list: one open item at a time, smooth height animation. */
export default function Accordion({ items, defaultOpen = 0, renderHead, renderBody, className = "" }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className={`ip-accordion ${className}`}>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={i} className={`ip-acc-item${isOpen ? " is-open" : ""}`}>
            <button type="button" className="ip-acc-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span className="ip-acc-num">{String(i + 1).padStart(2, "0")}</span>
              <span className="ip-acc-title">{renderHead(item, i)}</span>
              <span className="ip-acc-icon" aria-hidden="true" />
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="body"
                  className="ip-acc-body"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                >
                  <div className="ip-acc-inner">{renderBody(item, i)}</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
