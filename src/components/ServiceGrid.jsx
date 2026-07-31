import { COLORS, Reveal } from "./shared.jsx";

function ServiceMiniCard({ title, image, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: 10,
          background: COLORS.white,
          borderRadius: 14,
          padding: "12px 12px 14px",
          border: `1px solid ${COLORS.mintSoft}`,
          height: "100%",
        }}
        className="onyx-card-hover onyx-service-card"
      >
        {/* Square image container — fills the card width, no wasted height */}
        <div
          style={{
            width: "100%",
            aspectRatio: "1 / 1",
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
            src={`/services/${image}`}
            alt={title}
            style={{
              width: "85%",
              height: "85%",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>

        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 13,
            color: COLORS.navy,
            lineHeight: 1.35,
            textAlign: "center",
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

/* ── Card grid — used by Home "Company Categories" and Services "Company Services" ── */
export function ServiceGroup({ heading, items, marginBottom = 64 }) {
  return (
    <>
      <Reveal>
        <ServiceSubheading>{heading}</ServiceSubheading>
      </Reveal>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(5, 1fr)",
          gap: 16,
          marginBottom,
        }}
        className="onyx-grid-5"
      >
        {items.map(({ title, image }, i) => (
          <ServiceMiniCard
            key={`${heading}-${title}-${i}`}
            title={title}
            image={image}
            delay={i * 0.03}
          />
        ))}
      </div>
    </>
  );
}

/* ── Pill ── */
function ServicePill({ title, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: COLORS.white,
          border: `1px solid ${COLORS.mintSoft}`,
          borderRadius: 999,
          padding: "10px 18px",
          whiteSpace: "nowrap",
        }}
      >
        <span
          style={{
            width: 7,
            height: 7,
            borderRadius: "50%",
            background: COLORS.teal,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 600,
            fontSize: 13.5,
            color: COLORS.navy,
            lineHeight: 1.2,
          }}
        >
          {title}
        </span>
      </div>
    </Reveal>
  );
}

/* ── Horizontal pill list — Service Categories & Individual Services ── */
export function ServiceListGroup({ heading, items, marginBottom = 64 }) {
  return (
    <div style={{ marginBottom }}>
      <Reveal>
        <ServiceSubheading>{heading}</ServiceSubheading>
      </Reveal>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
        {items.map((title, i) => (
          <ServicePill
            key={`${heading}-${title}-${i}`}
            title={title}
            delay={i * 0.03}
          />
        ))}
      </div>
    </div>
  );
}
