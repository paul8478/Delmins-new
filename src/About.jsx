import Pill from "./Pill.jsx";
import Banner3D from "./Banner3D.jsx";
import Company from "./Company.jsx";
import Vision from "./Vision.jsx";
import Trusted from "./Trusted.jsx";
import Industries from "./Industries.jsx";
import "./about.css";
import "./journey.css";

export default function About({ onNavigate }) {
  return (
    <main className="about journey">
      <Banner3D />

      <Company onExplore={() => onNavigate("products")} />

      <Vision />

      <Trusted />

      <Industries onMore={() => onNavigate("contact")} />

      <section className="au-cta">
        <h2>Ready to taste the legacy?</h2>
        <div>
          <Pill onClick={() => onNavigate("products")}>Shop snacks</Pill>
          <Pill tone="line" onClick={() => onNavigate("trade-desk")}>Contact us</Pill>
        </div>
      </section>
    </main>
  );
}
