import React, { useState, useEffect, useRef } from "react";
import {
  ShieldCheck, Zap, ScrollText, UserCheck, HeartHandshake, Wallet,
  ArrowRight, ArrowUpRight, Menu, X, Phone, MessageCircle, Mail,
  CheckCircle2, FileText, Building2, Landmark, Receipt, Award,
  ClipboardCheck, FileSearch, Send, BadgeCheck, ChevronDown, Star,
  MapPin, Clock
} from "lucide-react";

/* ─────────────────────────────────────────────────────────────────────────
   ONYEOMA CONSULTING SERVICES — Homepage
   Design tokens (derived from actual brand logo, extracted hex values):
     Navy   #002C44  — primary, authority
     Teal   #0E8C80  — accent (web-safe deepened from brand mint #92DED5)
     Mint   #92DED5  — literal brand mint, used as light fields/highlights
     Ink    #0B1F27  — body text
     Paper  #FBFCFB  — background
     Gold   #C2A14D  — sparing premium accent
   Display face: Space Grotesk (geometric, architectural — echoes the
   logo's geometric S-mark). Body: Inter.
   Signature: the "Problem → Resolved" cycling mechanic in the hero —
   directly dramatizes the brief's "Problems We Solve" section as the
   hero's organizing idea instead of a generic stat hero.
───────────────────────────────────────────────────────────────────────── */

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

/* ── WhatsApp contact */
const WHATSAPP_NUMBER = "2349126604525";
const WHATSAPP_MESSAGE = "Hi, I'd like to book a consultation with Onyeoma Consulting Services.";
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;

