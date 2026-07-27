import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  ShieldCheck, Zap, ScrollText, UserCheck, HeartHandshake, Wallet,
  ArrowRight, ArrowUpRight, CheckCircle2, FileText, Building2,
  Receipt, Award, Star
} from "lucide-react";
import { COLORS, WHATSAPP_LINK, Reveal, Eyebrow, H2Style, PStyle, LinkArrowStyle } from "../components/shared.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import { FAQS } from "../data/faqs.js";
import { ServiceGroup } from "../components/ServiceGrid.jsx";
import { CATEGORY_SERVICES } from "../data/services.js";

/* ── Hero: signature "Problem → Resolved" mechanic ── */
const PROBLEMS = [
  { problem: "I don't know how to get my Tax Clearance Certificate.", resolved: "Your TCC, processed correctly — start to finish." },
  { problem: "My company isn't tax compliant.", resolved: "Full compliance, restored and maintained." },
  { problem: "I need my TIN, urgently.", resolved: "TIN generation, handled without the back-and-forth." },
  { problem: "I want to register my business.", resolved: "Registration done right, the first time." },
  { problem: "I don't know which certificates I even need.", resolved: "A clear compliance map, built around your business." },
];

const HERO_BANNERS = [
  { src: "/onyeoma1.jpeg", alt: "Onyeoma Consulting Services — promotional banner 1" },
  { src: "/onyeoma2.jpeg", alt: "Onyeoma Consulting Services — promotional banner 2" },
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

  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerFade, setBannerFade] = useState(true);

  useEffect(() => {
    const t = setInterval(() => {
      setBannerFade(false);
      setTimeout(() => {
        setBannerIdx((i) => (i + 1) % HERO_BANNERS.length);
        setBannerFade(true);
      }, 350);
    }, 6500);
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
        {/* Banner placeholder — drop real marketing images into /public and
            swap HERO_BANNERS' src values above. Sizing (aspect-ratio +
            object-fit) is already set up so no layout changes are needed
            later. Cycles the same way the problem/resolved text below does. */}
        <Reveal>
          <div
            style={{
              borderRadius: 20,
              overflow: "hidden",
              aspectRatio: "16 / 9",
              background: COLORS.mintSoft,
              border: `1px solid ${COLORS.mint}`,
              marginBottom: 40,
            }}
            className="onyx-hero-banner"
          >
            <img
              src={HERO_BANNERS[bannerIdx].src}
              alt={HERO_BANNERS[bannerIdx].alt}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                display: "block",
                opacity: bannerFade ? 1 : 0,
                transform: bannerFade ? "translateY(0)" : "translateY(6px)",
                transition: "all 0.35s ease",
              }}
            />
          </div>
        </Reveal>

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
                    2–10 working days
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

        <ServiceGroup heading="Service Categories" items={CATEGORY_SERVICES} marginBottom={0} />

        <Reveal delay={0.2}>
          <div style={{ textAlign: "center", marginTop: 40 }}>
            <Link to="/services" style={LinkArrowStyle}>
              See all services <ArrowUpRight size={16} />
            </Link>
          </div>
        </Reveal>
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

/* ── FAQ teaser — shows a fixed subset of the shared FAQS list; the full
   list lives at /faqs (src/pages/FAQs.jsx) via the same FAQAccordion ── */
function FAQTeaser() {
  return (
    <section id="faqs" style={{ padding: "100px 24px", background: COLORS.paper }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <Reveal>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <Eyebrow center>Common Questions</Eyebrow>
            <h2 style={{ ...H2Style, textAlign: "center" }}>Straightforward answers, upfront.</h2>
          </div>
        </Reveal>

        <FAQAccordion items={FAQS.slice(0, 3)} />

        <Reveal delay={0.2}>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <Link to="/faqs" style={LinkArrowStyle}>
              View all FAQs <ArrowUpRight size={16} />
            </Link>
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

export default function Home() {
  return (
    <>
      <Hero />
      <WhyChoose />
      <Stats />
      <Services />
      <Process />
      <Testimonials />
      <FAQTeaser />
      <FinalCTA />
    </>
  );
}
