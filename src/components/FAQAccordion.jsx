import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { COLORS, Reveal } from "./shared.jsx";

function FAQPill({ id, q, a, isOpen, onToggle, delay }) {
  const panelId = `${id}-panel`;
  return (
    <Reveal delay={delay}>
      <div
        style={{
          border: `1px solid ${COLORS.mintSoft}`,
          borderRadius: isOpen ? 24 : 999,
          background: COLORS.white,
          overflow: "hidden",
          transition: "border-radius 0.3s ease",
        }}
      >
        <button
          id={id}
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 16,
            padding: "18px 24px",
            background: "none",
            border: "none",
            cursor: "pointer",
            textAlign: "left",
          }}
        >
          <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15.5, color: COLORS.navy }}>
            {q}
          </span>
          <ChevronDown
            size={19}
            color={COLORS.teal}
            style={{
              transform: isOpen ? "rotate(180deg)" : "rotate(0)",
              transition: "transform 0.25s ease",
              flexShrink: 0,
            }}
          />
        </button>

        {/* Grid-rows trick animates height without a hardcoded max-height,
            so this stays correct for answers of any length. */}
        <div
          id={panelId}
          role="region"
          aria-labelledby={id}
          style={{
            display: "grid",
            gridTemplateRows: isOpen ? "1fr" : "0fr",
            transition: "grid-template-rows 0.3s ease",
          }}
        >
          <div style={{ overflow: "hidden" }}>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14.5,
                lineHeight: 1.65,
                color: COLORS.slate,
                padding: "0 24px 22px",
                margin: 0,
              }}
            >
              {a}
            </p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── Reusable FAQ accordion: one pill per question, one open at a time ── */
export default function FAQAccordion({ items }) {
  const [openIndex, setOpenIndex] = useState(-1);
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      {items.map((item, i) => (
        <FAQPill
          key={item.q}
          id={`faq-${i}`}
          q={item.q}
          a={item.a}
          isOpen={openIndex === i}
          onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
          delay={i * 0.05}
        />
      ))}
    </div>
  );
}
