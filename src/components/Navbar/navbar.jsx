import { useState } from "react";
import "./navbar.css";
import logo from "../../assets/images/logo_transparent.png";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Axens Solutions Logo" />
      </div>

      {/* Nav Right: links + CTA */}
      <div className={`nav-right${menuOpen ? " open" : ""}`}>
        <ul className="nav-links">
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
          <li><a href="#portfolio" onClick={() => setMenuOpen(false)}>Portfolio</a></li>
          <li><a href="#pricing" onClick={() => setMenuOpen(false)}>Pricing</a></li>
        </ul>
        <button className="nav-btn">Get Started</button>
      </div>

      {/* Hamburger (mobile) */}
      <button
        className="hamburger"
        aria-label="Toggle menu"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
        <span />
      </button>

    </nav>
  );
}

export default Navbar;