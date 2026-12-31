import { useEffect, useState } from "react";
import Blogs from "./Blogs.jsx";
import Contact from "./Contact.jsx";
import About from "./About.jsx";
import Hero from "./Hero.jsx";
import Components from "./Components.jsx";
import logo from "./assets/delmins-logo-dark.webp";
import Zavri from "./Zavri.jsx";
import Pill from "./Pill.jsx";
import Flavor from "./Flavor.jsx";
import Legal from "./Legal.jsx";
import * as privacyText from "./privacy-text.js";
import * as termsText from "./terms-text.js";
import Lift3D from "./Lift3D.jsx";
import Promo from "./Promo.jsx";
import Ribbons from "./Ribbons.jsx";
import Lotek from "./Lotek.jsx";
import AppBanner from "./AppBanner.jsx";
import Footer from "./Footer.jsx";
import Subscribe from "./Subscribe.jsx";
import Partners from "./Partners.jsx";
import delminsCartons from "./assets/delmins-cartons.webp";
import delminsPair from "./assets/delmins-pair.webp";
import insideKit from "./assets/inside-kit.webp";
import kitSpread from "./assets/kit-spread.webp";
import peas from "./assets/ing-peas-base.webp";
import peasFront from "./assets/ing-peas-front.webp";
import peasTop from "./assets/ing-peas-top.webp";
import jaggery from "./assets/ing-jaggery-base.webp";
import jaggeryFront from "./assets/ing-jaggery-front.webp";
import leaves from "./assets/ing-leaves-base.webp";
import leavesFront from "./assets/ing-leaves-front.webp";

const PRODUCTS = [
  { img: delminsCartons, fit: "contain", tag: "Best seller", name: "Pani Puri Kit", text: "Authentic UP-style, 20 pcs", price: 399 },
  { img: delminsPair, fit: "contain", tag: "New", name: "Family Pack", text: "Two boxes, crisp & tangy", price: 399 },
  { img: insideKit, fit: "cover", tag: "Bestseller", name: "Complete Kit", text: "Peas, masala, mint & puris", price: 399 },
  { img: kitSpread, fit: "cover", tag: "New", name: "Street Ritual Set", text: "Ready-to-eat pani puri kit", price: 399 },
];

const INGREDIENTS = [
  { layers: [peas, peasFront, peasTop], shadow: [16, 56, 85], title: "REAL WHITE PEAS", lines: ["Packed with plant", "protein and fiber to", "keep you full longer."] },
  { layers: [jaggery, jaggeryFront], shadow: [12, 76, 84], title: "NATURAL FLAVORS", lines: ["Simple, recognizable", "ingredients. No artificial", "stuff, ever."] },
  { layers: [leaves, leavesFront], shadow: [24, 66, 87], title: "PLANT POWERED", lines: ["Good snacks for", "a healthier, happier", "you."] },
];

/* 24x24 line icons */
const Svg = ({ children }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);

const FEATURES = [
  { label: ["No maida"], icon: <><path d="M6 18C3 10 9 4 19 4c0 10-6 17-13 14z" /><path d="M4 21 15 9M8 17c-1-3 0-6 3-8M9 16c3 1 6-1 8-4" /></> },
  { label: ["No added", "preservatives"], icon: <><path d="M9 3h6M10 3v6l-5.500 10a1.500 1.500 0 0 0 1.300 2h12.400a1.500 1.500 0 0 0 1.300-2L14 9V3" /><path fill="currentColor" d="M8 17c2-3 5-2 7-3l2 4H8z" /></> },
  { label: ["Vegan"], icon: <g fill="currentColor" stroke="none"><path d="M11 13C5 13 3 9 3 5c5 0 8 3 8 8zM13 11c0-5 3-8 8-8 0 5-3 8-8 8zM12 21c-4-1-6-3-6-6 4 0 6 2 6 6zm1 0c0-4 2-6 6-6 0 3-2 5-6 6z" /></g> },
  { label: ["No artificial", "flavors"], icon: <path fill="currentColor" d="M12 20s-8-4.7-8-11a4.300 4.300 0 0 1 8-2.200A4.300 4.300 0 0 1 20 9c0 6.300-8 11-8 11z" /> },
  { label: ["No artificial", "color"], icon: <><path d="M12 3c3.500 4.200 6 7.300 6 10.800a6 6 0 0 1-12 0C6 10.300 8.500 7.200 12 3z" /><path d="M4 4l16 17" /></> },
  { label: ["Seriously", "tasty"], icon: <><circle cx="12" cy="12" r="9.500" /><path d="M7.500 14c2.500 3.500 6.500 3.500 9 0M8.500 9v.5M15.500 9v.5" /></> },
];

