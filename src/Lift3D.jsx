import { useRef } from "react";
import { useTilt } from "./useTilt.js";
import "./lift3d.css";

/* how far each layer stands out, in px (700 is the perspective in lift3d.css) */
const DEPTH = [0, 8, 34];

/* a cut-out picture that lifts and turns under the mouse and rests when it leaves.
   "layers" are same-size pictures stacked from back to front; "shadow" is left, width and top of the shadow in % */
export default function Lift3D({ layers, shadow, style }) {
  const root = useRef(null);
  useTilt(root);
  return (
    <div className="abs lift" style={style} ref={root} aria-hidden="true">
      <div className="lf-box">
        <i className="lf-shadow" style={{ left: shadow[0] + "%", width: shadow[1] + "%", top: shadow[2] + "%" }} />
        <div className="lf-turn">
          {layers.map((src, i) => <img key={src} src={src} alt="" style={{ "--z": DEPTH[i] + "px", "--k": DEPTH[i] / 700 }} />)}
        </div>
      </div>
    </div>
  );
}
