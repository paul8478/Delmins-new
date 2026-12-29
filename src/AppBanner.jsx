import { useState } from "react";
import bg from "./assets/app-bg.webp";
import phones from "./assets/app-phones.webp";
import qr from "./assets/app-qr.webp";
import "./appbanner.css";

/* put your real store links here */
const STORES = [
  { name: "App Store", small: "Download on the", url: "", icon: "M7 2h10v20H7zM11 18.500h2" },
  { name: "Google Play", small: "Get it on", url: "", icon: "M6 3l15 9-15 9z" },
];

export default function AppBanner() {
  const [note, setNote] = useState("");
  const soon = (name) => {
    setNote(name + " link has not been added yet");
    clearTimeout(window.__at);
    window.__at = setTimeout(() => setNote(""), 2000);
  };

  return (
    <section className="appbanner" aria-label="Order on the app">
      <div className="ab-box" style={{ backgroundImage: `url(${bg})` }}>
        <img className="ab-phones" src={phones} alt="Two phones showing the ordering app" />
        <div className="ab-copy">
          <h2>Skip The Line.<br />Order On The App.</h2>
          <p>Order ahead, track your order,<br />and earn rewards—all in the app.</p>
        </div>
        <div className="ab-stores">
          {STORES.map((s) => (
            <a key={s.name} href={s.url || "#"} onClick={(e) => { if (!s.url) { e.preventDefault(); soon(s.name); } }}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.800" strokeLinejoin="round" aria-hidden="true"><path d={s.icon} /></svg>
              <span><small>{s.small}</small>{s.name}</span>
            </a>
          ))}
        </div>
        <img className="ab-qr" src={qr} alt="QR code picture (placeholder, does not scan)" />
      </div>
      <div className={"toast" + (note ? " on" : "")} role="status">{note}</div>
    </section>
  );
}