/* position an element using the design's own coordinates, relative to its section */
const at = (x, y, w, h) => ({ "--x": x, "--y": y, "--w": w, "--h": h });

export default function App() {
  const [toast, setToast] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  /* "#blogs", "#contact", "#about-us", "#component", "#privacy" and "#terms-and-conditions" are pages, "#blogs-craft" is one article, anything else is the home page */
  const [hash, setHash] = useState(() => window.location.hash.slice(1));
  const isBlog = hash === "blogs" || hash.startsWith("blogs-");
  useEffect(() => {
    const read = () => setHash(window.location.hash.slice(1));
    window.addEventListener("hashchange", read);
    return () => window.removeEventListener("hashchange", read);
  }, []);
  const route = (next) => {
    setHash(next);
    setMenuOpen(false);
    try { window.location.hash = next; } catch { /* the page still switches */ }
    window.scrollTo({ top: 0 });
  };
  const isContact = hash === "contact";
  const isAbout = hash === "about-us";
  const isComponent = hash === "component";
  const isPrivacy = hash === "privacy";
  const isTerms = hash === "terms-and-conditions";
  const go = (id) => {
    /* these are sections of the About Us page */
    if (["trade-desk", "faq", "leaders"].includes(id)) {
      route("contact");
      return void setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60);
    }
    if (id === "blogs" || id.startsWith("blogs-") || id === "contact" || id === "about-us" || id === "component" || id === "privacy" || id === "terms-and-conditions") return route(id);
    if (isBlog || isContact || isAbout || isComponent || isPrivacy || isTerms) route("home");
    setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" }), 60);
  };
  const add = (p) => {
    setToast(p.name + " added to cart");
    clearTimeout(window.__t);
    window.__t = setTimeout(() => setToast(""), 1800);
  };

  return (
    <div className="page">
      <header className="sec header">
        <button className="abs logo" aria-label="Delmins, home" style={at(18, 6, 48, 11)} onClick={() => { setMenuOpen(false); if (isBlog || isContact || isAbout || isComponent || isPrivacy || isTerms) route("home"); else window.scrollTo({ top: 0, behavior: "smooth" }); }}>
          <img src={logo} alt="" />
        </button>
        <button className="menu-btn" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} aria-controls="main-nav" onClick={() => setMenuOpen((o) => !o)}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <nav id="main-nav" className={menuOpen ? "open" : ""}>
          <button className="abs nav products-link" style={at(84, 7.5, 24, 8)} aria-current={!isBlog && !isContact && !isAbout && !isComponent && !isPrivacy && !isTerms ? "page" : undefined} onClick={() => { setMenuOpen(false); if (isBlog || isContact || isAbout || isComponent || isPrivacy || isTerms) route("home"); else window.scrollTo({ top: 0, behavior: "smooth" }); }}>Home</button>
          <button className="abs nav about-link" style={at(115, 7.5, 33, 8)} aria-current={isAbout ? "page" : undefined} onClick={() => { setMenuOpen(false); go("about-us"); }}>Our Journey</button>
          <button className="abs nav blog" style={at(153.5, 7.5, 16, 8)} aria-current={isBlog ? "page" : undefined} onClick={() => { setMenuOpen(false); go("blogs"); }}>Blogs</button>
          <button className="abs nav contact-link" style={at(178, 7.5, 24, 8)} aria-current={isContact ? "page" : undefined} onClick={() => { setMenuOpen(false); go("contact"); }}>About Us</button>
          {/* <button className="abs nav component-link" style={at(209.5, 7.5, 33, 8)} aria-current={isComponent ? "page" : undefined} onClick={() => go("component")}>Component</button> */}
        </nav>
      </header>

      {isPrivacy ? <Legal key="privacy" title="Privacy Policy" text={privacyText} /> : isTerms ? <Legal key="terms" title="Terms and Conditions" text={termsText} /> : isAbout ? <About onNavigate={go} /> : isContact ? <Contact /> : isBlog ? <Blogs id={hash.slice(6)} onNavigate={go} /> : isComponent ? <Components onNavigate={go} /> : <>
      <Hero>
        <p className="abs eyebrow" style={at(23, 12.5)}>REAL SNACKS. REAL ENERGY.</p>
        <h1 className="abs h-hero" style={at(24, 21)}>Delmins<br />Pani Puri<span>Made in India</span></h1>
        <p className="abs lead" style={at(23, 98)}>Puchka, Golgappa, Pani Puri.<br />Different names, one love.<br />The crunch that unites India.</p>
        <Pill tone="gold" className="abs shop" style={at(23, 124)} onClick={() => go("products")}>Shop now</Pill>
      </Hero>

      <section className="sec features">
        {FEATURES.map((f, i) => (
          <div className="abs feature" style={at([19, 74, 127, 179, 231, 282.5][i], 12, 40, 36)} key={i}>
            <span className="circle"><Svg>{f.icon}</Svg></span>
            <p>{f.label.map((l) => <span key={l}>{l}</span>)}</p>
          </div>
        ))}
        {[68.5, 121, 173.5, 225.5, 277.5].map((x) => <i key={x} className="abs rule" style={at(x, 17, 0.4, 28)} />)}
      </section>

      <section className="sec favorites" id="products">
        <div className="abs panel" style={at(10, 0, 322, 173)} />
        <p className="abs eyebrow" style={at(24, 9)}>OUR FAVORITES</p>
        <h2 className="abs anton h-snacks" style={at(23.5, 15.5)}>Snacks<br />You'll love</h2>
        <Pill tone="cream" className="abs view" style={{ "--y": 18 }} onClick={() => go("new")}>View all</Pill>
        <div className="cards">
          {PRODUCTS.map((p, i) => (
            <article className="abs card" style={at([19.3, 96.8, 174, 251][i], 52.3, 71.7, 111.7)} key={p.name}>
              <div className="shot">
                <img src={p.img} alt={"Delmins " + p.name} style={p.fit === "contain" ? { objectFit: "contain", padding: "calc(3 * var(--u))" } : undefined} />
                <span className="tag">{p.tag}</span>
              </div>
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <div className="buy"><b>₹{p.price}</b><Pill small onClick={() => add(p)}>Add</Pill></div>
            </article>
          ))}
        </div>
      </section>

      <section className="sec good" id="about">
        <h2 className="abs anton h-good" style={at(20, 8)}>Good<br />Ingredients.<br />Great taste.</h2>
        <svg className="abs stroke" style={at(21, 66, 78, 16)} viewBox="0 0 78 16" aria-hidden="true">
          <path d="M1.500 13.500C24 9 49 4 76 2" fill="none" stroke="#f5c12e" strokeWidth="2.200" strokeLinecap="round" />
        </svg>
        {INGREDIENTS.map((g, i) => (
          <div className="ing" key={g.title}>
            <Lift3D style={at([129, 195, 264][i], 10, [53, 51, 48][i], 38)} layers={g.layers} shadow={g.shadow} />
            <h4 className="abs" style={at([134, 200.5, 270][i], 51.5)}>{g.title}</h4>
            <p className="abs" style={at([134, 200.5, 270][i], 61)}>{g.lines.map((l) => <span key={l}>{l}</span>)}</p>
          </div>
        ))}
      </section>

      <div className="about home-subscribe"><Subscribe /></div>
      <Ribbons />

      <Promo />

      <Lotek />
      <Zavri />
      <Partners />
      <div className="about home-subscribe"><Flavor onShop={() => go("products")} /></div>
      <AppBanner />
      </>}
      <Footer onNavigate={go} />

      <div className={"toast" + (toast ? " on" : "")} role="status">{toast}</div>
    </div>
  );
}
