import { useEffect } from "react";

/**
 * Sets html[data-nav-tone="footer"] while the top bar sits over the footer or
 * the "A home of your own" CTA, so the navbar can switch to plain white there
 * (it keeps its colour-inverting blend everywhere else). See abinandana.css.
 */
/**
 * True while the top bar sits over a dark hero photo or video: an inner-page
 * intro (.ip-intro), or the home hero until the curved About panel has risen
 * over the nav's corner. Keeps the logo and buttons pure white there instead
 * of colour-inverted.
 */
function overDarkHero() {
  const intro = document.querySelector(`.ip-intro`);
  if (intro) {
    const r = intro.getBoundingClientRect();
    return r.top <= 90 && r.bottom > 90;
  }
  const hero = document.querySelector(`[data-section="hero"] section`);
  if (!hero) {
    return false;
  }
  const h = hero.getBoundingClientRect();
  if (!(h.top <= 90 && h.bottom > 90)) {
    return false;
  }
  const about = document.querySelector(`[data-section="about"] section`);
  if (!about) {
    return true;
  }
  // The About panel has a big rounded top; at the nav's corner (≈ 70px in)
  // its edge sits lower than its top by the curve's depth there.
  const a = about.getBoundingClientRect();
  const radius = parseFloat(getComputedStyle(about).borderTopLeftRadius) || 0;
  const x = Math.min(radius, 70);
  const depth = radius - Math.sqrt(Math.max(0, radius * radius - (radius - x) ** 2));
  return a.top + depth > 110;
}

export function useNavTone(sectionIds = ["footer", "cta"]) {
  useEffect(() => {
    let raf = 0;
    const root = document.documentElement;
    const check = () => {
      raf = 0;
      const on =
        sectionIds.some((id) => {
          const el = document.getElementById(id);
          if (!el) {
            return false;
          }
          const r = el.getBoundingClientRect();
          return r.top <= 90 && r.bottom > 90;
        }) || overDarkHero();
      // The footer carries its own big logo, so the navbar logo steps aside
      // once the footer reaches the top of the screen.
      const foot = document.getElementById("footer");
      if (foot && foot.getBoundingClientRect().top <= 160) {
        root.setAttribute("data-over-footer", "");
      } else {
        root.removeAttribute("data-over-footer");
      }
      if (on) {
        root.setAttribute("data-nav-tone", "footer");
      } else {
        root.removeAttribute("data-nav-tone");
      }
    };
    const request = () => {
      if (!raf) {
        raf = requestAnimationFrame(check);
      }
    };
    window.addEventListener("scroll", request, {
      passive: true,
    });
    window.addEventListener("resize", request);
    const timer = setInterval(request, 500);
    request();
    return () => {
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
      clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
}
