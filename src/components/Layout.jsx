import { useState, useEffect } from "react";
import { Outlet, Link } from "react-router-dom";
import { Menu, X, ArrowUpRight, Phone, MessageCircle, Mail } from "lucide-react";
import { COLORS, WHATSAPP_LINK } from "./shared.jsx";

const FONT_LINK_ID = "onyeoma-fonts";

function useGoogleFonts() {
  useEffect(() => {
    if (document.getElementById(FONT_LINK_ID)) return;
    const link = document.createElement("link");
    link.id = FONT_LINK_ID;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@400;500;600;700;800&display=swap";
    document.head.appendChild(link);
  }, []);
}

/* ── Logo mark (rebuilt as inline SVG matching the approved brand logo) ── */
function LogoMark({ size = 40, dark = false }) {
  const src = "/Onyeoma'sLogo.jpeg";
  return (
    <img
      src={src}
      alt="Onyeoma Consulting Services logo"
      width={size}
      height={size}
      style={{ display: "block", objectFit: "contain", borderRadius: "50%" }}
    />
  );
}

function Wordmark({ dark = false, size = 22 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.05 }}>
      <span
        style={{
          fontFamily: "'Space Grotesk', sans-serif",
          fontWeight: 700,
          fontSize: size,
          letterSpacing: "0.02em",
          color: dark ? COLORS.white : COLORS.navy,
        }}
      >
        ONYEOMA
      </span>
      <span
        style={{
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: size * 0.32,
          letterSpacing: "0.22em",
          color: dark ? COLORS.mint : COLORS.teal,
        }}
      >
        CONSULTING SERVICES
      </span>
    </div>
  );
}

/* Renders as a router <Link> when `to` is set (dedicated page), or a plain
   anchor when `href` is set (in-page scroll on the landing page). */
function NavItem({ item, onClick, style, className }) {
  if (item.to) {
    return (
      <Link to={item.to} onClick={onClick} style={style} className={className}>
        {item.label}
      </Link>
    );
  }
  return (
    <a href={item.href} onClick={onClick} style={style} className={className}>
      {item.label}
    </a>
  );
}

/* ── Nav ── */
function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  const links = [
    { label: "About", to: "/about" },
    { label: "Services", to: "/services" },
    { label: "FAQs", to: "/faqs" },
  ];
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 50,
        background: scrolled ? "rgba(251,252,251,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        borderBottom: scrolled ? `1px solid ${COLORS.mintSoft}` : "1px solid transparent",
        transition: "all 0.35s ease",
      }}
    >
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          padding: "16px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Link to="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <LogoMark size={38} />
          <Wordmark size={18} />
        </Link>

        <nav style={{ display: "none", gap: 36, alignItems: "center" }} className="onyx-desktop-nav">
          {links.map((l) => (
            <NavItem
              key={l.label}
              item={l}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14.5,
                fontWeight: 500,
                color: COLORS.ink,
                textDecoration: "none",
                position: "relative",
              }}
              className="onyx-nav-link"
            />
          ))}
        </nav>

        <div style={{ display: "none", alignItems: "center", gap: 14 }} className="onyx-desktop-cta">
          <a
            href="#"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              color: COLORS.navy,
              textDecoration: "none",
              padding: "10px 18px",
            }}
          >
            Get Started
          </a>
          <a
            href="#consult"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 14,
              color: COLORS.white,
              background: COLORS.navy,
              textDecoration: "none",
              padding: "12px 22px",
              borderRadius: 999,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              boxShadow: "0 6px 18px rgba(0,44,68,0.22)",
            }}
            className="onyx-btn-navy"
          >
            Book a Consultation <ArrowUpRight size={15} />
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            color: COLORS.navy,
            display: "flex",
          }}
          className="onyx-mobile-toggle"
          aria-label="Toggle menu"
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {open && (
        <div
          style={{
            background: COLORS.white,
            borderTop: `1px solid ${COLORS.mintSoft}`,
            padding: "20px 24px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
          className="onyx-mobile-toggle"
        >
          {links.map((l) => (
            <NavItem
              key={l.label}
              item={l}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 500,
                color: COLORS.ink,
                textDecoration: "none",
              }}
            />
          ))}
          <a
            href="#consult"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              color: COLORS.white,
              background: COLORS.navy,
              textDecoration: "none",
              padding: "13px 22px",
              borderRadius: 999,
              textAlign: "center",
              marginTop: 8,
            }}
          >
            Book a Consultation
          </a>
        </div>
      )}
    </header>
  );
}

