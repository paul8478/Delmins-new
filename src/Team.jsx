import { useRef, useState } from "react";
import t0 from "./assets/team0.webp";
import t1 from "./assets/team1.webp";
import t2 from "./assets/team2.webp";
import "./team.css";

/* links: put the full address of each profile, e.g. "https://www.linkedin.com/in/…" */
const TEAM = [
  { img: t0, name: "Sangita Seth", role: "Founder & Chairperson", look: "tm-mint", links: { f: "", X: "", in: "" },
    text: "“Food should be made with care, guided by honesty, quality, and respect for what we eat.”",
    bio: "The founding vision behind Delmins, Sangita brings a deep appreciation for nature and a strong belief in making food with care. Her commitment to quality, honesty, and thoughtful food choices continues to shape the company's purpose and direction." },
  { img: t1, name: "Atul Seth", role: "Managing Director", look: "tm-green", links: { f: "", X: "", in: "" },
    text: "“Building a lasting business takes more than an idea. It takes experience, discipline, and determination.”",
    bio: "With over 45 years of experience across pharmaceuticals, plastics, foam, and other manufacturing industries, Atul brings extensive business experience, operational understanding, and a disciplined approach to building a lasting enterprise." },
  { img: t2, name: "Akshat Seth", role: "Director", look: "tm-dark", links: { f: "", X: "", in: "" },
    text: "“Carrying the family vision forward through new ideas, thoughtful innovation, and enduring global growth.”",
    bio: "An entrepreneur with a forward-looking perspective, Akshat combines business experience with the ambition to carry the family's vision forward. He is focused on building Delmins into a trusted consumer food business through new ideas, thoughtful innovation, and long-term growth." },
];
const SITES = { f: "Facebook", X: "X", in: "LinkedIn" };

const Flower = () => (
  <svg className="tm-flower" viewBox="-50 -50 100 100" aria-hidden="true">
    {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => <path key={a} d="M0 0C-9-14-13-30-9-41-6-50 6-50 9-41 13-30 9-14 0 0z" transform={`rotate(${a + 8})`} />)}
  </svg>
);

export default function Team() {
  const [cur, setCur] = useState(0);
  const [note, setNote] = useState("");
  const touchX = useRef(null);
  const pick = (i) => { setCur((i + TEAM.length) % TEAM.length); setNote(""); };
  const onCardClick = (i) => {
    if (window.innerWidth <= 700 && i === cur) pick(i + 1);
    else pick(i);
  };
  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    touchX.current = null;
    if (Math.abs(dx) > 35) pick(cur + (dx < 0 ? 1 : -1));
  };

  return (
    <section className="team" id="leaders" aria-labelledby="tm-title">
      <svg className="tm-wave" viewBox="0 0 837 487" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 215C90 235 200 290 270 262 330 238 250 130 350 140 470 152 560 330 690 300 800 275 837 200 837 120V0H0z" />
      </svg>

      <h2 id="tm-title">
        <em>Our</em> Company{" "}
        <span>
          <svg viewBox="0 0 122 44" preserveAspectRatio="none" aria-hidden="true"><path d="M2 9C40 4 82 3 121 1L118 9 120 10 113 20 117 21 108 30 110 32C75 34 42 38 10 43L14 36 6 36 11 28 1 27 7 18 0 17z" /></svg>
          Leaders
        </span>
      </h2>
      <p className="tm-lead">Meet the visionary minds and culinary custodians who brought India’s beloved street ritual from local thelas to dining tables across the globe.</p>

      <div className="tm-cards" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        {TEAM.map((p, i) => (
          <div key={p.name} className={"tm-slot" + (i === cur ? " on" : "")}>
            {i === cur && <Flower />}
            <button className={"tm-card " + p.look} aria-pressed={i === cur} onClick={() => onCardClick(i)}>
              <img src={p.img} alt={"Portrait of " + p.name} />
              <span className="tm-text"><strong>{p.name}</strong><span>{p.text}</span></span>
            </button>
            <div className="tm-meta" inert={i !== cur}>
              <b>{p.role}</b><i aria-hidden="true" />
              {Object.entries(p.links).map(([k, url]) => url
                ? <a key={k} href={url} target="_blank" rel="noreferrer" aria-label={`${p.name} on ${SITES[k]}`}>{k}</a>
                : <button key={k} aria-label={`${p.name} on ${SITES[k]}`} onClick={() => setNote(`No ${SITES[k]} link has been added yet.`)}>{k}</button>)}
            </div>
            <p className="tm-bio" aria-hidden={i !== cur}>{p.bio}</p>
          </div>
        ))}
      </div>

      <div className="tm-dashes">
        {TEAM.map((p, i) => <button key={p.name} aria-label={"Show " + p.name} aria-pressed={i === cur} onClick={() => pick(i)} />)}
      </div>
      <p className="tm-note" role="status">{note}</p>
    </section>
  );
}
