import { useState } from "react";
import navigation from "./navigation";
import MegaMenu from "./MegaMenu";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);


  return (

    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-6">

        <div className="flex items-center justify-between h-16">


          {/* Mobile Menu Button */}

          <button
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-md text-gray-700 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-700"
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
          >

            <span className="block w-6 h-0.5 bg-gray-700"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>
            <span className="block w-6 h-0.5 bg-gray-700"></span>

          </button>



          {/* Navigation Links */}

          <div
            className={`${menuOpen ? "flex" : "hidden"} lg:flex flex-col lg:flex-row lg:items-center lg:gap-1 absolute lg:static top-16 left-0 w-full lg:w-auto bg-white border-b lg:border-0 border-gray-200 shadow-md lg:shadow-none z-50`}
          >

            {navigation.map((item) => (

              <MegaMenu
                key={item.title}
                item={item}
                onNavigate={closeMenu}
              />

            ))}

          </div>


        </div>

      </div>

    </nav>

  );
}