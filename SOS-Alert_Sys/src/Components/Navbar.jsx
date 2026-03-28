import { Link, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import "./Navbar.css";

function Navbar() {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Load theme
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") setDarkMode(true);
  }, []);

  // Apply theme
  useEffect(() => {
    if (darkMode) {
      document.body.className = "dark";
      localStorage.setItem("theme", "dark");
    } else {
      document.body.className = "light";
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  return (
    <>
      <nav className="navbar">
        <div className="logo">🛡 SOS Alert</div>

        {/* ☰ Menu Icon */}
        <div className="menu-icon" onClick={() => setMenuOpen(true)}>
          ☰
        </div>

        {/* Links */}
        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          
          {/* ✖ Close Button */}
          <div className="close-btn" onClick={() => setMenuOpen(false)}>
            ✖
          </div>

          <Link onClick={() => setMenuOpen(false)} className={location.pathname === "/" ? "active" : ""} to="/">Home</Link>
          <Link onClick={() => setMenuOpen(false)} className={location.pathname === "/contacts" ? "active" : ""} to="/contacts">Contacts</Link>
          <Link onClick={() => setMenuOpen(false)} className={location.pathname === "/history" ? "active" : ""} to="/history">History</Link>

          {/* 🌙 Theme Toggle */}
          <span className="theme-link" onClick={() => setDarkMode(!darkMode)}>
            {darkMode ? "🌙" : "☀️"}
          </span>
        </div>
      </nav>

      {/* Overlay */}
      {menuOpen && (
        <div className="overlay" onClick={() => setMenuOpen(false)}></div>
      )}
    </>
  );
}

export default Navbar;