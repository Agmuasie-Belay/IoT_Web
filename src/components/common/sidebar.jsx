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
      className="<aside hidden lg:block lg:w-72 shrink-0 border border-gray-200 bg-white p-6"
> 
      {/* Section Title */}

      <h3 className="mb-5 border-b pb-4 text-xl font-semibold text-blue-800">
        {currentSection.title}
      </h3>

      <ul className="space-y-1">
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
          `group block rounded-md px-4 py-2.5 text-[16px] font-medium transition-all duration-200
          ${
            isActive
              ? `border-l-4 border-blue-800 bg-blue-50 text-blue-900`
              : `text-gray-700 hover:bg-gray-50 hover:text-blue-800`
          }

          `
        }
      >
        {item.title}
      </NavLink>

      {item.children && (
        <ul className="ml-4 mt-1 space-y-1 border-l border-gray-200 pl-3">
          {item.children.map((sub) => (
            <li key={sub.title}>
              <NavLink
                to={sub.path}
                className={({ isActive }) =>
                  `block rounded-md px-3 py-2 text-sm transition-colors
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
