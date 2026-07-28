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
            <h2 style={H2Style}>
              The person behind
              <br />
              <i>Onyeoma Consulting Services</i>.
            </h2>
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

              <div style={{ marginTop: 18 }}>
                <p
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontWeight: 700,
                    fontSize: 20,
                    color: COLORS.navy,
                    margin: 0,
                  }}
                >
                  Onyeoma Chinedu
                </p>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontWeight: 500,
                    fontSize: 14,
                    color: COLORS.slate,
                    margin: "2px 0 0",
                  }}
                >
                  Founder & Lead Consultant
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.16}>
            <div>
              <div
                style={{
                  border: `1.5px dashed ${COLORS.mint}`,
                  borderRadius: 16,
                  background: COLORS.mintSoft,
                  padding: "18px 22px",
                }}
              >
                <p style={{ ...PStyle, marginBottom: 12 }}>
                  <i>Onyeoma Chinedu</i> Onyeoma Chinedu is the founder and lead consultant of Onyeoma Consulting Services, and a Senior Consultant at K.E. Onuoha Chartered Accountants with over five years of professional experience in tax and compliance.
                </p>
                <p style={{ ...PStyle, marginBottom: 12 }}>
                  He founded Onyeoma Consulting Services with a clear purpose: to make tax compliance and statutory documentation simple, fast, and stress-free for Nigerian businesses and individuals.
                </p>
                <p style={PStyle}>
                  We handle every compliance document your business needs. Tax Clearance Certificates, company registrations, government filings, and statutory certificates, so you never have to navigate multiple agencies on your own.
                  You focus on your business. We handle the compliance.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
