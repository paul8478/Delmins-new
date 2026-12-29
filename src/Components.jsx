import { useState } from "react";
import Flavor from "./Flavor.jsx";
import Subscribe from "./Subscribe.jsx";
import Zavri from "./Zavri.jsx";
import Lotek from "./Lotek.jsx";
import Partners from "./Partners.jsx";
import FarmApp from "./FarmApp.jsx";
import AppBanner from "./AppBanner.jsx";
import Company from "./Company.jsx";
import Vision from "./Vision.jsx";
import Trusted from "./Trusted.jsx";
import Industries from "./Industries.jsx";
import Kanpur from "./Kanpur.jsx";
import FarmInsights from "./FarmInsights.jsx";
import Team from "./Team.jsx";
import Faq from "./Faq.jsx";
import "./components.css";
import "./about-us-type.css";
import "./blog-type.css";
import "./journey.css";

/* To show a new component: import it above and add a line here.
   wrap: "about", "blogs" or "contact" gives it that page's margins; "" lets it fill the full width */
const LIST = [
  { name: "How to make it", page: "Home", wrap: "", show: () => <Lotek /> },
  { name: "Pani puri kit", page: "Home", wrap: "", show: () => <Zavri /> },
  { name: "Partner strip", page: "Home", wrap: "", show: () => <Partners /> },
  { name: "Farm app", page: "Home", wrap: "", show: () => <FarmApp /> },
  { name: "App banner", page: "Home", wrap: "", show: () => <AppBanner /> },
  { name: "Founding vision", page: "Our Journey", wrap: "about journey", show: (go) => <Company onExplore={() => go("products")} /> },
  { name: "Our vision", page: "Our Journey", wrap: "about journey", show: () => <Vision /> },
  { name: "Our mission", page: "Our Journey", wrap: "about journey", show: () => <Trusted /> },
  { name: "Our values", page: "Our Journey", wrap: "about journey", show: (go) => <Industries onMore={() => go("contact")} /> },
  { name: "Kanpur story", page: "Blogs", wrap: "blogs type", show: (go) => <Kanpur onShop={() => go("products")} /> },
  { name: "Farm insights", page: "Blogs", wrap: "blogs type", show: (go) => <FarmInsights onOpen={(a) => go("blogs-" + a)} /> },
  { name: "Company leaders", page: "About Us", wrap: "contact type-us", show: () => <Team /> },
  { name: "Questions", page: "About Us", wrap: "contact type-us", show: () => <Faq /> },
];

export default function Components({ onNavigate }) {
  const [cur, setCur] = useState(0);
  const item = LIST[cur];
  return (
    <main className="components">
      <header className="cp-head"><h1>Component</h1></header>

      {/* this page's own sections: add new ones here */}
      <div className="cp-own about">
        <Flavor onShop={() => onNavigate("products")} />
        <Subscribe />
      </div>

      <section className="cp-gallery">
        <h2>Sections from other pages</h2>
        <p>Pick one to see it working.</p>
        <div className="cp-list">
          {LIST.map((c, i) => <button key={c.name} aria-pressed={i === cur} onClick={() => setCur(i)}>{c.name}</button>)}
        </div>
      </section>
      <p className="cp-now" role="status"><b>{item.name}</b> Used on: {item.page}</p>
      <div className={"cp-stage " + item.wrap} key={item.name}>{item.show(onNavigate)}</div>
    </main>
  );
}
