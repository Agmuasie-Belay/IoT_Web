import { useState } from "react";
import logo from "../../assets/logo.png";
import { Search } from "lucide-react";
import navigation from "./navigation";
import MegaMenu from "./MegaMenu";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between py-4">

          {/* Brand Section */}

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

              <h1 className="text-xl md:text-2xl font-bold text-red-800 leading-tight">
                Institute of Technology
              </h1>

            </div>

          </div>



          {/* Search Bar */}

          <div className="hidden md:flex items-center w-64 border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-red-700">

            <input
              type="text"
              placeholder="Search..."
              className="flex-1 px-3 py-2 text-sm outline-none text-gray-700 placeholder-gray-400"
            />

            <Search
              size={18}
              className="mx-3 text-gray-500"
            />

          </div>



          {/* Hamburger Toggle */}

          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-700"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >

            <div className="flex flex-col gap-1">

              <span className="block w-6 h-0.5 bg-gray-700"></span>
              <span className="block w-6 h-0.5 bg-gray-700"></span>
              <span className="block w-6 h-0.5 bg-gray-700"></span>

            </div>

          </button>


        </div>


      </div>



      {/* Navigation Links Bar */}

      <nav className={`${menuOpen ? "block" : "hidden"} lg:block bg-white border-t border-gray-200`}>

        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col lg:flex-row lg:items-center lg:gap-1">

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


    </header>
  );
}