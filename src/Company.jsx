import Pill from "./Pill.jsx";
import photo from "./assets/kiosk.webp";
import "./company.css";

export default function Company({ onExplore }) {
  return (
    <section className="company">
      <div className="co-copy">
        <p className="co-label">THE FOUNDING VISION</p>
        <h2>Inspired by Nature, Guided by Honesty</h2>
        <p>Inspired by her childhood memories of farms and gardens, Sangita Seth developed a deep appreciation for nature and the food it provides. As concerns about food adulteration and unnecessary additives grew, so did her desire to build something different — a food business guided by honesty, quality, and respect for what we eat.</p>
        <p>Together with Atul Seth and Akshat Seth, she turned that thought into Delmins — combining over 45 years of industrial and operational discipline with an unwavering commitment to 100% natural, preservative-free Indian foods.</p>
        <Pill tone="black" onClick={onExplore}>Explore Products</Pill>
      </div>

      <div className="co-art">
        <img src={photo} alt="Delmins pani puri counter with two staff in green aprons, a case full of puris and shelves of Delmins kits" />
      </div>
    </section>
  );
}
