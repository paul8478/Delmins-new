import { useRef } from "react";
import { useTilt } from "./useTilt.js";
import kit from "./assets/delmins-pair.webp";
import "./banner3d.css";

/* thin copies behind the picture give the boxes an edge when they turn */
const THICK = 5;

export default function Banner3D() {
  const root = useRef(null);

  useTilt(root, true);

  return (
    <header className="b3" ref={root}>
      <div className="b3-card">
        <div className="b3-copy">
          <p>ABOUT US</p>
          <h1>Snack smarter,<br />live brighter</h1>
          <span>Plant-based snacks with big flavor and clean ingredients. Good for your body, better for your day.</span>
        </div>
        <div className="b3-scene" role="img" aria-label="Two olive green Delmins Pani Puri kit boxes, one standing behind the other">
          <div className="b3-view"><div className="b3-world">
            <img className="b3-shade" src={kit} alt="" style={{ "--z": "-50px" }} />
            {Array.from({ length: THICK }, (_, i) => <img key={i} className="b3-side" src={kit} alt="" style={{ "--z": 24 + i * 2 + "px" }} />)}
            <img src={kit} alt="" style={{ "--z": 24 + THICK * 2 + "px" }} />
          </div></div>
        </div>
      </div>
    </header>
  );
}
