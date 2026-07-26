import { NavLink } from "react-router-dom";
import { ChevronDown } from "lucide-react";

export default function MegaMenu({ item, onNavigate }) {
  const hasChildren = item.children && item.children.length > 0;

  return (
    <div className="menu-item">
      {item.path ? (
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            isActive ? "menu-link active" : "menu-link"
          }
          onClick={onNavigate}
        >
          {item.title}
        </NavLink>
      ) : (
        <button className="menu-link menu-button" type="button" onClick={onNavigate}>
          {item.title}

          {hasChildren && <ChevronDown size={15} className="menu-icon" />}
        </button>
      )}
    </div>
  );
}