import { renderEm, stripEm } from "../../lib/emText";
import { useEffect, useState } from "react";
import { motion } from "motion/react";
const EASE = [0.25, 1, 0.5, 1];

/* Two images on one card that flip (3D, around the Y axis) every few seconds */
function FlipCard({ images, alt, delay }) {
  const [flipped, setFlipped] = useState(false);
  useEffect(() => {
    let id;
    const start = setTimeout(() => {
      id = setInterval(() => setFlipped((f) => !f), 4500);
    }, delay || 0);
    return () => {
      clearTimeout(start);
      clearInterval(id);
    };
  }, [delay]);
  return (
    <div className="mv-flip" onMouseEnter={() => setFlipped((f) => !f)}>
      <div className={`mv-flip-inner` + (flipped ? ` is-flipped` : ``)}>
        <img
          src={images[0]}
          alt={alt}
          loading="lazy"
          className="mv-face mv-front"
        />
        <img
          src={images[1]}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="mv-face mv-back"
        />
      </div>
    </div>
  );
}
function Row({ item, index }) {
  const fromLeft = index % 2 === 0;
  const media = (
    <motion.div
      initial={{
        opacity: 0,
        x: fromLeft ? -120 : 120,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 1.1,
        ease: EASE,
      }}
      className="mv-media"
      key={`m`}
    >
      <FlipCard images={item.images} alt={item.alt} delay={index * 2200} />
    </motion.div>
  );
  const text = (
    <motion.div
      initial={{
        opacity: 0,
        x: fromLeft ? 80 : -80,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
        amount: 0.3,
      }}
      transition={{
        duration: 1.1,
        ease: EASE,
        delay: 0.15,
      }}
      className="mv-text"
      key={`t`}
    >
      <p className="mv-label">
        <span className="mv-num">{`0${index + 1}`}</span>
        {item.label}
      </p>
      <h3 className="mv-quote">{item.quote}</h3>
      <p className="mv-role">{item.role}</p>
    </motion.div>
  );
  return (
    <div className={`mv-row` + (fromLeft ? `` : ` mv-row-rev`)}>
      {media}
      {text}
    </div>
  );
}
function MissionVisionFlip({ label, title, items = [] }) {
  return (
    <section aria-label={title ? stripEm(title) : `Mission and vision`} className="mv-section">
      <div className="mv-wrap">
        <header className="mv-head">
          {label ? <p className="mv-label">{label}</p> : null}
          {title ? <h2 className="mv-title">{renderEm(title)}</h2> : null}
        </header>
        {items.map((it, i) => (
          <Row item={it} index={i} key={i} />
        ))}
      </div>
    </section>
  );
}
export default MissionVisionFlip;
