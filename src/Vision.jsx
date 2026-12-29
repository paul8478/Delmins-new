import photo from "./assets/kit-spread.webp";
import "./trusted.css";

const VALUES = [
  { title: "Authentic Heritage", text: "Reviving timeless street recipes with reverence and pride.",
    icon: <><path d="M4 15h24c0 7-5 12-12 12S4 22 4 15zM11 27l-1 3h12l-1-3" /><path d="M11 11c-2-2 2-4 0-7M16 11c-2-2 2-4 0-7M21 11c-2-2 2-4 0-7" /></> },
  { title: "Honest Purity", text: "100% natural, clean labels with zero artificial preservatives.",
    icon: <><path d="M27 4C13 3 5 9 5 18c0 6 4 9 9 9 9 0 14-9 13-23z" /><path d="M4 30C8 21 13 15 20 11" /></> },
  { title: "Global Distinction", text: "Export-grade ISO & HACCP certified manufacturing protocols.",
    icon: <><circle cx="16" cy="16" r="13" /><ellipse cx="16" cy="16" rx="6" ry="13" /><path d="M3 16h26" /></> },
];

export default function Vision() {
  return (
    <section className="trusted spread">
      <img src={photo} alt="Delmins Pani Puri box surrounded by crisp puris, dried red chillies, sev and a steel bowl of green pani" />
      <div className="tr-copy">
        <h2>Our Vision</h2>
        <p className="tr-lead">“To build Delmins into a trusted and respected name in Indian households, known for quality, natural ingredients, and thoughtful food innovation.”</p>
        <p className="tr-lead">We aspire to create a lasting food business that brings together the richness of Indian food traditions and the needs of modern consumers, growing across products and markets while remaining true to our founding values.</p>
        <ul>
          {VALUES.map((v) => (
            <li key={v.title}>
              <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="2.200" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{v.icon}</svg>
              <div><h3>{v.title}</h3><p>{v.text}</p></div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