const COLORS = {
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

/* ── Reveal-on-scroll wrapper ── */
function Reveal({ children, delay = 0, y = 22 }) {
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
    { label: "About", href: "#home" },
    { label: "Services", href: "#services" },
    { label: "Process", href: "#process" },
    { label: "FAQs", href: "#faqs" },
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
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <LogoMark size={38} />
          <Wordmark size={18} />
        </div>

        <nav style={{ display: "none", gap: 36, alignItems: "center" }} className="onyx-desktop-nav">
          {links.map((l) => (
            <a
              key={l.label}
              href={l.href}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 14.5,
                fontWeight: 500,
                color: COLORS.ink,
                textDecoration: "none",
                position: "relative",
              }}
              className="onyx-nav-link"
            >
              {l.label}
            </a>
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
            <a
              key={l.label}
              href={l.href}
              onClick={() => setOpen(false)}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 16,
                fontWeight: 500,
                color: COLORS.ink,
                textDecoration: "none",
              }}
            >
              {l.label}
            </a>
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

/* ── Hero: signature "Problem → Resolved" mechanic ── */
const PROBLEMS = [
  { problem: "I don't know how to get my Tax Clearance Certificate.", resolved: "Your TCC, processed correctly — start to finish." },
  { problem: "My company isn't tax compliant.", resolved: "Full compliance, restored and maintained." },
  { problem: "I need my TIN, urgently.", resolved: "TIN generation, handled without the back-and-forth." },
  { problem: "I want to register my business.", resolved: "Registration done right, the first time." },
  { problem: "I don't know which certificates I even need.", resolved: "A clear compliance map, built around your business." },
];

function Hero() {
  const [idx, setIdx] = useState(0);
  const [fade, setFade] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setIdx((i) => (i + 1) % PROBLEMS.length);
        setFade(true);
      }, 350);
    }, 3400);
    return () => clearInterval(t);
  }, []);

  return (
    <section
      id="home"
      style={{
        position: "relative",
        overflow: "hidden",
        background: `linear-gradient(180deg, ${COLORS.paper} 0%, ${COLORS.paperWarm} 100%)`,
        padding: "64px 24px 96px",
      }}
    >
      {/* ambient gradient blob */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -160,
          right: -160,
          width: 560,
          height: 560,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.mint}55 0%, transparent 70%)`,
          filter: "blur(10px)",
        }}
      />
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: -200,
          left: -180,
          width: 460,
          height: 460,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${COLORS.navy}14 0%, transparent 70%)`,
        }}
      />

      <div style={{ maxWidth: 1240, margin: "0 auto", position: "relative" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1.15fr 0.85fr",
            gap: 56,
            alignItems: "center",
          }}
          className="onyx-hero-grid"
        >
          <div>
            <Reveal>
              <div
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: COLORS.mintSoft,
                  border: `1px solid ${COLORS.mint}`,
                  borderRadius: 999,
                  padding: "7px 16px",
                  marginBottom: 26,
                }}
              >
                <ShieldCheck size={15} color={COLORS.tealDeep} />
                <span
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: COLORS.tealDeep,
                    letterSpacing: "0.01em",
                  }}
                >
                  Licensed Tax & Compliance Consultants — Nigeria-wide
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <h1
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(34px, 4.6vw, 58px)",
                  lineHeight: 1.08,
                  color: COLORS.navy,
                  margin: 0,
                  letterSpacing: "-0.01em",
                }}
              >
                Simplifying tax compliance for individuals & businesses.
              </h1>
            </Reveal>

            <Reveal delay={0.16}>
              <p
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 17.5,
                  lineHeight: 1.65,
                  color: COLORS.slate,
                  maxWidth: 560,
                  margin: "22px 0 0",
                }}
              >
                We help Nigerian businesses and individuals stay compliant,
                obtain statutory certificates, process registrations, and
                navigate tax regulations — with clarity and complete peace
                of mind.
              </p>
            </Reveal>

            {/* Signature mechanic: cycling problem -> resolved */}
            <Reveal delay={0.22}>
              <div
                style={{
                  marginTop: 34,
                  background: COLORS.white,
                  border: `1px solid ${COLORS.mintSoft}`,
                  borderRadius: 16,
                  padding: "18px 22px",
                  maxWidth: 560,
                  boxShadow: "0 14px 40px rgba(0,44,68,0.07)",
                }}
              >
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 11.5,
                    fontWeight: 700,
                    letterSpacing: "0.12em",
                    color: COLORS.slate,
                    marginBottom: 10,
                  }}
                >
                  A PROBLEM WE HEAR EVERY WEEK
                </div>
                <div
                  style={{
                    minHeight: 64,
                    opacity: fade ? 1 : 0,
                    transform: fade ? "translateY(0)" : "translateY(6px)",
                    transition: "all 0.35s ease",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 15.5,
                      fontWeight: 600,
                      color: COLORS.ink,
                      margin: 0,
                      fontStyle: "italic",
                    }}
                  >
                    "{PROBLEMS[idx].problem}"
                  </p>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 8,
                      marginTop: 10,
                    }}
                  >
                    <CheckCircle2 size={16} color={COLORS.teal} />
                    <span
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 14.5,
                        color: COLORS.tealDeep,
                        fontWeight: 600,
                      }}
                    >
                      {PROBLEMS[idx].resolved}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.3}>
              <div style={{ display: "flex", gap: 14, marginTop: 36, flexWrap: "wrap" }}>
                <a
                  href="#consult"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: 15,
                    color: COLORS.white,
                    background: COLORS.navy,
                    textDecoration: "none",
                    padding: "15px 28px",
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    boxShadow: "0 10px 26px rgba(0,44,68,0.24)",
                  }}
                  className="onyx-btn-navy"
                >
                  Get Started <ArrowRight size={17} />
                </a>
                <a
                  href="#consult"
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 600,
                    fontSize: 15,
                    color: COLORS.navy,
                    background: "transparent",
                    border: `1.5px solid ${COLORS.navy}33`,
                    textDecoration: "none",
                    padding: "15px 28px",
                    borderRadius: 999,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                  className="onyx-btn-ghost"
                >
                  Book a Consultation
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right: abstract illustrated panel (no stock photo) */}
          <Reveal delay={0.2}>
            <div style={{ position: "relative" }}>
              <div
                style={{
                  borderRadius: 28,
                  background: `linear-gradient(155deg, ${COLORS.navy} 0%, ${COLORS.navyDeep} 100%)`,
                  padding: 32,
                  position: "relative",
                  overflow: "hidden",
                  minHeight: 440,
                }}
              >
                <div
                  aria-hidden
                  style={{
                    position: "absolute",
                    inset: 0,
                    backgroundImage: `radial-gradient(circle at 20% 20%, ${COLORS.mint}22 0%, transparent 45%)`,
                  }}
                />
                <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: 14 }}>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: "0.12em",
                      color: COLORS.mint,
                      marginBottom: 4,
                    }}
                  >
                    YOUR COMPLIANCE STATUS
                  </div>
                  {[
                    { icon: FileText, label: "Tax Clearance Certificate", status: "Active" },
                    { icon: Building2, label: "CAC Registration", status: "Verified" },
                    { icon: Receipt, label: "Annual Returns", status: "Filed" },
                    { icon: Award, label: "Statutory Certificates", status: "Up to date" },
                  ].map((row, i) => (
                    <div
                      key={i}
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        border: "1px solid rgba(146,222,213,0.18)",
                        borderRadius: 14,
                        padding: "14px 16px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        backdropFilter: "blur(6px)",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div
                          style={{
                            width: 34,
                            height: 34,
                            borderRadius: 10,
                            background: COLORS.mint,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            flexShrink: 0,
                          }}
                        >
                          <row.icon size={17} color={COLORS.navy} />
                        </div>
                        <span
                          style={{
                            fontFamily: "'Inter', sans-serif",
                            fontSize: 13.5,
                            fontWeight: 500,
                            color: COLORS.white,
                          }}
                        >
                          {row.label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "'Inter', sans-serif",
                          fontSize: 11.5,
                          fontWeight: 700,
                          color: COLORS.mint,
                          background: "rgba(146,222,213,0.14)",
                          padding: "4px 10px",
                          borderRadius: 999,
                        }}
                      >
                        {row.status}
                      </span>
                    </div>
                  ))}

                  <div
                    style={{
                      marginTop: 8,
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                      padding: "12px 4px 0",
                    }}
                  >
                    <div style={{ display: "flex" }}>
                      {[0, 1, 2].map((i) => (
                        <div
                          key={i}
                          style={{
                            width: 26,
                            height: 26,
                            borderRadius: "50%",
                            background: COLORS.mint,
                            border: `2px solid ${COLORS.navy}`,
                            marginLeft: i === 0 ? 0 : -8,
                          }}
                        />
                      ))}
                    </div>
                    <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: "rgba(255,255,255,0.65)" }}>
                      Managed entirely by your Onyeoma consultant
                    </span>
                  </div>
                </div>
              </div>

              <div
                style={{
                  position: "absolute",
                  bottom: -22,
                  left: -22,
                  background: COLORS.white,
                  borderRadius: 16,
                  padding: "14px 18px",
                  boxShadow: "0 16px 40px rgba(0,44,68,0.16)",
                  display: "flex",
                  alignItems: "center",
                  gap: 10,
                }}
              >
                <div
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 10,
                    background: COLORS.mintSoft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Zap size={18} color={COLORS.tealDeep} />
                </div>
                <div>
                  <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 16, color: COLORS.navy }}>
                    7–14 days
                  </div>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: COLORS.slate }}>
                    Avg. registration time
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ── Why Choose Onyeoma ── */
const WHY = [
  { icon: ShieldCheck, title: "Trusted Tax Experts", desc: "Deep, current knowledge of Nigerian tax and statutory law — applied correctly, every time." },
  { icon: Zap, title: "Fast Processing", desc: "Streamlined filing and submission so you're not waiting longer than necessary." },
  { icon: ScrollText, title: "Regulatory Compliance", desc: "Full alignment with CAC, FIRS, and other statutory bodies — handled end to end." },
  { icon: UserCheck, title: "Professional Guidance", desc: "Clear, jargon-free advice so you always understand exactly where you stand." },
  { icon: HeartHandshake, title: "Personalized Support", desc: "A dedicated consultant who knows your file — not a ticket number in a queue." },
  { icon: Wallet, title: "Affordable Solutions", desc: "Transparent, fair pricing with no hidden fees or last-minute surprises." },
];

