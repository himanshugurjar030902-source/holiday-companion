import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        <Link to="/">Holiday Companion</Link>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/create-trip">Create a Trip</Link>
        <Link to="/find-companion">Find a Companion</Link>
        <Link to="/subscription">Subscription Plan</Link>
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