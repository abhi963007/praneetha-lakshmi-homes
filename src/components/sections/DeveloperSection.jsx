import SectionHeading from "../inner/SectionHeading";
import { MAIN_SITE } from "../../data/site";

/** Who is building Lakshmi Homes, with their other communities. */
export default function DeveloperSection({ label, title, text, stats, projects }) {
  return (
    <section className="ip-section ip-section-deep" aria-label={title}>
      <div className="ip-wrap">
        <SectionHeading label={label} title={title} />
        <div className="lh-dev">
          <div>
            <p className="ip-body-lg">{text}</p>
            <dl className="lh-dev-stats">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt>{s.value}</dt>
                  <dd>{s.label}</dd>
                </div>
              ))}
            </dl>
            <a className="ip-link-btn" href={MAIN_SITE} target="_blank" rel="noopener">
              Visit Praneeta Developers ↗
            </a>
          </div>
          <ul className="lh-dev-list">
            {projects.map((p) => (
              <li key={p.name}>
                <span>{p.name}</span>
                <span>{p.place}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