function WhyChoose() {
  return (
    <section id="about" style={{ padding: "100px 24px", background: COLORS.paper }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 56 }}>
            <Eyebrow>Why Onyeoma</Eyebrow>
            <h2 style={H2Style}>
              The standard our name demands.
            </h2>
            <p style={{ ...PStyle, marginTop: 14 }}>
              "Onyeoma" means a good person — dependable, honest, and
              genuinely on your side. It's not a tagline. It's how every
              engagement is run.
            </p>
          </div>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: 24,
          }}
          className="onyx-grid-3"
        >
          {WHY.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.06}>
              <div
                style={{
                  background: COLORS.white,
                  border: `1px solid ${COLORS.mintSoft}`,
                  borderRadius: 20,
                  padding: 28,
                  height: "100%",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                }}
                className="onyx-card-hover"
              >
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    background: COLORS.mintSoft,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 18,
                  }}
                >
                  <item.icon size={22} color={COLORS.tealDeep} />
                </div>
                <h3
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 600,
                    fontSize: 18,
                    color: COLORS.navy,
                    margin: "0 0 8px",
                  }}
                >
                  {item.title}
                </h3>
                <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14.5, lineHeight: 1.6, color: COLORS.slate, margin: 0 }}>
                  {item.desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Stats ── */
const STATS = [
  { value: "500+", label: "Businesses Assisted" },
  { value: "2,000+", label: "Certificates Processed" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "10+", label: "Years Combined Experience" },
];

function Stats() {
  return (
    <section style={{ background: COLORS.navy, padding: "64px 24px", position: "relative", overflow: "hidden" }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: 900,
          height: 300,
          background: `radial-gradient(ellipse, ${COLORS.mint}14 0%, transparent 70%)`,
        }}
      />
      <div
        style={{
          maxWidth: 1240,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: 24,
          position: "relative",
        }}
        className="onyx-grid-4"
      >
        {STATS.map((s, i) => (
          <Reveal key={s.label} delay={i * 0.08}>
            <div style={{ textAlign: "center" }}>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 700,
                  fontSize: "clamp(30px, 4vw, 42px)",
                  color: COLORS.mint,
                }}
              >
                {s.value}
              </div>
              <div
                style={{
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 13.5,
                  color: "rgba(255,255,255,0.7)",
                  marginTop: 6,
                }}
              >
                {s.label}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <p
        style={{
          textAlign: "center",
          fontFamily: "'Inter', sans-serif",
          fontSize: 11.5,
          color: "rgba(255,255,255,0.35)",
          marginTop: 36,
          marginBottom: 0,
        }}
      >
        Figures shown are placeholders — replace with verified company data before launch.
      </p>
    </section>
  );
}

/* ── Services preview ── */
const CATEGORY_SERVICES = [
  "Tax Consulting",
  "Tax Advisory",
  "Tax Planning",
  "Tax Compliance",
  "Tax Filing",
  "VAT Filing",
  "Personal Income Tax & Corporate Tax",
  "Tax Clearance Certificates",
  "TIN Generation",
  "Migration to Rev360",
];

const INDIVIDUAL_SERVICES = [
  "Personal Income Tax",
  "Tax Clearance Certificate",
  "PAYE",
  "Personal TIN Generation",
  "Tax Advisory",
];

const COMPANY_SERVICES = [
  "Business Name Registration",
  "Limited Liability Company Registration",
  "Incorporated Trustee Registration (NGOs, Churches, Associations)",
  "Tax Clearance Certificate",
  "NSITF Certificate",
  "ITF Certificate",
  "BPP Certificate",
  "PENCOM Certificate",
  "Trademark Registration",
  "SCUML Registration",
  "DPR Certificates",
  "Company TIN Generation",
  "Auditing",
  "Company Profiles",
  "Audited Accounts",
  "Statements of Affairs",
  "Tax Advisory",
  "Regulatory & Business Compliance",
  "Annual Returns Support",
];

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

function ServiceSubheading({ children }) {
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

function Services() {
  return (
    <section id="services" style={{ padding: "100px 24px", background: COLORS.paperWarm }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <div style={{ maxWidth: 560, marginBottom: 56 }}>
            <Eyebrow>What We Do</Eyebrow>
            <h2 style={H2Style}>Every certificate. Every filing. One partner.</h2>
          </div>
        </Reveal>

        <Reveal>
          <ServiceSubheading>Service Categories</ServiceSubheading>
        </Reveal>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 64 }}
          className="onyx-grid-5"
        >
          {CATEGORY_SERVICES.map((title, i) => (
            <ServiceMiniCard key={`cat-${title}-${i}`} title={title} delay={i * 0.03} />
          ))}
        </div>

        <Reveal>
          <ServiceSubheading>Individual Services</ServiceSubheading>
        </Reveal>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16, marginBottom: 64 }}
          className="onyx-grid-5"
        >
          {INDIVIDUAL_SERVICES.map((title, i) => (
            <ServiceMiniCard key={`ind-${title}-${i}`} title={title} delay={i * 0.03} />
          ))}
        </div>

        <Reveal>
          <ServiceSubheading>Company Services</ServiceSubheading>
        </Reveal>
        <div
          style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 16 }}
          className="onyx-grid-5"
        >
          {COMPANY_SERVICES.map((title, i) => (
            <ServiceMiniCard key={`co-${title}-${i}`} title={title} delay={i * 0.03} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Process ── */
const STEPS = [
  { n: "01", title: "Consultation", desc: "We learn your situation and map exactly what's needed." },
  { n: "02", title: "Document Review", desc: "We check everything required so nothing causes delay later." },
  { n: "03", title: "Processing", desc: "We prepare and file with the relevant authority on your behalf." },
  { n: "04", title: "Submission", desc: "Your application is submitted and tracked until it moves." },
  { n: "05", title: "Certificate Delivery", desc: "You receive your certificate or registration — done." },
];

function Process() {
  return (
    <section id="process" style={{ padding: "100px 24px", background: COLORS.paper }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <div style={{ maxWidth: 620, marginBottom: 64 }}>
            <Eyebrow>How It Works</Eyebrow>
            <h2 style={H2Style}>A process that respects your time.</h2>
            <p style={{ ...PStyle, marginTop: 14 }}>
              Five steps, fully managed. You'll always know exactly what
              stage your file is at.
            </p>
          </div>
        </Reveal>

        <div style={{ position: "relative" }}>
          <div
            aria-hidden
            style={{
              position: "absolute",
              top: 26,
              left: "10%",
              right: "10%",
              height: 2,
              background: `linear-gradient(90deg, ${COLORS.mintSoft}, ${COLORS.mint}, ${COLORS.mintSoft})`,
              display: "none",
            }}
            className="onyx-process-line"
          />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 20 }} className="onyx-grid-5">
            {STEPS.map((s, i) => (
              <Reveal key={s.n} delay={i * 0.08}>
                <div style={{ textAlign: "left" }}>
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: "50%",
                      background: i === STEPS.length - 1 ? COLORS.navy : COLORS.white,
                      border: `2px solid ${COLORS.navy}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      color: i === STEPS.length - 1 ? COLORS.mint : COLORS.navy,
                      marginBottom: 18,
                      position: "relative",
                      zIndex: 2,
                    }}
                  >
                    {s.n}
                  </div>
                  <h3 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 16.5, color: COLORS.navy, margin: "0 0 6px" }}>
                    {s.title}
                  </h3>
                  <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: COLORS.slate, lineHeight: 1.55, margin: 0 }}>
                    {s.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Testimonials ── */
const TESTIMONIALS = [
  { name: "Adaeze N.", role: "Founder, Retail Business", quote: "I'd put off registering my business for a year. Onyeoma handled everything — I had my certificate in two weeks." },
  { name: "Tunde A.", role: "Managing Director, Logistics Co.", quote: "Our annual returns used to be a scramble every year. Now it's just handled, quietly, on time." },
  { name: "Funmilayo O.", role: "Independent Consultant", quote: "Clear answers, no jargon, no chasing. Exactly what I needed for my personal tax compliance." },
];

function Testimonials() {
  return (
    <section id="client-stories" style={{ padding: "100px 24px", background: COLORS.paperWarm }}>
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <div style={{ maxWidth: 560, marginBottom: 56 }}>
            <Eyebrow>Client Stories</Eyebrow>
            <h2 style={H2Style}>Trusted by people who needed it done right.</h2>
          </div>
        </Reveal>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }} className="onyx-grid-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.07}>
              <div
                style={{
                  background: COLORS.white,
                  borderRadius: 20,
                  padding: 28,
                  border: `1px solid ${COLORS.mintSoft}`,
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                }}
              >
                <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} size={14} fill={COLORS.gold} color={COLORS.gold} />
                  ))}
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: COLORS.ink,
                    fontStyle: "italic",
                    margin: "0 0 22px",
                    flex: 1,
                  }}
                >
                  "{t.quote}"
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      background: COLORS.navy,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontWeight: 700,
                      fontSize: 15,
                      color: COLORS.mint,
                      flexShrink: 0,
                    }}
                  >
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 14, color: COLORS.navy }}>
                      {t.name}
                    </div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: COLORS.slate }}>
                      {t.role}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── FAQ teaser ── */
const FAQS_PREVIEW = [
  { q: "How long does a Tax Clearance Certificate take to process?", a: "Typically 7–14 working days once all required documents are submitted correctly, though this can vary by jurisdiction." },
  { q: "Do you work with individuals, or only registered companies?", a: "Both. We support individual taxpayers, sole proprietors, SMEs, and established companies." },
  { q: "What documents do I need to register a business?", a: "Valid means of ID, proposed business name options, and your registered address — we'll guide you through the rest during consultation." },
];

function FAQTeaser() {
  const [open, setOpen] = useState(0);
  return (
    <section id="faqs" style={{ padding: "100px 24px", background: COLORS.paper }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Eyebrow center>Common Questions</Eyebrow>
            <h2 style={{ ...H2Style, textAlign: "center" }}>Straightforward answers, upfront.</h2>
          </div>
        </Reveal>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {FAQS_PREVIEW.map((f, i) => (
            <Reveal key={f.q} delay={i * 0.06}>
              <div
                style={{
                  border: `1px solid ${COLORS.mintSoft}`,
                  borderRadius: 16,
                  background: COLORS.white,
                  overflow: "hidden",
                }}
              >
                <button
                  onClick={() => setOpen(open === i ? -1 : i)}
                  style={{
                    width: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "20px 24px",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textAlign: "left",
                  }}
                >
                  <span style={{ fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 15.5, color: COLORS.navy }}>
                    {f.q}
                  </span>
                  <ChevronDown
                    size={19}
                    color={COLORS.teal}
                    style={{
                      transform: open === i ? "rotate(180deg)" : "rotate(0)",
                      transition: "transform 0.25s ease",
                      flexShrink: 0,
                      marginLeft: 16,
                    }}
                  />
                </button>
                <div
                  style={{
                    maxHeight: open === i ? 200 : 0,
                    overflow: "hidden",
                    transition: "max-height 0.3s ease",
                  }}
                >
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
                    {f.a}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal delay={0.2}>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            {/* TODO: /faqs is a placeholder — build a real FAQs page and route to it (see note below) */}
            <a href="/faqs" style={LinkArrowStyle}>
              View all FAQs <ArrowUpRight size={16} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ── Final CTA ── */
function FinalCTA() {
  return (
    <section id="consult" style={{ padding: "100px 24px", background: COLORS.navy, position: "relative", overflow: "hidden" }}>
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: -120,
          left: "50%",
          transform: "translateX(-50%)",
          width: 700,
          height: 400,
          background: `radial-gradient(ellipse, ${COLORS.mint}1c 0%, transparent 70%)`,
        }}
      />
      <Reveal>
        <div style={{ maxWidth: 680, margin: "0 auto", textAlign: "center", position: "relative" }}>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 700,
              fontSize: "clamp(28px, 4vw, 42px)",
              color: COLORS.white,
              margin: 0,
              lineHeight: 1.15,
            }}
          >
            Ready to become compliant?
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 16.5, color: "rgba(255,255,255,0.75)", margin: "16px 0 36px" }}>
            Let's simplify your tax journey — book a free consultation and
            we'll map exactly what your business or personal situation needs.
          </p>
          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Inter', sans-serif",
              fontWeight: 600,
              fontSize: 15.5,
              color: COLORS.navy,
              background: COLORS.mint,
              textDecoration: "none",
              padding: "16px 32px",
              borderRadius: 999,
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              boxShadow: "0 14px 34px rgba(146,222,213,0.22)",
            }}
            className="onyx-btn-mint"
          >
            Schedule a Consultation <ArrowRight size={17} />
          </a>
        </div>
      </Reveal>
    </section>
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

/* ── shared style tokens ── */
const Eyebrow = ({ children, center }) => (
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

const H2Style = {
  fontFamily: "'Space Grotesk', sans-serif",
  fontWeight: 700,
  fontSize: "clamp(26px, 3.4vw, 38px)",
  color: COLORS.navy,
  margin: 0,
  lineHeight: 1.15,
  letterSpacing: "-0.01em",
};

const PStyle = {
  fontFamily: "'Inter', sans-serif",
  fontSize: 15.5,
  lineHeight: 1.65,
  color: COLORS.slate,
  margin: 0,
};

const LinkArrowStyle = {
  fontFamily: "'Inter', sans-serif",
  fontWeight: 600,
  fontSize: 14.5,
  color: COLORS.navy,
  textDecoration: "none",
  display: "inline-flex",
  alignItems: "center",
  gap: 6,
};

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

export default function App() {
  useGoogleFonts();
  return (
    <div style={{ background: COLORS.paper, minHeight: "100vh" }}>
      <GlobalStyles />
      <Nav />
      <Hero />
      <WhyChoose />
      <Stats />
      <Services />
      <Process />
      <Testimonials />
      <FAQTeaser />
      <FinalCTA />
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
