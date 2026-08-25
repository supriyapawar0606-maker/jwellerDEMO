import shopInfo from "../data/shopInfo";
import HeroBanner from "../components/HeroBanner";
import EnquiryForm from "../components/EnquiryForm";
import Reveal from "../components/Reveal";
import "./Contact.css";

export default function Contact() {
  const cards = [
    { label: "Our Address", value: shopInfo.address },
    { label: "Phone Number", value: shopInfo.phone },
    { label: "Email Address", value: shopInfo.email },
    { label: "Store Timings", value: `${shopInfo.hours.weekdays}\n${shopInfo.hours.sunday}` },
    { label: "GST Number", value: shopInfo.gstNumber },
  ];

  return (
    <div>
      <HeroBanner
        title="Contact Us"
        titleMr="आम्हाला तुमच्याशी बोलायला आवडेल"
        image="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1600&q=70"
      />

      <section className="section--tight">
        <div className="container contact-cards">
          {cards.map((c, i) => (
            <Reveal key={c.label} delay={i * 60} className="contact-card">
              <strong>{c.label}</strong>
              <p>{c.value}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <Reveal className="contact-grid__form">
            <h3>Send Us a Message</h3>
            <EnquiryForm />
          </Reveal>
          <Reveal delay={120} className="contact-grid__visit">
            <h3>Visit Our Store</h3>
            <div className="contact-grid__map">
              <img src={shopInfo.showroomInterior} alt="Bhumkar Jewellers showroom interior" />
            </div>
            <ul className="contact-grid__why">
              <li>Wide range of exclusive collections</li>
              <li>BIS certified &amp; hallmarked jewellery</li>
              <li>Transparent, honest pricing</li>
              <li>Expert guidance for every occasion</li>
              <li>Customised designs on request</li>
            </ul>
            <a className="btn btn-gold" href={shopInfo.mapEmbed} target="_blank" rel="noreferrer">GET DIRECTIONS</a>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
