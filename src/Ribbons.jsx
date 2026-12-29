import "./ribbons.css";

/* words on the two crossing ribbons */
const WORDS = ["Preservative free", "Export quality", "Made in India", "Crunch"];
/* each half is wider than any screen; the ribbon slides by one half and starts again without a jump */
const HALF = [...WORDS, ...WORDS, ...WORDS];

const Half = () => (
  <ul>
    {HALF.map((w, i) => (
      <li key={i}>{w}<svg viewBox="0 0 24 24"><path d="M12 0c1.200 7 4.800 10.800 12 12-7.200 1.200-10.800 5-12 12-1.200-7-4.800-10.800-12-12C7.200 10.800 10.800 7 12 0z" fill="currentColor" /></svg></li>
    ))}
  </ul>
);

export default function Ribbons() {
  return (
    <section className="ribbons" aria-label={WORDS.join(", ")}>
      {["dark", "gold"].map((c) => (
        <div className={"rb " + c} key={c} aria-hidden="true"><div className="rb-track"><Half /><Half /></div></div>
      ))}
    </section>
  );
}
