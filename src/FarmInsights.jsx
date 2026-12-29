import Pill from "./Pill.jsx";
import { useState } from "react";
import { CARDS, FEATURED } from "./articles.js";
import "./farm.css";

const day = (d) => new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export const Meta = ({ a }) => <span className="fm-meta"><span>▢ {day(a.date)}</span><span>◷ {a.minutes} Mins read</span></span>;

export default function FarmInsights({ onOpen }) {
  const [open, setOpen] = useState("");
  const toggle = (t) => setOpen(open === t ? "" : t);

  return (
    <section className="farm" aria-labelledby="farm-title">
      <span className="fm-pill">● Smart Farm Automation App</span>
      <h2 id="farm-title">Your Entire Farm,<br />Connected</h2>
      <div className="fm-top">
        <p>Control drones, monitor soil, track livestock, automate irrigation, and manage your entire farm all from one powerful mobile app.</p>
      </div>

      <article className="fm-feature">
        <img src={FEATURED.img} alt={FEATURED.alt} />
        <div>
          <span className="fm-tag">● {FEATURED.tag}</span>
          <h3>{FEATURED.title}</h3>
          <p>{FEATURED.text}</p>
          <div className="fm-foot">
            <Meta a={FEATURED} />
            <Pill tone="black" onClick={() => onOpen(FEATURED.id)}>Read More</Pill>
          </div>
        </div>
      </article>

      <div className="fm-cards">
        {CARDS.map((c) => (
          <article className="fm-card" key={c.title}>
            <img src={c.img} alt="" />
            <div className="fm-body">
              <span className="fm-tag">● {c.tag || "Insight"}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
              {open === c.title && <p>{c.more}</p>}
              <div className="fm-foot">
                <Meta a={c} />
                <Pill tone="black" plain={open === c.title} aria-label={(open === c.title ? "Show less: " : "Read more: ") + c.title} aria-expanded={open === c.title} onClick={() => (c.article ? onOpen(c.id) : toggle(c.title))}>{open === c.title ? "Show Less" : "Read More"}</Pill>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
