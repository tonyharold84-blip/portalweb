import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useCMS } from "../context/CMSContext";
import "./Navbar.css";

export default function Navbar() {
  const { isAdmin, logout } = useCMS();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { to: "/", label: "Inicio", icon: "🏠" },
    { to: "/especialidades", label: "Especialidades", icon: "🎓" },
    { to: "/actividades", label: "Actividades", icon: "📅" },
    { to: "/inscripcion", label: "Inscripción", icon: "📝" },
  ];

  if (isAdmin) {
    links.push({ to: "/admin", label: "Panel CMS", icon: "⚙️" });
  } else {
    links.push({ to: "/login", label: "Admin", icon: "🔐" });
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎯</span>
          <span className="logo-text">CETPRO</span>
          <span className="logo-glow">Portal</span>
        </Link>

        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`navbar-links ${menuOpen ? "active" : ""}`}>
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                className={`nav-link ${location.pathname === link.to ? "active" : ""}`}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-icon">{link.icon}</span>
                {link.label}
              </Link>
            </li>
          ))}
          {isAdmin && (
            <li>
              <button className="nav-link logout-btn" onClick={logout}>
                🚪 Salir
              </button>
            </li>
          )}
        </ul>
      </div>
    </nav>
  );
}

