import fssai from "./assets/logo-fssai.png";
import startupIndia from "./assets/logo-startup-india.png";
import upGovt from "./assets/logo-up-govt.png";
import apeda from "./assets/logo-apeda.png";
import bharati from "./assets/logo-bharati.png";
import fieo from "./assets/logo-fieo.png";
import "./partners.css";

/* height is in px; wide logos get less so they all look the same size */
const PARTNERS = [
  { name: "FSSAI", logo: fssai, height: 46 },
  { name: "Startup India", logo: startupIndia, height: 28 },
  { name: "Government of Uttar Pradesh", logo: upGovt, height: 56 },
  { name: "APEDA", logo: apeda, height: 52 },
  { name: "Bharati", logo: bharati, height: 58 },
  { name: "FIEO", logo: fieo, height: 56 },
];

const Row = ({ hidden }) => (
  <ul aria-hidden={hidden || undefined}>
    {PARTNERS.map((p) => (
      <li key={p.name}>
        <img src={p.logo} alt={p.name} style={{ "--h": p.height }} />
      </li>
    ))}
  </ul>
);

export default function Partners() {
  return (
    <section className="partners" aria-label="Our partners">
      <div className="pt-window">
        {/* two identical halves make the loop seamless */}
        <div className="pt-track">
          <div className="pt-half"><Row /><Row hidden /></div>
          <div className="pt-half" aria-hidden="true"><Row /><Row /></div>
        </div>
      </div>
    </section>
  );
}
