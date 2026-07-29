import "../../css/Sidebar.css";
import { NavLink, useLocation } from "react-router-dom";
import navigation from "./navigation";

export default function Sidebar() {
  const location = useLocation();

  // Find which top menu is active
  const currentSection = navigation.find((item) => {
    if (!item.children) return false;

    return item.children.some((child) =>
      location.pathname.startsWith(child.path.split("/").slice(0, 2).join("/"))
    );
  });

  if (!currentSection) return null;

  return (
    <aside className="sidebar">
      <h3>{currentSection.title}</h3>

      <ul>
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
      isActive ? "active" : ""
    }
  >
    {item.title}
  </NavLink>


  {item.children && (
    <ul className="sub-menu">

      {item.children.map((sub) => (

        <li key={sub.title}>

          <NavLink
            to={sub.path}
            className={({ isActive }) =>
              isActive ? "active" : ""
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