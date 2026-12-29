import { useRef } from "react";
import { useTilt } from "./useTilt.js";
import "./foodbanner.css";

/* 3D top banner with words on the left and floating pictures on the right: turns under the mouse, still otherwise.
   food: picture, left %, top %, width % of the picture area, height above the card in px, turn in degrees.
   area: width of the picture area in %; shape: its width / height on phones */
export default function FoodBanner({ label, title, text, food, area = 52, shape = 2.55 }) {
  const root = useRef(null);
  useTilt(root);
  return (
    <header className="bb" ref={root}>
      <div className="bb-card">
        <div className="bb-copy">
          <p>{label}</p>
          <h1>{title}</h1>
          {text && <span>{text}</span>}
        </div>
        <div className="bb-food" style={{ "--area": area + "%", "--shape": shape }} aria-hidden="true">
          {food.map(([src, x, y, w, z, turn], i) => (
            <img key={i} src={src} alt="" style={{ left: x + "%", top: y + "%", width: w + "%", "--z": z + "px", "--r": turn + "deg" }} />
          ))}
        </div>
      </div>
    </header>
  );
}
