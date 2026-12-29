import photo from "./assets/inside-kit.webp";
import "./trusted.css";

const PARAGRAPHS = [
  "“To make everyday food experiences more enjoyable and convenient through thoughtfully developed products and an unwavering commitment to quality.”",
  "Every decision we make—from sourcing whole ingredients to moisture-sealed packing—serves a single promise: honest Indian food that families can trust without reading past the first line of the label.",
];

export default function Trusted() {
  return (
    <section className="trusted flip kit">
      <img src={photo} alt="Inside the Delmins box: a silver pack of pre-fried puris, a tub of mint and pani masala mix and a tub of dried white peas. No added preservatives, no maida, no artificial color, no artificial flavour." />
      <div className="tr-copy">
        <h2>Our Mission</h2>
        {PARAGRAPHS.map((t) => <p className="tr-text" key={t}>{t}</p>)}
      </div>
    </section>
  );
}
