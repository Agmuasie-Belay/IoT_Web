import { useState } from "react";
import navigation from "./navigation";
import MegaMenu from "./MegaMenu";
import "./navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="container">
        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          {navigation.map((item) => (
            <MegaMenu
              key={item.title}
              item={item}
              onNavigate={closeMenu}
            />
          ))}
        </div>
      </div>
    </nav>
  );
}