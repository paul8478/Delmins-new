import Pill from "./Pill.jsx";
import { Meta } from "./FarmInsights.jsx";
import "./article.css";

/* one block of an article; the kinds are explained at the top of articles.js */
function Block({ b }) {
  if (b.lead) return <p className="ar-lead">{b.lead}</p>;
  if (b.h) return <h2>{b.h}</h2>;
  if (b.quote) return <p className="ar-quote">{b.quote}</p>;
  if (b.grid) return <div className="ar-parts">{b.grid.map(([h, t]) => <section key={h}><h3>{h}</h3><p>{t}</p></section>)}</div>;
  if (b.steps) return <ol className="ar-steps">{b.steps.map(([h, t]) => <li key={h}><h3>{h}</h3><p>{t}</p></li>)}</ol>;
  if (b.numbers) return <ol className="ar-numbers">{b.numbers.map((t) => <li key={t}>{t}</li>)}</ol>;
  if (b.note) return <p className="ar-note">{b.note}</p>;
  if (b.list) return <section className="ar-list">{b.title && <h2>{b.title}</h2>}<ul>{b.list.map((t) => <li key={t}>{t}</li>)}</ul></section>;
  return <p>{b.p}</p>;
}

export default function Article({ post, onBack }) {
  return (
    <main className="article type">
      <Pill back small className="ar-back" onClick={onBack}>All blogs</Pill>
      <header>
        <div>
          <span className="fm-tag">● {post.label || post.tag}</span>
          <h1>{post.title}</h1>
          <p>{post.subtitle || post.text}</p>
          <Meta a={post} />
        </div>
        <img src={post.img} alt={post.alt || ""} />
      </header>
      <div className="ar-body">{post.article.map((b, i) => <Block key={i} b={b} />)}</div>
      <Pill back className="ar-more" onClick={onBack}>Back to all blogs</Pill>
    </main>
  );
}
