import { useState } from "react";
import { motion } from "motion/react";
import { WHATSAPP_HREF } from "../../data/site";
import { EASE } from "./motion";

/**
 * Enquiry form with floating labels and staggered field reveal.
 * Sends through the visitor's mail app (mailto) until a backend is connected.
 * fields: [{ name, label, type?, options?, full? }]
 */
export default function FancyForm({ fields, subject, button = "Send", values = {}, id }) {
  const [sent, setSent] = useState(false);
  const endpoint = import.meta.env.VITE_FORM_ENDPOINT;
  const accessKey = import.meta.env.VITE_FORM_ACCESS_KEY;
  // Enquiries go to the configured form service (Formspree / Web3Forms) when
  // VITE_FORM_ENDPOINT is set; otherwise WhatsApp opens with the lead prefilled.
  const submit = async (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    setSent(true);
    if (endpoint) {
      try {
        await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ ...(accessKey ? { access_key: accessKey } : {}), subject, ...data }),
        });
        return;
      } catch {
        /* fall through to WhatsApp */
      }
    }
    const lines = Object.entries(data)
      .filter(([, v]) => String(v).trim())
      .map(([k, v]) => `${k}: ${v}`);
    window.open(`${WHATSAPP_HREF}?text=${encodeURIComponent([subject, ...lines].join("\n"))}`, "_blank", "noopener");
  };
  return (
    <form
      id={id}
      className="ip-form"
      onSubmit={submit}
    >
      {fields.map((f, i) => {
        const common = { id: `${id || "f"}-${f.name}`, name: f.label, placeholder: " ", required: f.required };
        return (
          <motion.div
            key={f.name}
            className={`ip-field${f.full || f.type === "textarea" ? " ip-field-full" : ""}`}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.7, ease: EASE, delay: i * 0.05 }}
          >
            {f.type === "textarea" ? (
              <textarea rows={4} {...common} defaultValue={values[f.name] || ""} key={values[f.name] || "none"} />
            ) : f.type === "select" ? (
              <select {...common} defaultValue={values[f.name] || ""} key={values[f.name] || "none"}>
                <option value="" disabled>
                  {" "}
                </option>
                {f.options.map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            ) : (
              <input type={f.type || "text"} {...common} />
            )}
            <label htmlFor={common.id}>{f.label}</label>
            <span className="ip-field-line" aria-hidden="true" />
          </motion.div>
        );
      })}
      <div className="ip-form-foot ip-field-full">
        <p className="ip-small">
          By submitting this form, I consent to receive communications from Praneeta Developers through WhatsApp, SMS,
          email, phone calls, and other channels.
        </p>
        <button type="submit" className="ip-submit">
          <span>{sent ? "Thank you — we will be in touch" : button}</span>
          <span className="ip-submit-arrow" aria-hidden="true">
            →
          </span>
        </button>
      </div>
    </form>
  );
}
