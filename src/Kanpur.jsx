import Pill from "./Pill.jsx";
import { useRef } from "react";
import sky from "./assets/tower-sky.webp";
import tower from "./assets/tower-front.webp";
import trees from "./assets/tower-trees.webp";
import { useTilt } from "./useTilt.js";
import { edge } from "./footer-edge.js";
import "./kanpur.css";

/* outline of the section, in fractions of its size: the footer's torn edge (592 x 34) along the
   bottom, and the same edge mirrored along the top; "depth" is the height of each torn band */
const EDGE = [...edge.matchAll(/L\s*([\d.]+) ([\d.]+)/g)].map((m) => [m[1] / 592, +m[2]]).filter(([, y]) => y < 34);
const HIGH = Math.min(...EDGE.map((p) => p[1]));
const LOW = Math.max(...EDGE.map((p) => p[1]));
/* "open" leaves the top free, so the tower can stand out above the torn edge */
const outline = (depth, open) => {
  const top = open ? [[1, -0.2], [0, -0.2]] : [...EDGE].reverse().map(([x, y]) => [1 - x, ((y - HIGH) / 34) * depth]);
  const bottom = [...EDGE].reverse().map(([x, y]) => [x, 1 - ((LOW - y) / 34) * depth]);
  if (open) top.reverse();
  return "M" + [...top, ...bottom].map(([x, y]) => `${x.toFixed(4)} ${y.toFixed(4)}`).join("L") + "Z";
};
const Clip = ({ id, ...p }) => <clipPath id={id} clipPathUnits="objectBoundingBox"><path d={outline(p.depth, p.open)} /></clipPath>;

/* the photo is split into sky, building and leaves; they move apart while the mouse is over the section */
export default function Kanpur({ onShop }) {
  const root = useRef(null);
  useTilt(root);
  return (
    <section className="kanpur" ref={root}>
      <svg className="jc-defs" aria-hidden="true">
        <Clip id="jc-wave" depth={0.12} /><Clip id="jc-wave-m" depth={0.036} />
        <Clip id="jc-open" depth={0.12} open /><Clip id="jc-open-m" depth={0.036} open />
      </svg>
      <div className="kp-layer torn" aria-hidden="true"><div className="kp-frame"><img className="kp-sky" src={sky} alt="" /></div></div>
      <div className="kp-layer open" aria-hidden="true"><div className="kp-frame"><div className="kp-stage"><img className="kp-tower" src={tower} alt="" /></div></div></div>
      <div className="kp-layer torn clear" aria-hidden="true"><div className="kp-frame"><img className="kp-trees" src={trees} alt="" /></div></div>
      <div className="kp-space" role="img" aria-label="Old red-brick mill building with a tall clock tower, glowing in sunset light" />
      <div className="jc-copy">
        <h2>From the Lanes of Kanpur to Plates Across India</h2>
        <div className="jc-star" aria-hidden="true">✦</div>
        <p>Delmins was born in Kanpur — a city on the banks of the Ganga where evenings are measured in street-side plates and the call of the golgappa wala. That spirit of crowded lanes, generous hands and fearless flavour is what we carry into every pack we make.</p>
        <p>Kanpur gave us our first taste testers, our toughest critics and our home. Wherever Delmins travels next, it will always taste a little like home.</p>
        <Pill tone="green" onClick={onShop}>Shop Our Products</Pill>
      </div>
    </section>
  );
}
