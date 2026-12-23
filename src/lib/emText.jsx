// "Located in the Heart of *Manikonda*" -> the starred word becomes a gold italic accent.
export const stripEm = (s = "") => String(s).replace(/\*/g, "");
export const renderEm = (s = "") =>
  String(s)
    .split(/(\*[^*]+\*)/)
    .map((part, i) =>
      /^\*.+\*$/.test(part) ? (
        <em className="gold-em" key={i}>{part.replace(/\*/g, "")}</em>
      ) : (
        part
      ),
    );
