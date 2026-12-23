import { motion, useReducedMotion } from "motion/react";
import { REVEAL_VARIANTS, rise } from "./motion";

/**
 * Scroll-triggered reveal wrapper supporting varied creative transitions:
 * rise | curtain | arch | flip | slideLeft | slideRight | blurUp | scaleIn | wipe
 */
export default function Reveal({
  as = "div",
  variant = "rise",
  delay = 0,
  distance = 40,
  className,
  style,
  id,
  children,
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const preset = REVEAL_VARIANTS[variant] || rise;
  const props = reduce ? {} : preset(delay, distance);
  return (
    <Tag id={id} className={className} style={style} {...props}>
      {children}
    </Tag>
  );
}
