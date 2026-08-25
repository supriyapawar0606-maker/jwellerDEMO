import { Link } from "react-router-dom";
import Logo from "./Logo";
import shopInfo from "../data/shopInfo";
import "./Footer.css";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__col footer__brand">
          <Logo />
          <p>Crafting timeless jewellery with purity, trust and tradition since generations.</p>
          <div className="footer__social">
            <a href={shopInfo.social.facebook} target="_blank" rel="noreferrer">FB</a>
            <a href={shopInfo.social.instagram} target="_blank" rel="noreferrer">IG</a>
            <a href={`https://wa.me/${shopInfo.whatsapp}`} target="_blank" rel="noreferrer">WA</a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/top-selling">Top Selling</Link></li>
            <li><Link to="/available-stock">Available Stock</Link></li>
            <li><Link to="/collections">Collections</Link></li>
            <li><Link to="/todays-rates">Today's Rates</Link></li>
            <li><Link to="/achievements">Achievements</Link></li>
            <li><Link to="/contact">Contact Us</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Our Collections</h4>
          <ul>
            <li><Link to="/collections/gold">Gold Jewellery</Link></li>
            <li><Link to="/collections/diamond">Diamond Jewellery</Link></li>
            <li><Link to="/collections/silver">Silver Jewellery</Link></li>
            <li><Link to="/collections/bridal">Bridal Jewellery</Link></li>
            <li><Link to="/collections/temple">Temple Jewellery</Link></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Contact Us</h4>
          <ul className="footer__contact">
            <li>{shopInfo.address}</li>
            <li>{shopInfo.phone}</li>
            <li>{shopInfo.email}</li>
            <li>{shopInfo.hours.weekdays}</li>
            <li>{shopInfo.hours.sunday}</li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container">
          © {year} {shopInfo.nameEn}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
