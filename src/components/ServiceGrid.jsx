import { CheckCircle2 } from "lucide-react";
import { COLORS, Reveal } from "./shared.jsx";

function ServiceMiniCard({ title, delay = 0 }) {
  return (
    <Reveal delay={delay}>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          background: COLORS.white,
          borderRadius: 14,
          padding: "16px 16px",
          border: `1px solid ${COLORS.mintSoft}`,
          minHeight: 140,
          height: "100%",
        }}
        className="onyx-card-hover onyx-service-card"
      >
        <div
          style={{
            width: 30,
            height: 30,
            minWidth: 30,
            borderRadius: 9,
            background: COLORS.navy,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <CheckCircle2 size={15} color={COLORS.mint} />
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
