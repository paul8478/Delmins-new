import { useRef } from "react";
import { useKitText } from "./useKitText.js";
import cartons from "./assets/delmins-cartons.webp";
import { Peas, Masala, Mint, Puris } from "./BoxIcons.jsx";
import "./zavri.css";

/* coordinates are those of the supplied design (377 x 150) */
const at = (x, y, w, h) => ({ "--x": x, "--y": y - 2, "--w": w, "--h": h });

const Text = ({ x, y, className, children }) => <p className={"z z-text " + className} style={at(x, y)}>{children}</p>;
/* each word sits in its own mask, so it can rise into place */
const Words = ({ text }) => text.split(" ").map((w, i) => <span key={i}>{i > 0 && " "}<span className="zw"><span>{w}</span></span></span>);
const Lines = ({ x, y, lines }) => (
  <Text x={x} y={y} className="z-body">{lines.map((l) => <span key={l}>{l} </span>)}</Text>
);

/* from the pack: nutrient, per serving (43 g), per 100 g */
const FACTS = [
  ["Energy", "189.6 kcal", "440.94 kcal"],
  ["Protein", "4.84 g", "11.25 g"],
  ["Available Carbohydrate", "24.18 g", "56.24 g"],
  ["Total Sugar", "1.09 g", "2.55 g"],
  ["Added Sugar", "BLQ", "BLQ"],
  ["Total Fat", "8.17 g", "19 g"],
  ["Saturated Fat", "2.72 g", "6.33 g"],
  ["Trans Fat", "BLQ", "BLQ"],
  ["Sodium", "1264.2 mg", "2940 mg"],
];
/* ingredients list from the pack */
const INGREDIENTS = [
  ["White Peas", "White Peas"],
  ["Pani Masala Mix", "Salt, Rock Salt, Cumin Seeds, Dry Mango Powder, Tamarind Powder, Fennel Seeds, Lemon Powder, Green Chilli Powder, Asafetida, Black Pepper, Ginger Powder, Black Cardamom, Clove, Acidity Regulator (INS 300)"],
  ["Mint Mix", "Mint Powder, Coriander Powder"],
  ["Pani Puri", "Semolina, Whole Wheat Flour, Edible Vegetable Oil"],
];
const BOX = [
  { Icon: Peas, label: ["WHITE", "PEAS"] },
  { Icon: Masala, label: ["PANI", "MASALA MIX"] },
  { Icon: Mint, label: ["MINT", "MIX"] },
  { Icon: Puris, label: ["20 PRE-FRIED", "PURI SHELLS"] },
];

export default function Zavri() {
  const root = useRef(null);
  useKitText(root);
  return (
    <section ref={root} className="zavri" id="kit" aria-label="Delmins Pani Puri kit">
      <div className="z-left">
        <h3 className="z z-box-title flat z-intro" style={at(11, 13)}><Words text="A little pani" /><br /><Words text="goes a long way" /></h3>
        <svg className="z z-dash" style={at(11, 39.5, 22, 4)} viewBox="0 0 22 4" aria-hidden="true"><path d="M1 3Q9 0 21 1" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" /></svg>
        <Lines x={11} y={48} lines={["Crispy puris meet tangy pani masala,", "cool mint and real white peas in this", "UP-style kit. Made for sharing pani puri", "at home, any day of the week."]} />
        <h3 className="z z-box-title flat z-ingr-title" style={at(11, 77)}><Words text="Ingredients" /></h3>
        <dl className="z z-ingr" style={at(11, 92.5, 114, 40)}>
          {INGREDIENTS.map(([part, list]) => <div key={part}><dt>{part}: </dt><dd>{list}</dd></div>)}
        </dl>
      </div>

      <div className="z-mid">
        <img className="z cartons" style={at(137, 9, 118, 129.2)} src={cartons} alt="Two olive green Delmins Pani Puri kit boxes, one standing behind the other" />
      </div>

      <div className="z-right">
        <h3 className="z z-box-title z-contains" style={at(281, 12)}><Words text="Box contains" /></h3>
        <ul className="z z-box" style={at(278, 30, 91, 27)}>
          {BOX.map(({ Icon, label }) => <li key={label[1]}><Icon /><span>{label[0]}<br />{label[1]}</span></li>)}
        </ul>
        <div className="z z-facts" style={at(279, 61.5, 89, 72)}>
          <h4><b>Nutrition facts</b>Serving Size 43 g</h4>
          <table>
            <thead><tr><th scope="col">Nutrients</th><th scope="col">Per serving</th><th scope="col">Per 100 g</th></tr></thead>
            <tbody>{FACTS.map(([name, serving, hundred]) => <tr key={name}><th scope="row">{name}</th><td>{serving}</td><td>{hundred}</td></tr>)}</tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
