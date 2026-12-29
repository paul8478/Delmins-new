import Pill from "./Pill.jsx";
import { useState } from "react";
import { edge } from "./footer-edge.js";
import logo from "./assets/delmins-logo-light.webp";
import { BLINKIT, SOCIAL } from "./links.js";
import "./footer.css";

const ICONS = {
  Instagram: <><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4.200" /><path d="M17.300 6.700v.01" strokeWidth="2.600" /></>,
  Facebook: <path d="M17 3h-2.500A4.500 4.500 0 0 0 10 7.500V10H7v4h3v7h4v-7h3l.8-4H14V7.800a1 1 0 0 1 1-1h2z" fill="currentColor" stroke="none" />,
  YouTube: <><rect x="2" y="5" width="20" height="14" rx="4.500" /><path d="M10 9l5 3-5 3z" fill="currentColor" /></>,
  LinkedIn: <g fill="currentColor" stroke="none"><circle cx="5" cy="5" r="2.200" /><path d="M3.200 9h3.600v12H3.200zM9.500 9H13v1.700C13.700 9.500 15 8.700 16.700 8.700c3 0 4.300 1.900 4.300 5.200V21h-3.600v-6.500c0-1.700-.6-2.600-1.900-2.600-1.500 0-2.400 1-2.400 2.800V21H9.500z" /></g>,
  X: <path d="M3.500 3.500H8L20.500 20.500H16zM20 3.500l-7 7.600M10.800 13.200L4 20.500" strokeWidth="1.800" />,
};

/* change the footer links here. The second value is where a link goes: a section or page of this
   site, or a full web address (opens in a new tab). A link without one says it is not set up yet. */
const COLUMNS = [
  { title: "Discover", links: [["Pani Puri Kit", "kit"], ["How to Make It", "steps"], ["What's Inside the Kit", "blogs-whats-inside"], ["Why White Peas", "blogs-white-peas"], ["Buy on Blinkit", BLINKIT]] },
  { title: "Company", links: [["Our Journey", "about-us"], ["Our Leaders", "leaders"], ["Blogs", "blogs"], ["Export & Trade", "trade-desk"]] },
  { title: "Support", links: [["Contact Us", "trade-desk"], ["FAQs", "faq"], ["Bulk Orders", "trade-desk"], ["Terms & Conditions", "terms-and-conditions"], ["Privacy Policy", "privacy"]] },
];

export default function Footer({ onNavigate }) {
  const [note, setNote] = useState("");
  const say = (t) => {
    setNote(t);
    clearTimeout(window.__ft);
    window.__ft = setTimeout(() => setNote(""), 2000);
  };
  const go = (label, to) => {
    if (to) onNavigate(to);
    else say(label + " page is not set up yet");
  };

  return (
    <footer className="footer">
      <svg className="ft-edge" viewBox="0 0 592 34" preserveAspectRatio="none" aria-hidden="true">
        <path d={edge} fill="#facd54" />
      </svg>

      <div className="ft-main">
        <div className="ft-brand">
          <h2><img src={logo} alt="Delmins" /></h2>
          <p>Authentic UP-style pani puri with real white peas. No maida, no added preservatives.</p>
          <div className="ft-buttons">
            <Pill small tone="gold" onClick={() => go("Shop", "products")}>Shop now</Pill>
            <Pill small tone="line" onClick={() => go("About", "about-us")}>About us</Pill>
          </div>
        </div>

        {COLUMNS.map((c) => (
          <nav key={c.title} aria-label={c.title}>
            <h3>{c.title}</h3>
            {c.links.map(([label, to]) => to?.startsWith("http")
              ? <a key={label} href={to} target="_blank" rel="noreferrer">{label}</a>
              : <button key={label} onClick={() => go(label, to)}>{label}</button>)}
          </nav>
        ))}

        <div className="ft-find">
          <h3>Find Us Here</h3>
          <div className="ft-social">
            {Object.entries(SOCIAL).map(([name, url]) => (
              <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={"Delmins on " + name} title={name}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.900" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{ICONS[name]}</svg>
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="ft-bar">© 2026 Delmins Food Private Limited. All rights reserved.<span aria-hidden="true">● ● ● ● ●</span></div>
      <div className={"toast" + (note ? " on" : "")} role="status">{note}</div>
    </footer>
  );
}
