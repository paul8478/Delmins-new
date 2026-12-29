import { useState } from "react";
import leafLeft from "./assets/leaf-left.webp";
import leafRight from "./assets/leaf-right.webp";
import splash from "./assets/splash.webp";
import "./faq.css";

/* change the questions and answers here */
const QUESTIONS = [
  ["What is Delmins?", "Delmins is a premium Indian packaged food brand dedicated to reviving India’s most beloved street ritual with export-grade craftsmanship. We make authentic, preservative-free packaged Pani Puri using carefully curated regional grains, cold-pressed spices, and state-of-the-art hygiene standards verified by central food safety authorities."],
  ["Are your products preservative-free?", "Yes, absolutely. Delmins products contain zero artificial preservatives, synthetic colors, or harmful chemical additives. Our shatter-crisp crunch and fresh herb flavors are locked in using nitrogen-flushed, multi-layer oxygen-barrier packaging that protects purity naturally."],
  ["What is the shelf life?", "Our unopened boxes carry a guaranteed shelf life of 3 to 6 months when stored in a cool, dry place away from direct sunlight. Exact batch manufacturing and best-before dates are laser-printed on every carton alongside our central FSSAI license."],
  ["Where can I buy Delmins?", "You can order directly on Blinkit for 10-minute doorstep delivery (live across Gurgaon & expanding to Delhi NCR), or purchase in person at Lulu Mall Lucknow and Phoenix Palassio. Dedicated Delmins street-ritual kiosks are also rolling out across major metro transit hubs."],
  ["Do you export or ship internationally?", "Yes — Delmins is designed export-first from day one. Active air and sea consignments are regularly dispatched to Canada, Dubai (UAE), and Scotland (UK). We hold formal RCMC accreditation with APEDA and FIEO. International distributors and importers can reach our dedicated trade desk."],
  ["Can I order in bulk?", "Certainly! We cater bulk orders for weddings, Diwali hampers, corporate gifting crates, family reunions, and wholesale catering. Custom branded packaging and tiered volume pricing are available through our concierge desk."],
];

export default function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section className="faq" id="faq" aria-labelledby="faq-title">
      <img className="faq-leaf left" src={leafLeft} alt="" />
      <img className="faq-leaf right" src={leafRight} alt="" />
      <img className="faq-leaf splash" src={splash} alt="" />

      <h2 id="faq-title">Frequently Asked Questions</h2>
      <p className="faq-lead">From our zero-preservative promise to export-grade airtight packing, here is everything you need to know about our street-to-table ritual.</p>

      <div className="faq-card">
        {QUESTIONS.map(([q, a], i) => (
          <div className={"faq-item" + (open === i ? " open" : "")} key={q}>
            <h3>
              <button id={"faq-q" + i} aria-expanded={open === i} aria-controls={"faq-a" + i} onClick={() => setOpen(open === i ? -1 : i)}>
                <span>{q}</span><i aria-hidden="true">{open === i ? "−" : "+"}</i>
              </button>
            </h3>
            <div className="faq-answer" id={"faq-a" + i} role="region" aria-labelledby={"faq-q" + i}><div><p>{a}</p></div></div>
          </div>
        ))}
      </div>
    </section>
  );
}
