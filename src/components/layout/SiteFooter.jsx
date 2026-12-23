import { MAP_URL } from "../../data/site";
const EXPLORE = [
  [`Home`, `/`],
  [`Villas`, `/#villas`],
  [`Clubhouse`, `/#amenities`],
  [`Location`, `/#location`],
  [`FAQs`, `/#faqs`],
  [`Enquire`, `/#contact`],
];
const PROJECTS = [
  [`Praneeta Developers`, `https://praneetadevelopers.in`],
  [`Privacy policy`, `https://praneetadevelopers.in/privacy-policy`],
  [`Disclaimer`, `https://praneetadevelopers.in/disclaimer`],
];
const LEGAL = [
  [`Project location`, MAP_URL],
];
const list = (rows) => (
  <ul>
    {rows.map(([t, h], i) => (
      <li key={i}>
        <a href={h}>{t}</a>
      </li>
    ))}
  </ul>
);

/* Site footer: four aligned columns, then the wave sign-off panel. */
function SiteFooter() {
  return (
    <footer className="sf" aria-label="Praneeta's Lakshmi Homes">
      <div className="sf-in">
        <div className="sf-grid">
          <div className="sf-intro">
            <div className="sf-intro-top">
              <img src="/brand/logo-full-white.png" alt="Praneeta Developers" width={898} height={272} className="sf-logo" />
              <p className="sf-lead">
                G+1 luxury gated villas on the Kardanur - Isnapur Radial Road. HMDA permission submission file no. 028775/HMDA/05772/SWDL/SKP2/2026.
              </p>
            </div>
            <a href={`#contact`} className="sf-btn">
              Enquire now
            </a>
          </div>
          <nav className="sf-col" aria-label="Explore">
            <p className="sf-h">Explore</p>
            {list(EXPLORE)}
          </nav>
          <nav className="sf-col" aria-label="Developer">
            <p className="sf-h">Developer</p>
            {list(PROJECTS)}
          </nav>
          <div className="sf-col">
            <p className="sf-h">Contact</p>
            <ul>
              <li>
                <a href="tel:+916293222333">+91 62932 22333</a>
              </li>
              <li>
                <a href="https://wa.me/916293222333" target="_blank" rel="noopener">WhatsApp</a>
              </li>
              <li>
                <a href="mailto:info@praneetadevelopers.in" className="sf-mail">
                  info@praneetadevelopers.in
                </a>
              </li>
            </ul>
            <p className="sf-addr">
              3rd Floor, Vista Hermosa – Lumbini Enclave, Backside Preston Prime Mall, Gachibowli, Hyderabad, Telangana 500032
            </p>
            <div className="sf-social sf-legal">
              {LEGAL.map(([t, h]) => (
                <a key={t} href={h} target="_blank" rel="noopener">
                  {t} ↗
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      {/* sign-off panel: wave artwork with the lock-up drawn over it (artwork is 1910 x 634) */}
      <div className="lgf">
        <svg className="lgf-lock" viewBox="0 0 1910 634" role="img" aria-label="Praneeta's Lakshmi Homes">
          <path className="lgf-rule" d="M620 133H775M1135 133H1290" />
          <text className="lgf-the" x="837" y="147" textLength="236" lengthAdjust="spacing">PRANEETA'S</text>
          <text className="lgf-word" x="501" y="317" textLength="909" lengthAdjust="spacingAndGlyphs">LAKSHMI</text>
          <text className="lgf-by" x="785" y="384" textLength="343" lengthAdjust="spacing">HOMES</text>
        </svg>
        <div className="lgf-bar">
          <p>© 2026 Praneeta Developers. All Rights Reserved.</p>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: `smooth`,
              });
            }}
          >
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
export default SiteFooter;
