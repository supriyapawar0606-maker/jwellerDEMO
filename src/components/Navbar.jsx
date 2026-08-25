import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import Logo from "./Logo";
import TopBar from "./TopBar";
import PromoTicker from "./PromoTicker";
import RatesBar from "./RatesBar";
import "./Navbar.css";

const links = [
  { to: "/", label: "HOME", end: true },
  { to: "/top-selling", label: "TOP SELLING" },
  { to: "/available-stock", label: "AVAILABLE STOCK" },
  { to: "/collections", label: "COLLECTIONS" },
  { to: "/todays-rates", label: "TODAY'S RATES" },
  { to: "/achievements", label: "ACHIEVEMENTS" },
  { to: "/contact", label: "CONTACT" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "site-header--scrolled" : ""}`}>
      <PromoTicker />
      <TopBar />
      <nav className="navbar container">
        <Logo />

        <ul className={`navbar__links ${open ? "navbar__links--open" : ""}`}>
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={l.to}
                end={l.end}
                className={({ isActive }) => (isActive ? "nav-active" : "")}
                onClick={() => setOpen(false)}
              >
                {l.label}
              </NavLink>
            </li>
          ))}
          <li className="navbar__cta-mobile">
            <NavLink to="/contact" className="btn btn-gold btn-sm" onClick={() => setOpen(false)}>
              ENQUIRE NOW
            </NavLink>
          </li>
        </ul>

        <NavLink to="/contact" className="btn btn-gold btn-sm navbar__cta-desktop">
          ENQUIRE NOW
        </NavLink>

        <button
          className={`navbar__burger ${open ? "navbar__burger--open" : ""}`}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
      </nav>

      <RatesBar />
    </header>
  );
}
