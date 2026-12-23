import { motion, useReducedMotion } from "motion/react";
import { EASE, EASE_IN_OUT } from "./motion";

/** Blog card with 3D perspective lift, curtain image wipe, and hover zoom. */
export default function PostCard({ post, image, index = 0, large = false }) {
  const reduce = useReducedMotion();
  const delay = (index % 3) * 0.1;

  return (
    <motion.a
      href={`/blogs/${post.slug}`}
      className={`ip-post-card${large ? " ip-post-card-lg" : ""}`}
      initial={reduce ? false : { opacity: 0, y: 52, rotateX: 10, transformPerspective: 1200 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1200 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.95, ease: EASE, delay }}
    >
      <motion.span
        className="ip-post-media"
        initial={reduce ? false : { clipPath: "inset(99% 0% 0% 0%)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
        viewport={{ once: true, amount: "some", margin: "0px 0px 25% 0px" }}
        transition={{ duration: 1.1, ease: EASE_IN_OUT, delay: delay + 0.08 }}
      >
        <img src={image} alt="" loading="lazy" />
        <span className="ip-post-read" aria-hidden="true">
          Read
        </span>
      </motion.span>
      <span className="ip-post-body">
        <span className="ip-post-meta">
          <span className="ip-post-date">{post.date}</span>
          <span className="ip-post-min">{post.minutes} min read</span>
        </span>
        <span className="ip-post-title">{post.title}</span>
        {large ? <span className="ip-post-excerpt">{post.excerpt}</span> : null}
        {large ? null : (
          <span className="ip-post-foot" aria-hidden="true">
            <span>Read article</span>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </span>
        )}
      </span>
    </motion.a>
  );
}
