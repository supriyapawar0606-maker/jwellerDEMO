import { Link } from "react-router-dom";
import shopInfo from "../data/shopInfo";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="not-found">
      <div className="container not-found__inner reveal">
        <img className="not-found__mark" src={shopInfo.logo} alt="Bhumkar Jewellers logo" />
        <h1>404</h1>
        <p>This page doesn't exist — but our collections do.</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn-gold">BACK TO HOME</Link>
          <Link to="/collections" className="btn btn-outline">EXPLORE COLLECTIONS</Link>
        </div>
      </div>
    </div>
  );
}
