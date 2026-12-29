import { PillArrow } from "./Pill.jsx";
import i0 from "./assets/ind0.webp";
import i1 from "./assets/ind1.webp";
import i2 from "./assets/ind2.webp";
import i3 from "./assets/ind3.webp";
import i4 from "./assets/ind4.webp";
import "./industries.css";

const AREAS = [
  { img: i0, title: ["Natural", "Ingredients"], text: "Creating products aligned with our commitment to natural food, without preservatives or added chemicals." },
  { img: i1, title: ["Consistent", "Quality"], text: "Maintaining disciplined manufacturing practices and uncompromising attention to detail." },
  { img: i2, title: ["Thoughtful", "Innovation"], text: "Developing products inspired by the authentic street tastes and dining experiences people cherish." },
  { img: i3, title: ["Consumer", "Trust"], text: "Being responsible in our choices, honest in our labeling, and transparent in our communication." },
  { img: i4, title: ["Sustainable", "Growth"], text: "Expanding our product range thoughtfully while preserving the timeless values on which Delmins was founded." },
];

export default function Industries({ onMore }) {
  return (
    <section className="industries" aria-label="Our values">
      {AREAS.map((a) => (
        <button key={a.title.join(" ")} onClick={onMore}>
          <img src={a.img} alt="" />
          <span className="in-copy">
            <strong>{a.title[0]}<br />{a.title[1]}</strong>
            <span>{a.text}</span>
            <em className="pill is-gold is-small">Learn more<PillArrow /></em>
          </span>
        </button>
      ))}
    </section>
  );
}
