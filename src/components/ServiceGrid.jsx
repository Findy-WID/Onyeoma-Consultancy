import { COLORS, Reveal } from "./shared.jsx";

function slugify(title) {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

function ServiceMiniCard({ title, delay = 0 }) {
  const slug = slugify(title);
  return (
    <Reveal delay={delay}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 12,
          background: COLORS.white,
          borderRadius: 14,
          padding: 16,
          border: `1px solid ${COLORS.mintSoft}`,
          height: "100%",
        }}
        className="onyx-card-hover onyx-service-card"
      >
        {/* Logo-mark tile — portrait, plain white background, image kept
            small and centered like a certification/regulatory body mark.
            TODO: replace with the real logo/mark for this service, e.g.
            src="/services/placeholder-tax-consulting.jpg" */}
        <div
          style={{
            width: "100%",
            aspectRatio: "3 / 4",
            borderRadius: 10,
            background: COLORS.white,
            border: `1px solid ${COLORS.mintSoft}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
          }}
        >
          <img
            src={`/services/placeholder-${slug}.jpg`}
            alt={`${title} — placeholder logo mark, replace before launch`}
            style={{ maxWidth: "60%", maxHeight: "60%", objectFit: "contain", display: "block" }}
          />
        </div>
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 13.5,
            color: COLORS.navy,
            lineHeight: 1.35,
          }}
        >
          {title}
        </span>
      </div>
    </Reveal>
  );
}

export function ServiceSubheading({ children }) {
  return (
    <h3
      style={{
        fontFamily: "'Space Grotesk', sans-serif",
        fontWeight: 600,
        fontSize: 20,
        color: COLORS.navy,
        margin: "0 0 20px",
      }}
    >
      {children}
    </h3>
  );
}

/* ── A labeled grid of service pills, reused by the landing page's
   Services section and the full /services page ── */
export function ServiceGroup({ heading, items, marginBottom = 64 }) {
  return (
    <>
      <Reveal>
        <ServiceSubheading>{heading}</ServiceSubheading>
      </Reveal>
      <div
        style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom }}
        className="onyx-grid-5"
      >
        {items.map((title, i) => (
          <ServiceMiniCard key={`${heading}-${title}-${i}`} title={title} delay={i * 0.03} />
        ))}
      </div>
    </>
  );
}
