import bg from "./assets/app-bg.webp";
import phones from "./assets/app-phones.webp";
import qr from "./assets/app-qr.webp";
import { BLINKIT } from "./links.js";
import "./appbanner.css";

export default function AppBanner() {
  return (
    <section className="appbanner" aria-label="Order on Blinkit">
      <div className="ab-box" style={{ backgroundImage: `url(${bg})` }}>
        <img className="ab-phones" src={phones} alt="Two phones showing the Delmins ordering app" />
        <div className="ab-copy">
          <h2>Skip The Line.<br />Order On The App.</h2>
          <p>Order ahead, track your order,<br />and earn rewards—all in the app.</p>
        </div>
        <div className="ab-stores">
          <a className="ab-blinkit" href={BLINKIT} target="_blank" rel="noreferrer">
            <span><small>Order now on</small>Blinkit</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </a>
        </div>
        <img className="ab-qr" src={qr} alt="QR code picture (placeholder, does not scan)" />
      </div>
    </section>
  );
}
