import { useState } from "react";
import { steps } from "./steps.js";
import "./lotek.css";

/* coordinates are those of the supplied design (407 x 207) */
const at = (x, y, w, h) => ({ "--x": x, "--y": y, "--w": w, "--h": h });
const Icon = ({ d, fill = true, ...p }) => (
  <svg viewBox="0 0 24 24" fill={fill ? "currentColor" : "none"} stroke="currentColor" strokeWidth={fill ? 1 : 2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...p}><path d={d} /></svg>
);

export default function Lotek() {
  /* "prev" is the plate on its way out; "turn" restarts the animation on every change */
  const [{ cur, prev, turn }, setView] = useState({ cur: 0, prev: null, turn: 0 });

  const show = (i) => {
    const n = (i + steps.length) % steps.length;
    setView((v) => (n === v.cur ? v : { cur: n, prev: v.cur, turn: v.turn + 1 }));
  };
  const step = steps[cur];

  return (
    <section className="lotek" id="steps" aria-label="How to make pani puri in 4 steps">
      <div className="l l-stage" style={at(61, 10, 114, 114)}>
        <i className="l-disc" />
        {prev !== null && (
          <div className="l-orbit out" key={"o" + turn}><img src={steps[prev].img} alt="" /></div>
        )}
        <div className={"l-orbit" + (turn ? " in" : "")} key={"i" + turn}>
          <img src={step.img} alt={step.alt} />
        </div>
      </div>

      <div className="l l-title" style={at(214, 30, 170, 76)} key={"t" + turn}>
        <h2>
          <span>{step.title[0]}</span>
          <span>{step.title[1]}</span>
        </h2>
        <p className="l-text">{step.text}</p>
      </div>

      <div className="l l-tray" style={at(34, 137, 339, 31)}>
        <button className="l-arrow" aria-label="Previous step" onClick={() => show(cur - 1)}><Icon d="M15 5l-7 7 7 7" fill={false} /></button>
        {steps.map((d, i) => (
          <button key={i} className={"l-thumb" + (i === cur ? " on" : "")} aria-pressed={i === cur} onClick={() => show(i)}>
            <img src={d.img} alt="" />
            <span>{d.label[0]}<br />{d.label[1]}</span>
          </button>
        ))}
        <button className="l-arrow" aria-label="Next step" onClick={() => show(cur + 1)}><Icon d="M9 5l7 7-7 7" fill={false} /></button>
      </div>
    </section>
  );
}
