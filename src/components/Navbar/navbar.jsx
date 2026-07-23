import "./navbar.css";
import logo from "../../assets/images/logo.png";

function Navbar() {
  return (
    <nav className="navbar">

      {/* Logo */}
      <div className="logo">
        <img src={logo} alt="Axens Solutions Logo" />
      </div>

      {/* Navigation Links */}
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#portfolio">Portfolio</a></li>
        <li><a href="#pricing">Pricing</a></li>
      </ul>

      {/* CTA */}
      <button className="nav-btn">Get Started</button>

    </nav>
  );
}

export default Navbar;