/* ── Footer ── */
function Footer() {
  const cols = [
    {
      title: "Services",
      links: [
        { label: "Tax Consulting", href: "#services" },
        { label: "Auditing", href: "#services" },
        { label: "Tax Advisory", href: "#services" },
        { label: "PAYE", href: "#services" },
        { label: "Personal Income Tax", href: "#services" },
        { label: "Business Name Registration", href: "#services" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Process", href: "#process" },
        { label: "Testimonials", href: "#client-stories" },
        { label: "Careers", href: "#" },
      ],
    },
  ];

  const CONTACT_EMAIL = "onyeomaconsults@gmail.com";
  const CONTACT_PHONE = "+234 9126604525";
  return (
    <footer id="contact" style={{ background: COLORS.navyDeep, padding: "72px 24px 32px" }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.4fr repeat(3, 1fr)",
            gap: 40,
            paddingBottom: 48,
            borderBottom: "1px solid rgba(255,255,255,0.1)",
          }}
          className="onyx-footer-grid"
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 11, marginBottom: 16 }}>
              <LogoMark size={36} dark />
              <Wordmark dark size={17} />
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.55)", lineHeight: 1.6, maxWidth: 280 }}>
              Tax consulting and compliance for individuals and businesses
              across Nigeria - handled with clarity and care.
            </p>
            <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
              {[Phone, MessageCircle, Mail].map((Icon, i) => (
                <div
                  key={i}
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: 10,
                    background: "rgba(255,255,255,0.07)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Icon size={16} color={COLORS.mint} />
                </div>
              ))}
            </div>
          </div>
          {cols.map((col) => (
            <div key={col.title}>
              <h4 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 13, color: COLORS.white, letterSpacing: "0.05em", marginBottom: 16 }}>
                {col.title.toUpperCase()}
              </h4>
              <div style={{ display: "flex", flexDirection: "column", gap: 11}}>
                {col.links.map((l) => (
                  <a key={l.label} href={l.href} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
          <div>
            <h4 style={{ fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 13, color: COLORS.white, letterSpacing: "0.05em", marginBottom: 16 }}>
              CONTACT
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
              <a href={`mailto:${CONTACT_EMAIL}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>
                {CONTACT_EMAIL}
              </a>
              <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: "rgba(255,255,255,0.55)", textDecoration: "none" }}>
                {CONTACT_PHONE}
              </a>
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
            paddingTop: 28,
          }}
        >
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.4)" }}>
            © {new Date().getFullYear()} Onyeoma Consulting Services. All rights reserved.
          </span>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="#" style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>
              Privacy Policy
            </a>
            <a href="#" style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.4)", textDecoration: "none" }}>
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ── Floating WhatsApp ── */
function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      style={{
        position: "fixed",
        bottom: 24,
        right: 24,
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "#25D366",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 10px 28px rgba(37,211,102,0.4)",
        zIndex: 60,
        textDecoration: "none",
      }}
      className="onyx-whatsapp"
    >
      <MessageCircle size={26} color="#fff" fill="#fff" />
    </a>
  );
}

/* ── Global responsive + interaction styles ── */
function GlobalStyles() {
  return (
    <style>{`
      * { box-sizing: border-box; }
      html { scroll-behavior: smooth; }
      body { margin: 0; }
      section[id] { scroll-margin-top: 84px; }
      .onyx-nav-link::after {
        content: "";
        position: absolute;
        bottom: -4px;
        left: 0;
        width: 0;
        height: 2px;
        background: ${COLORS.teal};
        transition: width 0.25s ease;
      }
      .onyx-nav-link:hover::after { width: 100%; }
      .onyx-btn-navy:hover { transform: translateY(-2px); box-shadow: 0 14px 30px rgba(0,44,68,0.32); }
      .onyx-btn-ghost:hover { background: rgba(0,44,68,0.05); }
      .onyx-btn-mint:hover { transform: translateY(-2px); box-shadow: 0 18px 38px rgba(146,222,213,0.3); }
      .onyx-card-hover:hover { transform: translateY(-4px); box-shadow: 0 18px 40px rgba(0,44,68,0.1); }
      .onyx-service-card:hover { border-color: ${COLORS.teal}; }
      .onyx-whatsapp:hover { transform: scale(1.08); }
      .onyx-mobile-toggle { display: flex; }
      .onyx-desktop-nav, .onyx-desktop-cta { display: none; }
      a, button { outline-offset: 3px; }
      a:focus-visible, button:focus-visible { outline: 2px solid ${COLORS.teal}; }

      @media (min-width: 900px) {
        .onyx-desktop-nav { display: flex !important; }
        .onyx-desktop-cta { display: flex !important; }
        .onyx-mobile-toggle { display: none !important; }
        .onyx-hero-grid { grid-template-columns: 1.15fr 0.85fr !important; }
        .onyx-process-line { display: block !important; }
      }
      @media (max-width: 899px) {
        .onyx-hero-grid { grid-template-columns: 1fr !important; }
        .onyx-about-grid { grid-template-columns: 1fr !important; }
        .onyx-hero-banner { margin-bottom: 32px !important; }
        .onyx-grid-3 { grid-template-columns: repeat(2, 1fr) !important; }
        .onyx-grid-4 { grid-template-columns: repeat(2, 1fr) !important; gap: 32px !important; }
        .onyx-grid-5 { grid-template-columns: repeat(2, 1fr) !important; gap: 32px !important; }
        .onyx-footer-grid { grid-template-columns: 1fr 1fr !important; }
      }
      @media (max-width: 560px) {
        .onyx-grid-3 { grid-template-columns: 1fr !important; }
        .onyx-grid-4 { grid-template-columns: 1fr 1fr !important; }
        .onyx-grid-5 { grid-template-columns: 1fr !important; }
        .onyx-footer-grid { grid-template-columns: 1fr !important; }
      }
      @media (prefers-reduced-motion: reduce) {
        * { transition: none !important; animation: none !important; }
      }
    `}</style>
  );
}

export default function Layout() {
  useGoogleFonts();
  return (
    <div style={{ background: COLORS.paper, minHeight: "100vh" }}>
      <GlobalStyles />
      <Nav />
      <Outlet />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
