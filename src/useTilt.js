import { useEffect } from "react";

/* sets --px and --py (-1 to 1) on an element so it follows the mouse, and returns to rest when
   the mouse leaves. With "sway" it also moves gently by itself while nobody is pointing at it.
   Off for people who ask for less motion. */
export function useTilt(root, sway = false) {
  useEffect(() => {
    const el = root.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let x = 0, y = 0, aim = null, frame = 0, last = 0;
    const move = (e) => {
      const r = el.getBoundingClientRect();
      aim = [((e.clientX - r.left) / r.width) * 2 - 1, ((e.clientY - r.top) / r.height) * 2 - 1];
    };
    const leave = () => { aim = null; };
    const tick = (t) => {
      const [tx, ty] = aim || (sway ? [Math.sin(t / 1500) * 0.65, Math.cos(t / 2100) * 0.4] : [0, 0]);
      /* same speed on slow and fast screens */
      const k = 1 - Math.exp(-(t - last) / 230);
      last = t;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.0005) {
        x += (tx - x) * k;
        y += (ty - y) * k;
        el.style.setProperty("--px", x.toFixed(4));
        el.style.setProperty("--py", y.toFixed(4));
      }
      frame = requestAnimationFrame(tick);
    };
    /* only runs while the element is on screen */
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) frame = requestAnimationFrame(tick);
    });
    seen.observe(el);
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => { cancelAnimationFrame(frame); seen.disconnect(); el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave); };
  }, [root, sway]);
}
