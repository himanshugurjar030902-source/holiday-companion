import { NavLink, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };

  }, []);

  return (
    <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>

      <div className="logo">
        <Link to="/">Holiday Companion</Link>
      </div>

      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/create-trip">Create a Trip</NavLink>
        <NavLink to="/find-companion">Find a Companion</NavLink>
        <NavLink to="/subscription">Subscription Plan</NavLink>
      </div>

      <div className="nav-actions">

        <button className="language-btn">
          Language
        </button>

        <Link to="/login" className="login-btn">
          Login
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;