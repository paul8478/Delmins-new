import "./tradedesk.css";

const TILES = [
  { name: "Export Desk", value: <>export@<wbr />delminsfoods.com</>, href: "mailto:export@delminsfoods.com", look: "main",
    icon: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c3 3 4 6 4 9s-1 6-4 9c-3-3-4-6-4-9s1-6 4-9z" /></> },
  { name: "Commercial Phone", value: "+91 98765 43210 / WhatsApp", href: "tel:+919876543210",
    icon: <path d="M6 3h3l2 5-2.500 1.500a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3C10 21 3 14 3 6a3 3 0 0 1 3-3z" /> },
  { name: "General Desk", value: <>namaste@<wbr />delminsfoods.com</>, href: "mailto:namaste@delminsfoods.com",
    icon: <><rect x="3" y="5" width="18" height="14" rx="2.500" /><path d="M4 7l8 6 8-6" /></> },
  { name: "Location", value: "Uttar Pradesh, India (Pin 208001)", look: "quiet",
    icon: <><path d="M12 21c5-5 7-8 7-11a7 7 0 0 0-14 0c0 3 2 6 7 11z" /><circle cx="12" cy="10" r="2.500" /></> },
  { name: "Central Lic", value: "FSSAI 1002401100018", look: "quiet",
    icon: <><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z" /><path d="M9 12l2 2 4-4" /></> },
];

export default function TradeDesk() {
  return (
    <section className="trade" id="trade-desk" aria-labelledby="trade-title">
      <div className="td-copy">
        <p className="td-label"><span aria-hidden="true">🏛️</span> TRADE DESK & HEADQUARTERS</p>
        <h2 id="trade-title">Delmins Food Private Limited</h2>
        <p>Certified by APEDA and registered with FIEO for compliant food exports to North America, the UK, UAE, and Europe, with FCL and LCL shipments available with customized export labeling — all from our state-of-the-art automated, touchless puri extrusion and moisture-sealed packaging plant, operating under stringent FSDA Uttar Pradesh safety protocols.</p>
      </div>
      <ul>
        {TILES.map((t) => {
          const Tag = t.href ? "a" : "div";
          return (
            <li key={t.name} className={t.look}>
              <Tag href={t.href}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{t.icon}</svg>
                <span><b>{t.name}</b>{t.value}</span>
              </Tag>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
