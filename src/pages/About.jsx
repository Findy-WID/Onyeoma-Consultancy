import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { COLORS, Reveal, Eyebrow, H2Style, PStyle, LinkArrowStyle } from "../components/shared.jsx";

export default function About() {
  return (
    <section style={{ padding: "56px 24px 100px", background: COLORS.paper }}>
      <div style={{ maxWidth: 1000, margin: "0 auto" }}>
        <Reveal>
          <Link to="/" style={LinkArrowStyle}>
            <ArrowLeft size={16} /> Back to home
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div style={{ marginTop: 32, marginBottom: 48, maxWidth: 620 }}>
            <Eyebrow>About</Eyebrow>
            <h2 style={H2Style}>The person behind Onyeoma Consulting Services.</h2>
          </div>
        </Reveal>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "0.8fr 1.2fr",
            gap: 48,
            alignItems: "start",
          }}
          className="onyx-about-grid"
        >
          <Reveal delay={0.1}>
            <div>
              <div
                style={{
                  borderRadius: 24,
                  overflow: "hidden",
                  aspectRatio: "1 / 1",
                  background: COLORS.mintSoft,
                  border: `1px solid ${COLORS.mint}`,
                  maxWidth: 340,
                }}
              >
                {/* TODO: replace with the owner's real profile photo, e.g. src="/placeholder-profile.jpg" */}
                <img
                  src="/images/onyeoma-portrait.jpg"
                  alt="Onyeoma's image placeholder"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div>
              <div
                style={{
                  display: "inline-block",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 11.5,
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  color: COLORS.gold,
                  background: "rgba(194,161,77,0.12)",
                  border: `1px solid ${COLORS.gold}55`,
                  borderRadius: 999,
                  padding: "5px 12px",
                  marginBottom: 16,
                }}
              >
                PLACEHOLDER — REPLACE BEFORE LAUNCH
              </div>

              <h3
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontWeight: 600,
                  fontSize: 22,
                  color: COLORS.navy,
                  margin: "0 0 14px",
                }}
              >
                [Onyeoma's Full Name], Founder & Lead Consultant
              </h3>

              <div
                style={{
                  border: `1.5px dashed ${COLORS.mint}`,
                  borderRadius: 16,
                  background: COLORS.mintSoft,
                  padding: "18px 22px",
                }}
              >
                <p style={{ ...PStyle, marginBottom: 12 }}>
                  <i>Onyeoma</i> is the founder and lead consultant at Onyeoma
                  Consulting Services. [Provide 2–3 sentences here covering your
                  professional background, qualifications, and years of
                  experience in Nigerian tax consulting and business
                  compliance.]
                </p>
                <p style={PStyle}>
                  [Add a closing sentence about yourr approach, mission, or
                  what clients can expect when working with you.]
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
