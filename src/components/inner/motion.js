// Shared easing + varied section-wise reveal presets for inner pages.
export const EASE = [0.25, 1, 0.5, 1];
export const EASE_IN_OUT = [0.75, 0, 0.25, 1];

export const rise = (delay = 0, distance = 40) => ({
  initial: { opacity: 0, y: distance },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.95, ease: EASE, delay },
});

export const wipe = (delay = 0) => ({
  initial: { clipPath: "inset(0% 100% 0% 0%)" },
  whileInView: { clipPath: "inset(0% 0% 0% 0%)" },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 1.25, ease: EASE_IN_OUT, delay },
});

export const curtain = (delay = 0) => ({
  initial: { clipPath: "inset(99% 0% 0% 0%)", opacity: 0.2 },
  whileInView: { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 },
  viewport: { once: true, amount: "some", margin: "0px 0px 25% 0px" },
  transition: { duration: 1.15, ease: EASE_IN_OUT, delay },
});

export const archReveal = (delay = 0) => ({
  initial: { clipPath: "inset(16% 10% 16% 10% round 999px)", opacity: 0.3 },
  whileInView: { clipPath: "inset(0% 0% 0% 0% round 0px)", opacity: 1 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 1.3, ease: EASE_IN_OUT, delay },
});

export const flipIn = (delay = 0) => ({
  initial: { opacity: 0, y: 48, rotateX: 16, transformPerspective: 1200 },
  whileInView: { opacity: 1, y: 0, rotateX: 0, transformPerspective: 1200 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 1.05, ease: EASE, delay },
});

export const slideLeft = (delay = 0, distance = 48) => ({
  initial: { opacity: 0, x: distance },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.95, ease: EASE, delay },
});

export const slideRight = (delay = 0, distance = 48) => ({
  initial: { opacity: 0, x: -distance },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.95, ease: EASE, delay },
});

export const blurUp = (delay = 0) => ({
  initial: { opacity: 0, y: 26, filter: "blur(8px)" },
  whileInView: { opacity: 1, y: 0, filter: "blur(0px)" },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 1.0, ease: EASE, delay },
});

export const scaleIn = (delay = 0) => ({
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.9, ease: EASE, delay },
});

export const REVEAL_VARIANTS = {
  rise,
  wipe,
  curtain,
  arch: archReveal,
  flip: flipIn,
  slideLeft,
  slideRight,
  blurUp,
  scaleIn,
};
