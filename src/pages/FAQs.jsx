import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { COLORS, Reveal, Eyebrow, H2Style, PStyle, LinkArrowStyle } from "../components/shared.jsx";
import FAQAccordion from "../components/FAQAccordion.jsx";
import { FAQS } from "../data/faqs.js";

export default function FAQs() {
  return (
    <section style={{ padding: "56px 24px 100px", background: COLORS.paper, minHeight: "60vh" }}>
      <div style={{ maxWidth: 860, margin: "0 auto" }}>
        <Reveal>
          <Link to="/" style={LinkArrowStyle}>
            <ArrowLeft size={16} /> Back to home
          </Link>
        </Reveal>

        <Reveal delay={0.05}>
          <div style={{ textAlign: "center", marginTop: 32, marginBottom: 48 }}>
            <Eyebrow center>Frequently Asked Questions</Eyebrow>
            <h2 style={{ ...H2Style, textAlign: "center" }}>Everything you need to know, in one place.</h2>
            <p style={{ ...PStyle, marginTop: 14, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
              Straightforward answers to the questions we hear most. Can't
              find yours? Reach out and we'll walk you through it directly.
            </p>
          </div>
        </Reveal>

        <FAQAccordion items={FAQS} />
      </div>
    </section>
  );
}
