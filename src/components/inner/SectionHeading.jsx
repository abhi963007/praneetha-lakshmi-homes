import { EraTitle } from "../kit/EraTitle";
import Reveal from "./Reveal";

/** Small gold label + Era-style animated title (+ optional script word). */
export default function SectionHeading({ label, title, script, align = "center", className = "", titleClassName = "" }) {
  return (
    <div className={`ip-heading ip-heading-${align} ${className}`}>
      {label ? (
        <Reveal as="p" className="ip-label" distance={16}>
          {label}
        </Reveal>
      ) : null}
      <EraTitle
        text={title}
        script={script}
        align={align === "center" ? "center" : "left"}
        className={`ip-title ${titleClassName}`}
        scriptClassName="ip-title-script"
      />
    </div>
  );
}
