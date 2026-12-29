/* small pani puri drawings scattered in the empty parts of the Flavor banner */
const C = "#faf5ed", Y = "#ffc50b", O = "#f0a02c", G = "#7fae4a", G2 = "#4f8a3a", R = "#db432f", B = "#5a2a10";
const line = { stroke: C, strokeWidth: 3, strokeLinecap: "round", strokeLinejoin: "round", fill: "none" };

const art = {
  puri: <>
    <circle cx="50" cy="52" r="38" fill={O} />
    <path d="M20 66a34 34 0 0 0 60 2" stroke="#c9741a" />
    <path d="M32 38l9-9 11 3 10-5 9 9-3 10 4 9-11 4-10-2-10 4-8-8z" fill={G2} />
    <circle cx="44" cy="42" r="6" fill={C} stroke={B} strokeWidth="2" /><circle cx="57" cy="40" r="6" fill={C} stroke={B} strokeWidth="2" /><circle cx="51" cy="51" r="6" fill={C} stroke={B} strokeWidth="2" />
  </>,
  shell: <>
    <circle cx="50" cy="50" r="36" fill={O} />
    <path d="M24 66a30 30 0 0 0 50 4" stroke="#c9741a" />
    <path d="M36 38l8-8 9 3 10-3 5 9-3 9-10 4-9-2-9 1z" fill={B} />
  </>,
  mint: <>
    <path d="M50 92C18 76 14 40 50 8c36 32 32 68 0 84z" fill={G} />
    <path d="M50 92V24M50 74L33 60M50 74l17-14M50 56L34 42M50 56l16-14M50 40l-9-8M50 40l9-8" strokeWidth="2.4" />
  </>,
  chilli: <>
    <path d="M30 26c14-6 26 2 28 18 3 22 14 36 32 40-34 8-60-14-62-42-1-8-1-13 2-16z" fill={G2} />
    <path d="M32 27C28 18 22 12 12 12" /><path d="M40 42c2 14 8 24 17 31" strokeWidth="2.4" />
  </>,
  peas: <>
    <circle cx="34" cy="60" r="20" fill={C} stroke={O} /><circle cx="68" cy="64" r="18" fill={C} stroke={O} /><circle cx="52" cy="32" r="19" fill={C} stroke={O} />
    <path d="M24 54q4-7 10-7M60 58q3-6 8-6M43 27q3-7 10-7" stroke={O} strokeWidth="2.6" />
  </>,
  lemon: <>
    <circle cx="50" cy="50" r="37" fill={Y} /><circle cx="50" cy="50" r="28" fill="#ffe680" strokeWidth="2" />
    <path d="M50 22v56M26 36l48 28M74 36L26 64" strokeWidth="2.4" />
  </>,
  drops: <>
    <path d="M36 12c14 20 21 30 21 41a21 21 0 0 1-42 0c0-11 7-21 21-41z" fill={G} />
    <path d="M74 50c8 12 12 18 12 25a12 12 0 0 1-24 0c0-7 4-13 12-25z" fill={G} /><path d="M26 54a10 10 0 0 0 9 10" strokeWidth="2.6" />
  </>,
  star: <path d="M50 10c4 28 12 36 40 40-28 4-36 12-40 40-4-28-12-36-40-40 28-4 36-12 40-40z" fill={R} stroke="none" />,
};

/* name, left %, top %, width %, turn; the last value marks the ones also shown on phones */
const SPOTS = [
  ["puri", 39.5, 8, 9.5, -10, "p1"], ["mint", 30, 4.500, 5.500, 28, ""], ["drops", 45, 31, 4.500, 0, ""],
  ["chilli", 41.5, 64, 7.5, 8, "p2"], ["peas", 33, 80, 6, 0, ""], ["star", 36, 71, 2.200, 0, ""],
  ["star", 26, 9, 2, 0, ""], ["star", 50.5, 11, 2, 0, "p3"], ["lemon", 5, 4.500, 5, -12, ""],
  ["mint", 91.5, 8, 6, 24, "p4"], ["shell", 91.5, 40, 6.500, 10, "p5"], ["drops", 88, 80, 5, 0, ""], ["star", 95, 69, 2, 0, ""],
  ["star", 28, 91, 1.600, 0, ""], ["mint", 5, 86, 4, -60, ""],
];

export default function PuriDoodles() {
  return (
    <div className="doodles" aria-hidden="true">
      {SPOTS.map(([name, left, top, width, turn, phone], i) => (
        <svg key={i} className={phone || "wide"} viewBox="0 0 100 100" {...line} style={{ "--x": left + "%", "--y": top + "%", "--w": width + "%", rotate: turn + "deg" }}>{art[name]}</svg>
      ))}
    </div>
  );
}
