import Pill from "./Pill.jsx";
import photo from "./assets/delmins-pair.webp";
import PuriDoodles from "./PuriDoodles.jsx";
import "./flavor.css";

export default function Flavor({ onShop }) {
  return (
    <section className="flavor">
      <PuriDoodles />
      <img src={photo} alt="Two olive green Delmins Pani Puri kit boxes, one standing behind the other" />
      <div>
        <h2><span>Flavor</span> your mind</h2>
        <p>Changing snacking one pea at a time.</p>
        <Pill tone="gold" onClick={onShop}>Shop happies</Pill>
      </div>
    </section>
  );
}
