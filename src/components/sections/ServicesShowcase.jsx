import { renderEm } from "../../lib/emText";
import { motion } from "motion/react";
const EASE = [0.25, 1, 0.5, 1];
const inView = {
  once: true,
  amount: 0.25,
};

/* Heading that reveals word by word, each word rising out of a mask */
function RevealTitle({ text }) {
  return (
    <motion.h2
      className="sv-title"
      initial="hidden"
      whileInView="show"
      viewport={inView}
      transition={{
        staggerChildren: 0.05,
      }}
    >
      {text.split(/\s+/).map((w, i) => (
        <span className="sv-word-mask" key={i}>
          <motion.span
            className="sv-word"
            variants={{
              hidden: {
                y: `110%`,
              },
              show: {
                y: `0%`,
                transition: {
                  duration: 0.9,
                  ease: EASE,
                  delay: 0.05 * i,
                },
              },
            }}
          >
            {renderEm(w)}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  );
}
function Card({ item, index }) {
  return (
    <motion.a
      href={item.href}
      className="sv-card"
      initial={{
        opacity: 0,
        y: 80,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={inView}
      transition={{
        duration: 1,
        ease: EASE,
        delay: 0.15 * index,
      }}
    >
      <div className="sv-img">
        <motion.img
          src={item.imageSrc}
          alt={item.imageAlt || ``}
          loading="lazy"
          initial={{
            scale: 1.25,
          }}
          whileInView={{
            scale: 1,
          }}
          viewport={inView}
          transition={{
            duration: 1.6,
            ease: EASE,
            delay: 0.15 * index,
          }}
        />
      </div>
      <div className="sv-body">
        <p className="sv-meta">
          <span className="sv-num">{`0${index + 1}`}</span>
          {item.tag}
        </p>
        <h3 className="sv-card-title">{item.title}</h3>
        <p className="sv-text">{item.description}</p>
        <span className="sv-link">Know more →</span>
      </div>
    </motion.a>
  );
}
function ServicesShowcase({
  label,
  title,
  description,
  points = [],
  items = [],
}) {
  return (
    <section aria-label={label || `Services`} className="sv-section">
      <div className="sv-wrap">
        <div className="sv-head">
          <div>
            <motion.p
              className="sv-label"
              initial={{
                opacity: 0,
                x: -30,
              }}
              whileInView={{
                opacity: 1,
                x: 0,
              }}
              viewport={inView}
              transition={{
                duration: 0.8,
                ease: EASE,
              }}
            >
              {label}
            </motion.p>
            <RevealTitle text={title} />
          </div>
          <motion.div
            className="sv-intro"
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={inView}
            transition={{
              duration: 1,
              ease: EASE,
              delay: 0.3,
            }}
          >
            <p>{description}</p>
            <ul className="sv-points">
              {points.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </motion.div>
        </div>
        <motion.div
          className="sv-rule"
          initial={{
            scaleX: 0,
          }}
          whileInView={{
            scaleX: 1,
          }}
          viewport={inView}
          transition={{
            duration: 1.4,
            ease: EASE,
          }}
        />
        <div className="sv-grid">
          {items.map((it, i) => (
            <Card item={it} index={i} key={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
export default ServicesShowcase;
