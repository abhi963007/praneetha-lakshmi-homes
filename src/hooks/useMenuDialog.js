import { useEffect, useRef } from "react";
import { useLenis } from "lenis/react";

const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/**
 * Modal behaviour for the full-screen menu: locks page scroll (and Lenis),
 * traps Tab focus inside `panelRef`, closes on Escape and restores focus.
 */
export function useMenuDialog(open, panelRef, onClose, lockScroll = true) {
  const lenis = useLenis();
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    const opener =
      document.activeElement instanceof HTMLElement && document.activeElement !== document.body
        ? document.activeElement
        : null;
    if (lockScroll) {
      html.style.overflow = "hidden";
      lenis?.stop();
    }
    const focusables = () => {
      const panel = panelRef.current;
      if (!panel) return [];
      const items = Array.from(panel.querySelectorAll(FOCUSABLE)).filter(
        (el) => !el.closest("[inert]") && el.getClientRects().length > 0,
      );
      // keep the menu toggle in the tab loop when it sits outside the panel
      return opener && !panel.contains(opener) && opener.isConnected && opener.hasAttribute("aria-expanded")
        ? [opener, ...items]
        : items;
    };
    const frame = requestAnimationFrame(() => {
      const panel = panelRef.current;
      focusables()
        .find((el) => panel?.contains(el))
        ?.focus({ preventScroll: true });
    });
    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const index = items.indexOf(document.activeElement);
      if (e.shiftKey && index <= 0) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && (index === -1 || index === items.length - 1)) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("keydown", onKeyDown);
      if (lockScroll) {
        html.style.overflow = prevOverflow;
        lenis?.start();
      }
      if (opener?.isConnected) opener.focus({ preventScroll: true });
    };
  }, [open, lenis, lockScroll, panelRef]);
}
