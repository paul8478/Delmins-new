import Pill from "./Pill.jsx";
import photo from "./assets/delmins-pair.webp";
import "./flavor.css";

export default function Flavor({ onShop }) {
  return (
    <section className="flavor">
      <img src={photo} alt="Two olive green Delmins Pani Puri kit boxes, one standing behind the other" />
      <div>
        <h2><span>DELMINS PANIPURI</span> एक और प्लेट, भैया!</h2>
        <br />
        <Pill tone="gold" onClick={onShop}>Shop happies</Pill>

      </div>
    </section>
  );
}
