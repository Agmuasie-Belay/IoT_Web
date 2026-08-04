import { useState } from "react";
import { NavLink } from "react-router-dom";
import { ChevronDown, Search } from "lucide-react";

function MobileItem({ item, level = 0, onNavigate }) {
  const [open, setOpen] = useState(false);

  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="border-b border-gray-100">

      <div className="flex items-center">

        {/* Link */}

        <NavLink
          to={item.path}
          onClick={onNavigate}
          className={({ isActive }) =>
            `flex-1 py-4 ${
              level === 0 ? "px-6" : "pl-10 pr-4"
            } ${
              isActive
                ? `text-blue-800 font-semibold bg-blue-50 ${level === 0 ? "text-lg" : ""}`
                : `text-gray-700 hover:bg-gray-50 ${level === 0 ? "text-lg" : ""}`
            }`
          }
        >
          {item.title}
        </NavLink>

        {/* Accordion */}

        {hasChildren && (
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="px-6 py-4 hover:bg-gray-100"
          >
            <ChevronDown
              size={18}
              className={`transition-transform duration-200 ${
                open ? "rotate-180" : ""
              }`}
            />
          </button>
        )}

      </div>

      {hasChildren && open && (
        <div className="bg-gray-50">
          {item.children.map((child) => (
            <MobileItem
              key={child.title}
              item={child}
              level={level + 1}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      )}

    </div>
  );
}

export default function MobileMenu({ navigation, onNavigate }) {
  return (
    <nav className="lg:hidden bg-white border-t border-gray-200 shadow-md">
      <div className="p-4 border-b border-gray-200">
        <label className="sr-only" htmlFor="mobile-search">
          Search
        </label>
        <div className="flex items-center border border-gray-300 rounded-md overflow-hidden focus-within:ring-2 focus-within:ring-blue-700">
          <input
            id="mobile-search"
            type="search"
            placeholder="Search..."
            className="flex-1 px-3 py-2 text-base outline-none text-gray-700 placeholder-gray-400"
          />
          <Search size={18} className="mx-3 text-gray-500" />
        </div>
      </div>
      {navigation.map((item) => (
        <MobileItem
          key={item.title}
          item={item}
          onNavigate={onNavigate}
        />
      ))}
    </nav>
  );
}