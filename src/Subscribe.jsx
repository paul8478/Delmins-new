import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import photo from "./assets/filling-puri.webp";
import "./subscribe.css";

/* the joined "A\u00a0Promise" keeps those two words on the same line */
const HEADING = "A Legacy of Authenticity. A\u00a0Promise of Purity.";

/* plays once, when the section scrolls into view; skipped for people who ask for less motion */
function useEntrance(root) {
  useLayoutEffect(() => {
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.8 },
        scrollTrigger: { trigger: root.current, start: "top 75%", once: true },
      })
        .from(".sb-copy", { xPercent: -12, autoAlpha: 0 })
        .fromTo(".sb-photo", { clipPath: "inset(100% 0% 0% 0% round 22px)" }, { clipPath: "inset(0% 0% 0% 0% round 22px)", duration: 1.1, ease: "power4.inOut" }, 0)
        .from(".sb-photo img", { scale: 1.3, duration: 1.6 }, 0.2)
        /* the two peas roll in from the left */
        .from(".sb-pea", { x: -90, rotation: -540, autoAlpha: 0, transformOrigin: "50% 50%", duration: 1.1, stagger: { each: 0.14, from: "end" } }, 0.35)
        .from(".sb-word span", { yPercent: 115, stagger: 0.07 }, 0.45)
        .from(".sb-text", { y: 24, autoAlpha: 0 }, 0.85);

      /* the photo drifts a little while the page scrolls */
      gsap.fromTo(".sb-photo img", { yPercent: -5 }, {
        yPercent: 5, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
    });
    return () => mm.revert();
  }, [root]);
}

export default function Subscribe() {
  const root = useRef(null);
  useEntrance(root);
  return (
    <section className="subscribe" ref={root}>
      <div className="sb-copy">
        <svg viewBox="0 0 64 44" aria-hidden="true">
          <g className="sb-pea"><circle cx="16" cy="28" r="12" fill="#4a2024" /><path d="M16 17c3 3 3 7 0 10" fill="none" stroke="#ffc50b" strokeWidth="2" strokeLinecap="round" /></g>
          <g className="sb-pea"><circle cx="44" cy="22" r="16" fill="#e8542f" /><path d="M44 7c4 4 4 9 0 13" fill="none" stroke="#ffc50b" strokeWidth="2.500" strokeLinecap="round" /></g>
        </svg>
        <h2>{HEADING.split(" ").map((w, i) => <span key={i}><span className="sb-word"><span>{w}</span></span>{" "}</span>)}</h2>
        <p className="sb-text">Delmins Foods is a purpose-driven food company dedicated to bringing authentic Indian flavors to customers across the globe.</p>
        <p className="sb-text">Crafted with carefully selected ingredients, traditional recipes, and modern hygiene standards, our products reflect our commitment to purity, quality, and trust. Every bite celebrates India’s rich culture, heritage, and timeless culinary traditions.</p>
      </div>
      <div className="sb-photo"><img src={photo} alt="Gloved hands filling a puri with white peas, beside a bowl of green pani and a brass tray of puris" /></div>
    </section>
  );
}
