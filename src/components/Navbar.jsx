function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        Holiday Companion
      </div>

      <div className="nav-links">
        <a href="#">Home</a>
        <a href="#">Create a Trip</a>
        <a href="#">Find a Companion</a>
        <a href="#">Subscription Plan</a>
      </div>

      <div className="nav-actions">
        <button className="language-btn">
          Language
        </button>

        <button className="login-btn">
          Login
        </button>
      </div>

    </nav>
  );
}

export default Navbar;