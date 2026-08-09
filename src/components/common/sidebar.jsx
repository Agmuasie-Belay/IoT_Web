import { NavLink, useLocation } from "react-router-dom";
import { ChevronDown, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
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
    <nav
      aria-label={`${currentSection.title} navigation`}
      className="hidden lg:block sticky top-24 overflow-hidden border border-slate-200 bg-white shadow-sm"
    >
      <h3 className="border-b border-slate-200 px-5 py-4 text-lg font-bold text-slate-800">
        {currentSection.title}
      </h3>

      <ul className="space-y-1.5 p-3">
        {currentSection.children.map((item) => (
          <SidebarItem key={item.title} item={item} />
        ))}
      </ul>
    </nav>
  );
}

function SidebarItem({ item }) {
  const location = useLocation();
  const hasChildren = item.children?.length > 0;

  const isChildActive =
    hasChildren &&
    item.children.some(
      (child) =>
        location.pathname === child.path ||
        location.pathname.startsWith(`${child.path}/`),
    );

  const [isOpen, setIsOpen] = useState(isChildActive);

  return (
    <li>
      <div className="flex items-center">
        <NavLink
          to={item.path}
          className={({ isActive }) =>
            `group flex min-h-11 flex-1 items-center gap-3 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 ${isActive ? "bg-blue-50 font-semibold text-blue-800 shadow-sm" : "text-slate-700 hover:bg-slate-50 hover:text-blue-700"}`
          }
          aria-current={({ isActive }) => (isActive ? "page" : undefined)}
        >
          {({ isActive }) => (
            <>
              <span
                className={`h-1.5 w-1.5 shrink-0 rounded-full transition-all duration-200 ${isActive ? "scale-100 bg-blue-700" : "scale-75 bg-slate-300 group-hover:scale-100 group-hover:bg-blue-400"}`}
              />
              <span className="truncate">{item.title}</span>
              {hasChildren && (
                <button
                  type="button"
                  onClick={() => setIsOpen((prev) => !prev)}
                  aria-expanded={isOpen}
                  aria-label={`${isOpen ? "Collapse" : "Expand"} ${item.title}`}
                  className="ml-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-slate-400 transition-all duration-200 bg-slate-50 hover:bg-salte-150 hover:text-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
                >
                  {isOpen ? (
                    <ChevronDown className="h-4 w-4" />
                  ) : (
                    <ChevronRight className="h-4 w-4" />
                  )}
                </button>
              )}
            </>
          )}
        </NavLink>
      </div>

      <AnimatePresence initial={false}>
        {hasChildren && isOpen && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="ml-3 mt-1.5 space-y-0.5 overflow-hidden border-l border-slate-200 pl-3"
          >
            {item.children.map((sub) => (
              <li key={sub.title}>
                <NavLink
                  to={sub.path}
                  className={({ isActive }) =>
                    `group flex min-h-10 items-center gap-2 rounded-md px-3 py-2 text-sm transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-1 ${isActive ? "bg-blue-50 font-semibold text-blue-800" : "text-slate-600 hover:bg-slate-50 hover:text-blue-700"}`
                  }
                  aria-current={({ isActive }) =>
                    isActive ? "page" : undefined
                  }
                >
                  {({ isActive }) => (
                    <>
                      <ChevronRight
                        className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${isActive ? "translate-x-0.5 text-blue-700" : "text-slate-400 group-hover:translate-x-0.5 group-hover:text-blue-600"}`}
                      />
                      <span className="truncate">{sub.title}</span>
                    </>
                  )}
                </NavLink>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </li>
  );
}
