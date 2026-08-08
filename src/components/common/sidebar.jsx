import { NavLink, useLocation } from "react-router-dom";
import navigation from "../../data/navigation";

export default function Sidebar() {
  const location = useLocation();

  const currentSection = navigation.find((item) => {
    if (!item.children) return false;

    return item.children.some((child) =>
      location.pathname.startsWith(child.path.split("/").slice(0, 2).join("/")),
    );
  });

  if (!currentSection) return null;

  return (
    <aside
      className="<aside hidden lg:block lg:w-105 shrink-0 bg-[#f9fafd] px-16"
> 
      {/* Section Title */}

      <h3 className="mb-5 border-b-4 border-b-yellow-400 py-4  pb-2 text-xl font-semibold text-slate-700">
        {currentSection.title}
      </h3>

      <ul className="space-y-1 px-0">
        {currentSection.children.map((item) => (
          <SidebarItem key={item.title} item={item} />
        ))}
      </ul>
    </aside>
  );
}

function SidebarItem({ item }) {
  return (
    <li>
      <NavLink
        to={item.path}
        className={({ isActive }) =>
          `group block px-4 py-2.5 text-[16px] font-medium transition-all duration-200 
          ${
            isActive
              ? `border-l-6 border-l-blue-800  text-blue-900 bg-blue-50`
              : `text-gray-700 hover:bg-gray-50 hover:text-blue-800`
          }

          `
        }
      >
        {item.title}
      </NavLink>

      {item.children && (
        <ul className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-3 bg-[#f9fafd]">
          {item.children.map((sub) => (
            <li key={sub.title}>
              <NavLink
                to={sub.path}
                className={({ isActive }) =>
                  `block px-3 py-2 text-sm transition-colors
                  ${
                    isActive
                      ? `bg-blue-50 font-semibold text-blue-800`
                      : `text-gray-600 hover:text-blue-800 hover:bg-gray-50`
                  }

                  `
                }
              >
                {sub.title}
              </NavLink>
            </li>
          ))}
        </ul>
      )}
    </li>
  );
}
