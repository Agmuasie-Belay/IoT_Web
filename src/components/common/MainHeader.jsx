import { useState } from "react";
import logo from "../../assets/logo.png";
import { Search } from "lucide-react";
import navigation from "./navigation";
import MegaMenu from "./MegaMenu";
import "./header.css";
import "./navbar.css";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="main-header">
      <div className="container header-container">
        {/* Brand Section */}
        <div className="brand">
          <img src={logo} alt="University Logo" />
          <div className="brand-text">
            <span className="small-title">UNIVERSITY OF GONDAR</span>
            <h1>Institute of Technology</h1>
          </div>
        </div>

        {/* Search Bar - Hidden on mobile via CSS */}
        <div className="search">
          <input type="text" placeholder="Search..." />
          <Search size={18} />
        </div>

        {/* Hamburger Toggle with "Menu" text */}
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        > <div className="hamburger-icon">
            <span />
            <span />
            <span />
          </div>
        </button>
      </div>

      {/* Navigation Links Bar */}
      <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
        <div className="container nav-container">
          {navigation.map((item) => (
            <MegaMenu
              key={item.title}
              item={item}
              onNavigate={closeMenu}
            />
          ))}
        </div>
      </nav>
    </header>
  );
}