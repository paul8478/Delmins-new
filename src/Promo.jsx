import { useRef } from "react";
import kraftBack from "./assets/promo-kraft-back.webp";
import kraftBox from "./assets/promo-kraft-box.webp";
import kraftShadow from "./assets/promo-kraft-shadow.webp";
import mintBack from "./assets/promo-mint-back.webp";
import mintBox from "./assets/promo-mint-box.webp";
import mintShadow from "./assets/promo-mint-shadow.webp";
import Pill from "./Pill.jsx";
import { BLINKIT } from "./links.js";
import { useTilt } from "./useTilt.js";
import "./promo.css";

const at = (x, y, w, h) => ({ "--x": x, "--y": y, "--w": w, "--h": h });
/* left, top and width inside the photo, in % */
const put = (left, top, width) => ({ left: left + "%", top: top + "%", width: width + "%" });

/* a photo split into background, shadow and box, so the box can move in front; still until the mouse is over it */
function Panel({ look, style, label, back, shadow, box, children }) {
  const root = useRef(null);
  useTilt(root);
  return (
    <div className={"abs panel3d " + look} style={style} ref={root}>
      <div className="p3-tilt">
        <div className="p3-art" role="img" aria-label={label}>
          <div className="p3-clip"><div className="p3-stage"><img className="p3-back" src={back} alt="" /><img className="p3-shadow" src={shadow[0]} alt="" style={put(...shadow[1])} /></div></div>
          <div className="p3-clip open"><div className="p3-stage deep">
            <img className="p3-box" src={box[0]} alt="" style={put(...box[1])} />
          </div></div>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function Promo() {
  return (
    <section className="sec promo" id="new">
      <Panel look="kraft" style={at(9.5, 0.3, 155, 84.2)} label="Delmins Pani Puri kit boxes on a sandy table with spring onions and a cloth"
        back={kraftBack} shadow={[kraftShadow, [15.581, -7.295, 66.402]]} box={[kraftBox, [22.38, 6.173, 52.975]]} />
      <Panel look="mint" style={at(165.5, 0.3, 167, 84.2)} label="Olive green Delmins Pani Puri box on a mint background"
        back={mintBack} shadow={[mintShadow, [53.053, -9.657, 54.06]]} box={[mintBox, [60.166, 3.219, 39.834]]}>
        <p className="abs eyebrow" style={at(11.5, 7.2)}>NOW ON BLINKIT</p>
        <h2 className="abs anton h-cheesy" style={at(12, 12.7)}>Crave it.<br />Blinkit.<br />Crunch it.</h2>
        <p className="abs sub" style={at(12, 49.2)}>UP-style pani puri kit with real white peas.<br />Now delivering in Gurugram, Haryana.</p>
        <Pill className="abs shop2" style={at(12, 64.7)} href={BLINKIT}>Buy on Blinkit</Pill>
      </Panel>
    </section>
  );
}
