import shopInfo from "../data/shopInfo";
import Reveal from "./Reveal";
import "./ShowroomSection.css";

export default function ShowroomSection() {
  return (
    <section className="showroom-section section section--cream">
      <div className="container showroom-section__grid">
        <Reveal className="showroom-section__image">
          <img src={shopInfo.showroomImageAlt} alt="Bhumkar Jewellers Showroom" />
        </Reveal>
        <Reveal delay={120} className="showroom-section__info">
          <span className="eyebrow">Visit Us</span>
          <h2>Our Showroom</h2>
          <p className="showroom-section__addr">{shopInfo.address}</p>
          <p>{shopInfo.phone}</p>
          <p>{shopInfo.hours.weekdays}</p>
          <p>{shopInfo.hours.sunday}</p>
          <div className="showroom-section__actions">
            <a className="btn btn-gold" href={shopInfo.mapEmbed} target="_blank" rel="noreferrer">GET DIRECTIONS</a>
            <a className="btn btn-outline" href="/contact">CONTACT US</a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
