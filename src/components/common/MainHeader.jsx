import { useEffect, useState } from "react";
import logo from "../../assets/logo.png";
import { Search, Menu, X } from "lucide-react";
import navigation from "../../data/navigation";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="bg-white border-b border-gray-200 shadow-sm h-auto">
      {/* Top Header */}

      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between py-2">
          {/* Brand */}

          <div className="flex items-center gap-4">
            <img
              src={logo}
              alt="University Logo"
              className="h-16 w-16 object-contain"
            />

            <div>
              <span className="block text-[14px] font-bold tracking-[0.14em] text-yellow-400 uppercase">
                UNIVERSITY OF GONDAR
              </span>

              <h4 className="text-1.21rem text-industrial  font-bold uppercase tracking-tight text-blue-700 leading-tight">
                Institute of Technology
              </h4>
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
            className="lg:hidden p-2 rounded-md text-blue-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-700 transition-colors duration-200"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? (
              <>
                <X size={28} className="text-blue-900 hover:cursor-pointer" />
                <span>Close</span>
              </>
            ) : (
              <>
                <Menu
                  size={32}
                  className="text-blue-900 hover:cursor-pointer"
                />
                <span>Menu</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Desktop Navigation */}

      <nav
        className={`${
          isScrolled ? "fixed top-0 left-0 right-0 shadow-md" : ""
        } z-50 hidden lg:block bg-white border-t  border-slate-200 transition-all duration-300`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between p-2">
            {/* Sticky Logo */}

            {isScrolled && (
              <div className="flex items-center gap-3 shrink-0 py-2">
                <img
                  src={logo}
                  alt="University Logo"
                  className="h-12 w-12 object-contain"
                />

                <div>
                  <span className="block text-[13px] font-bold tracking-[0.14em] text-yellow-400 uppercase">
                    University of Gondar
                  </span>

                  <h4 className="text-0.75rem text-industrial tracking-[18em] font-bold uppercase tracking-tight text-blue-800 leading-tight">
                    Institute of Technology
                  </h4>
                </div>
              </div>
            )}

            {/* Navigation */}

            <div className="flex items-center justify-end gap-2 ml-auto">
              {navigation.map((item) => (
                <MegaMenu key={item.title} item={item} onNavigate={closeMenu} />
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation */}

      {menuOpen && (
        <MobileMenu navigation={navigation} onNavigate={closeMenu} />
      )}
    </header>
  );
}
