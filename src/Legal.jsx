import "./legal.css";

/* turns [text](address), plain web addresses, the email and the phone number into links */
const LINK = /\[([^\]]+)\]\((https?:[^)]+)\)|(https?:\/\/[^\s,]*[^\s,.])|([\w.]+@[\w.]+\w)|(\+91[\d ]+\d)/g;
function Rich({ text }) {
  const parts = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    parts.push(text.slice(last, m.index));
    const [all, label, address, url, mail, tel] = m;
    const href = address || url || (mail ? "mailto:" + mail : "tel:" + tel.replace(/ /g, ""));
    const out = address || url ? { target: "_blank", rel: "noreferrer" } : {};
    parts.push(<a key={m.index} href={href} {...out}>{label || all}</a>);
    last = m.index + all.length;
  }
  return <>{parts}{text.slice(last)}</>;
}

/* "Right to Delete. You may…" shows its first words in bold */
function Item({ text }) {
  const m = text.match(/^([A-Z][^.]{3,60}\.) (.+)$/);
  return <li>{m ? <><b>{m[1]}</b> <Rich text={m[2]} /></> : <Rich text={text} />}</li>;
}

const Blocks = ({ blocks }) => blocks.map((b, i) => {
  if (b.list) return <ul key={i}>{b.list.map((t) => <Item key={t} text={t} />)}</ul>;
  if (b.address) return <address key={i}>{b.address.map((t) => <span key={t}><Rich text={t} /></span>)}</address>;
  return <p key={i}><Rich text={b.p} /></p>;
});

/* layout shared by the Privacy Policy and Terms pages; the words are in privacy-text.js and terms-text.js */
export default function Legal({ title, text: { INTRO, SECTIONS, UPDATED } }) {
  const jump = (i) => document.getElementById("part-" + i)?.scrollIntoView({ behavior: "smooth" });
  return (
    <main className="legal">
      <header className="pv-head">
        <h1>{title}</h1>
        {UPDATED && <p>Last updated: {UPDATED}</p>}
      </header>

      <div className="pv-main">
        <nav aria-label="On this page">
          <h2>On this page</h2>
          {SECTIONS.map((s, i) => <button key={s.title} onClick={() => jump(i)}>{s.title}</button>)}
        </nav>
        <div className="pv-text">
          <section><Blocks blocks={INTRO} /></section>
          {SECTIONS.map((s, i) => (
            <section key={s.title} id={"part-" + i}>
              <h2>{s.title}</h2>
              <Blocks blocks={s.blocks} />
            </section>
          ))}
        </div>
      </div>
    </main>
  );
}
