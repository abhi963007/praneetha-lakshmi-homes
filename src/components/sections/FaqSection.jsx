import SectionHeading from "../inner/SectionHeading";
import Accordion from "../inner/Accordion";

export default function FaqSection({ items }) {
  return (
    <section className="ip-section" aria-label="Frequently asked questions">
      <div className="ip-wrap lh-faq">
        <SectionHeading label="FAQs" title="Good to know" />
        <Accordion items={items} renderHead={(f) => f.q} renderBody={(f) => <p className="ip-body-lg">{f.a}</p>} />
      </div>
    </section>
  );
}
