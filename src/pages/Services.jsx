import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import {
  COLORS,
  Reveal,
  Eyebrow,
  H2Style,
  PStyle,
  LinkArrowStyle,
} from "../components/shared.jsx";
import {
  ServiceGroup,
  ServiceListGroup,
} from "../components/ServiceGrid.jsx";
import {
  SERVICE_CATEGORIES,
  INDIVIDUAL_SERVICES,
  COMPANY_SERVICES,
} from "../data/services.js";

export default function Services() {
  return (
    <section
      style={{ padding: "56px 24px 100px", background: COLORS.paperWarm }}
    >
      <div style={{ maxWidth: 1240, margin: "0 auto" }}>
        <Reveal>
          <Link to="/" style={LinkArrowStyle}>
            <ArrowLeft size={16} /> Back to home
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div style={{ maxWidth: 560, marginTop: 32, marginBottom: 56 }}>
            <Eyebrow>What We Do</Eyebrow>
            <h2 style={H2Style}>
              Every certificate. Every filing. One partner.
            </h2>
            <p style={{ ...PStyle, marginTop: 14 }}>
              The full breakdown of what we handle - grouped by category,
              for individuals, and for registered companies.
            </p>
          </div>
        </Reveal>

        {/* Pill lists — no images */}
        <ServiceListGroup
          heading="Service Categories"
          items={SERVICE_CATEGORIES}
        />
        <ServiceListGroup
          heading="Individual Services"
          items={INDIVIDUAL_SERVICES}
        />

        {/* Card grid with images */}
        <ServiceGroup
          heading="Company Services"
          items={COMPANY_SERVICES}
          marginBottom={0}
        />
      </div>
    </section>
  );
}
