import { NavLink, useLocation } from "react-router-dom";
import { ChevronRight, Home } from "lucide-react";
import navigation from "../../data/navigation";

export default function Breadcrumb() {
  const location = useLocation();

  const findBreadcrumb = (items, path, parents = []) => {
    for (const item of items) {
      const current = [...parents, item];

      if (item.path === path) {
        return current;
      }

      if (item.children) {
        const result = findBreadcrumb(item.children, path, current);

        if (result) return result;
      }
    }

    return [];
  };

  const breadcrumbs = findBreadcrumb(navigation, location.pathname);

  return (
    <nav className="flex items-center text-sm text-blue-100 my-4 mx-2">
      <NavLink
        to="/"
        className="flex items-center hover:text-white transition-colors"
      >
        <Home size={15} className="mr-1" />
        Home
      </NavLink>

      {breadcrumbs.map((item, index) => (
        <div key={item.path} className="flex items-center">
          <ChevronRight size={16} className="mx-2 text-blue-200" />

          {index === breadcrumbs.length - 1 ? (
            <span className="font-medium text-yellow-300">{item.title}</span>
          ) : (
            <NavLink
              to={item.path}
              className="hover:text-white transition-colors"
            >
              {item.title}
            </NavLink>
          )}
        </div>
      ))}
    </nav>
  );
}
