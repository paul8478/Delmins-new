import { useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/* text entrance of the red kit section: plays once when each side scrolls into view.
   Skipped for people who ask for less motion; if GSAP does not load, the text is simply there. */
export function useKitText(root) {
  useLayoutEffect(() => {
    if (!gsap || !ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia(root);
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const side = (trigger) => gsap.timeline({
        defaults: { ease: "power3.out", duration: 0.7, clearProps: "transform,opacity,visibility" },
        scrollTrigger: { trigger, start: "top 65%", once: true },
      });

      /* left: heading words rise, the line is drawn, then the text line by line */
      side(".z-left")
        .from(".z-intro .zw > span", { yPercent: 115, stagger: 0.06 })
        .from(".z-dash path", { scaleX: 0, transformOrigin: "0% 50%", duration: 0.5, ease: "power2.out" }, 0.45)
        .from(".z-body > span", { y: 14, autoAlpha: 0, stagger: 0.09 }, 0.4)
        .from(".z-ingr-title .zw > span", { yPercent: 115 }, 0.75)
        .from(".z-ingr > div", { y: 14, autoAlpha: 0, stagger: 0.1 }, 0.9);

      /* right: heading, the four things in the box pop in, then the table row by row */
      side(".z-right")
        .from(".z-contains .zw > span", { yPercent: 115, stagger: 0.08 }, 0.1)
        .from(".z-box svg", { scale: 0, rotation: -25, transformOrigin: "50% 50%", ease: "back.out(1.8)", stagger: 0.1 }, 0.3)
        .from(".z-box span", { y: 10, autoAlpha: 0, stagger: 0.1 }, 0.45)
        .from(".z-facts h4", { y: 10, autoAlpha: 0 }, 0.7)
        .from(".z-facts tr", { x: 24, autoAlpha: 0, duration: 0.5, stagger: 0.05 }, 0.85);
    });
    return () => mm.revert();
  }, [root]);
}
