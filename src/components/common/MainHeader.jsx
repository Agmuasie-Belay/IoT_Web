import { useState } from "react";
import logo from "../../assets/logo.png";
import { Search, Menu, X } from "lucide-react";
import navigation from "../../data/navigation";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      {/* Top Header */}

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-4">
          {/* Brand */}

          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="University Logo"
              className="h-16 w-16 object-contain"
            />

            <div>
              <span className="block text-xs font-semibold tracking-wider text-gray-500">
                UNIVERSITY OF GONDAR
              </span>

              <h1 className="text-xl md:text-2xl font-bold text-blue-800 leading-tight">
                Institute of Technology
              </h1>
            </div>
          </div>

          {/* Search */}

          <div className="hidden md:flex items-center w-64 border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-blue-700">
            <input
              type="text"
              placeholder="Search..."
              className="flex-1 px-3 py-2 text-sm outline-none text-gray-700 placeholder-gray-400"
            />

            <Search size={18} className="mx-3 text-gray-500" />
          </div>

          {/* Mobile Toggle */}

          <button
            className="lg:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-700 transition-colors duration-200"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <X size={28} className="text-gray-700" />
            ) : (
              <Menu size={28} className="text-gray-700" />
            )}
          </button>
        </div>
      </div>

      {/* Desktop Navigation */}

      <nav className="hidden lg:block bg-white border-t border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-1">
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

      {/* Mobile Navigation */}

      {menuOpen && (
        <MobileMenu
          navigation={navigation}
          onNavigate={closeMenu}
        />
      )}
    </header>
  );
}