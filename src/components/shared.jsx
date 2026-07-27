import { useState, useEffect, useRef } from "react";

/* ─────────────────────────────────────────────────────────────────────────
   Shared design tokens + primitives used across the layout chrome (Nav,
   Footer) and page content (Home sections). Kept in one place so future
   pages can reuse the same brand tokens without re-deriving them.
     Navy   #002C44  — primary, authority
     Teal   #0E8C80  — accent (web-safe deepened from brand mint #92DED5)
     Mint   #92DED5  — literal brand mint, used as light fields/highlights
     Ink    #0B1F27  — body text
     Paper  #FBFCFB  — background
     Gold   #C2A14D  — sparing premium accent
   Display face: Space Grotesk. Body: Inter.
───────────────────────────────────────────────────────────────────────── */

export const COLORS = {
  navy: "#002C44",
  navyDeep: "#001A2B",
  teal: "#0E8C80",
  tealDeep: "#0A6D63",
  mint: "#92DED5",
  mintSoft: "#E4F7F5",
  ink: "#0B1F27",
  slate: "#4A6270",
  paper: "#FBFCFB",
  paperWarm: "#F4FAF9",
  gold: "#C2A14D",
  white: "#FFFFFF",
};

/* ── WhatsApp contact */
export const WHATSAPP_NUMBER = "2349126604525";
export const WHATSAPP_MESSAGE = "Hi, I'd like to book a consultation with Onyeoma Consulting Services.";
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

/* ── Reveal-on-scroll wrapper ── */
export function Reveal({ children, delay = 0, y = 22 }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{
        transform: visible ? "translateY(0)" : `translateY(${y}px)`,
        opacity: visible ? 1 : 0,
        transition: `opacity 0.7s cubic-bezier(.2,.7,.3,1) ${delay}s, transform 0.7s cubic-bezier(.2,.7,.3,1) ${delay}s`,
      }}
    >
      {children}
    </div>
  );
}

/* ── shared style tokens ── */
export const Eyebrow = ({ children, center }) => (
  <div
    style={{
      display: "flex",
      alignItems: "center",
      gap: 8,
      justifyContent: center ? "center" : "flex-start",
      marginBottom: 14,
    }}
  >
    <div style={{ width: 24, height: 2, background: COLORS.gold }} />
    <span
      style={{
        fontFamily: "'Inter', sans-serif",
        fontSize: 12.5,
        fontWeight: 700,
        letterSpacing: "0.12em",
        color: COLORS.tealDeep,
      }}
    >
      {children.toUpperCase()}
    </span>
  </div>
);

export const H2Style = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  fontSize: "clamp(26px, 3.4vw, 38px)",
  color: COLORS.navy,
  margin: 0,
  lineHeight: 1.15,
  letterSpacing: "-0.01em",
};

export const PStyle = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 15.5,
  lineHeight: 1.65,
  color: COLORS.slate,
  margin: 0,
};

export const LinkArrowStyle = {
  fontFamily: "'Inter', sans-serif",
  fontWeight: 600,
  fontSize: 14.5,
  color: COLORS.navy,
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
};
