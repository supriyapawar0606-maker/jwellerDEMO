import { Link } from "react-router-dom";
import shopInfo from "../data/shopInfo";
import "./Logo.css";

export default function Logo({ dark = false }) {
  return (
    <Link to="/" className={`logo ${dark ? "logo--dark" : ""}`}>
      <img className="logo__mark" src={shopInfo.logo} alt="Bhumkar Jewellers BJ logo" />
      <span className="logo__text">
        <span className="logo__mr mr">{shopInfo.nameMr}</span>
        <span className="logo__en">{shopInfo.nameEn.toUpperCase()}</span>
      </span>
    </Link>
  );
}
