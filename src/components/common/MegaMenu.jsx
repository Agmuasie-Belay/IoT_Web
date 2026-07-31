import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export default function MegaMenu({ item, onNavigate }) {

  const hasChildren = item.children && item.children.length > 0;

  return (

    <div className="relative group">

      {item.path ? (

        <NavLink
          to={item.path}
          onClick={onNavigate}
          className={({ isActive }) =>
            isActive
              ? "flex items-center gap-1 px-4 py-3 text-lg font-medium text-blue-800 border-b-2 border-blue-800 transition-colors duration-200"
              : "flex items-center gap-1 px-4 py-3 text-lg font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50 transition-colors duration-200"
          }
        >
          {item.title}
        </NavLink>


      ) : (

        <button
          type="button"
          onClick={onNavigate}
          className="flex items-center gap-1.5 px-4 py-3 text-lg font-medium text-gray-700 hover:text-blue-800 hover:bg-gray-50 rounded-md transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-red-700 focus:ring-offset-2"
        >

          {item.title}

          {hasChildren && (
            <ChevronDown
              size={16}
              className="transition-transform duration-200 group-hover:rotate-180"
            />
          )}

        </button>

      )}

    </div>

  );
}