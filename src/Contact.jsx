import ContactBanner from "./ContactBanner.jsx";
import Faq from "./Faq.jsx";
import Team from "./Team.jsx";
import TradeDesk from "./TradeDesk.jsx";
import "./contact.css";
import "./about-us-type.css";

/* the "About Us" page */
export default function Contact() {
  return (
    <main className="contact type-us">
      <ContactBanner />

      <Team />

      <TradeDesk />

      <Faq />
    </main>
  );
}
