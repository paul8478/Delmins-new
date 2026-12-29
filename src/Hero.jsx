import { useRef } from "react";
import back from "./assets/hero-back.webp";
import palm from "./assets/hero-palm.webp";
import kit from "./assets/hero-box.webp";
import side from "./assets/hero-side.webp";
import kitShadow from "./assets/hero-box-shadow.webp";
import handShadow from "./assets/hero-hand-shadow.webp";
import hand from "./assets/hero-hand.webp";
import { useTilt } from "./useTilt.js";
import "./hero.css";

/* left, top, width inside the artwork, then depth in px towards the viewer */
const at = (left, top, width, z) => ({ left, top, "--w": parseFloat(width), "--z": z + "px" });
const THICK = 5;

/* 3D home banner: the artwork is split into background, box and hand; "children" is the text */
export default function Hero({ children }) {
  const root = useRef(null);
  useTilt(root);
  return (
    <section className="sec hero" ref={root}>
      <div className="hero-tilt">
        <div className="bg" role="img" aria-label="Illustrated hand holding up a Delmins Pani Puri box on a bright blue background">
          <div className="h3-clip"><div className="h3-stage"><img className="h3-back" src={back} alt="" /></div></div>
          <div className="h3-clip open"><div className="h3-stage deep">
            <img src={kitShadow} alt="" style={at("53.956%", "-1.750%", "49.102%", -30)} />
            <img src={palm} alt="" style={at("60.18%", "60.297%", "11.198%", 0)} />
            {Array.from({ length: THICK }, (_, i) => <img key={i} src={side} alt="" style={at("57.246%", "0.743%", "39.521%", i * 5)} />)}
            <img src={kit} alt="" style={at("57.246%", "0.743%", "39.521%", THICK * 5)} />
            <img src={handShadow} alt="" style={at("48.089%", "14.537%", "31.488%", 44)} />
            <img src={hand} alt="" style={at("49.341%", "16.454%", "28.084%", 52)} />
          </div></div>
        </div>
        {children}
      </div>
    </section>
  );
}
