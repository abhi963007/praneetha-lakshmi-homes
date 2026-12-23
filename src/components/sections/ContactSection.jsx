import SectionHeading from "../inner/SectionHeading";
import FancyForm from "../inner/FancyForm";
import { PHONE, PHONE_HREF, WHATSAPP_HREF, EMAIL, MAP_URL, CORPORATE_OFFICE, SALES_OFFICE, SITE_NAME } from "../../data/site";

const FIELDS = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "number", label: "Number", type: "tel", required: true, full: true },
  { name: "message", label: "Message", type: "textarea" },
];

/** Enquiry form beside the route map. */
export default function ContactSection() {
  return (
    <section className="ip-section ip-section-tint" aria-label="Enquire">
      <div className="ip-wrap">
        <SectionHeading label="Enquire" title="Find us and get in touch" />
        <div className="ip-contact-split">
          <div className="ip-map-card">
            <a href="/images/lh-route-map.webp" target="_blank" rel="noopener">
              <img className="lh-map" src="/images/lh-route-map.webp" alt="Route map to Praneeta Lakshmi Homes from ORR Exit 2A" width={1600} height={1200} loading="lazy" />
            </a>
            <p className="lh-contact">
              <a href={PHONE_HREF}>{PHONE}</a>
              <a href={WHATSAPP_HREF} target="_blank" rel="noopener">WhatsApp ↗</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </p>
            <p className="lh-contact"><a href={MAP_URL} target="_blank" rel="noopener">Open project location in Google Maps ↗</a></p>
            <p className="ip-small">{CORPORATE_OFFICE.label}: {CORPORATE_OFFICE.address}</p>
            <p className="ip-small">{SALES_OFFICE.label}: {SALES_OFFICE.address}</p>
          </div>
          <div className="cr-form-card">
            <FancyForm id="contact-form" subject={`${SITE_NAME} enquiry`} fields={FIELDS} button="Send enquiry" />
          </div>
        </div>
      </div>
    </section>
  );
}
