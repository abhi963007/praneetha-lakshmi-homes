/** Endless horizontal ticker (CSS animation, pauses on hover). */
export default function Marquee({ items, className = "", speed = 40, separator = "✦" }) {
  const row = (hidden) => (
    <div className="ip-marquee-row" aria-hidden={hidden || undefined}>
      {items.map((t, i) => (
        <span key={i} className="ip-marquee-item">
          {t}
          <span className="ip-marquee-sep">{separator}</span>
        </span>
      ))}
    </div>
  );
  return (
    <div className={`ip-marquee ${className}`} style={{ "--ip-marquee-speed": `${speed}s` }}>
      <div className="ip-marquee-track">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
