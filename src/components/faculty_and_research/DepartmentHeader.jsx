import { useState } from "react";
import { NavLink, Link, useParams } from "react-router-dom";
import { Menu, X, ChevronDown } from "lucide-react";

import { getDepartmentBySlug } from "../../data/departmentsData";
import logo from "../../assets/logo.png";

export default function DepartmentHeader() {
  const { slug } = useParams();

  const [menuOpen, setMenuOpen] = useState(false);
  const [researchOpen, setResearchOpen] = useState(false);

  const department = getDepartmentBySlug(slug);

  if (!department) {
    return null;
  }

  const basePath = `/departments/${department.slug}`;

  const closeMenu = () => {
    setMenuOpen(false);
    setResearchOpen(false);
  };

  const navItems = [
    {
      title: "Home",
      path: basePath,
    },
    {
      title: "About Us",
      path: `${basePath}/about`,
    },
    {
      title: "Administration",
      path: `${basePath}/administration`,
    },
    {
      title: "Staffs",
      path: `${basePath}/staffs`,
    },
    {
      title: "Academics",
      path: `${basePath}/academics`,
    },
    {
      title: "Facilities & Services",
      path: `${basePath}/facilities`,
    },
    {
      title: "Contact Us",
      path: `${basePath}/contact`,
    },
  ];

  const researchItems = [
    {
      title: "Projects",
      path: `${basePath}/projects`,
    },
    {
      title: "Research and Publications",
      path: `${basePath}/research-publications`,
    },
    {
      title: "Seminar Presentations",
      path: `${basePath}/seminar-presentations`,
    },
  ];

  return (
    <header className="w-full bg-white">

      {/* =====================================================
          TOP BAR
      ===================================================== */}
      <div className="bg-slate-800 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:px-6">

          <Link
            to="/"
            className="truncate pr-4 transition-colors hover:text-cyan-300"
          >
            ← University of Gondar Institute of Technology
          </Link>

          <div className="hidden shrink-0 items-center gap-4 sm:flex">
            <span>🌐 EN</span>
            <span>Login</span>
          </div>

        </div>
      </div>


      {/* =====================================================
          DEPARTMENT IDENTITY
      ===================================================== */}
      <div className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 sm:py-4">

          {/* LOGO */}
          <img
            src={logo}
            alt="University of Gondar"
            className="h-14 w-14 shrink-0 rounded-full bg-white object-contain p-1 sm:h-16 sm:w-16 lg:h-20 lg:w-20 lg:p-2"
          />

          {/* DEPARTMENT INFORMATION */}
          <div className="min-w-0 flex-1">
            

            <h2 className="text-sm font-bold leading-tight text-slate-800 sm:text-xl lg:text-2xl">
              {department.name}
            </h2>

            {department.school && (
              <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
                {department.school}
              </p>
            )}
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex shrink-0 flex-col items-center justify-center rounded-md p-2 text-slate-800 transition hover:bg-slate-100 lg:hidden"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}

            <span className="mt-0.5 text-[10px] font-medium">
              {menuOpen ? "Close" : "Menu"}
            </span>
          </button>

        </div>
      </div>


      {/* =====================================================
          DESKTOP NAVIGATION
      ===================================================== */}
      <nav className="hidden bg-slate-900 text-white lg:block">

        <div className="mx-auto flex max-w-7xl items-center justify-end px-4 sm:px-6">

          <div className="flex items-center">

            {/* NORMAL NAV ITEMS */}
            {navItems.slice(0, 3).map((item) => (
              <DepartmentNavLink
                key={item.title}
                to={item.path}
                end={item.title === "Home"}
              >
                {item.title}
              </DepartmentNavLink>
            ))}


            {/* =================================================
                RESEARCH DROPDOWN
            ================================================= */}
            <div className="group relative">

              <button
                type="button"
                className="flex items-center gap-1 px-4 py-4 text-sm font-medium transition-colors hover:text-cyan-300"
              >
                Research

                <ChevronDown
                  size={15}
                  className="transition-transform duration-200 group-hover:rotate-180"
                />
              </button>

              <div className="invisible absolute right-0 top-full z-[9999] w-72 translate-y-2 border border-slate-200 bg-white opacity-0 shadow-xl transition-all duration-200 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">

                {researchItems.map((item, index) => (
                  <NavLink
                    key={item.title}
                    to={item.path}
                    className={({ isActive }) =>
                      `block border-b border-slate-100 px-5 py-3 text-sm transition-colors last:border-b-0 ${
                        isActive
                          ? "bg-cyan-50 font-semibold text-cyan-700"
                          : "text-slate-700 hover:bg-slate-50 hover:text-cyan-700"
                      }`
                    }
                  >
                    {item.title}
                  </NavLink>
                ))}

              </div>
            </div>


            {/* REMAINING NAV ITEMS */}
            {navItems.slice(3).map((item) => (
              <DepartmentNavLink
                key={item.title}
                to={item.path}
              >
                {item.title}
              </DepartmentNavLink>
            ))}

          </div>

        </div>

      </nav>


      {/* =====================================================
          MOBILE NAVIGATION
      ===================================================== */}
      {menuOpen && (
        <nav className="border-b border-slate-200 bg-white shadow-lg lg:hidden">

          {/* UNIVERSITY LINK */}
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-3">

            <Link
              to="/"
              onClick={closeMenu}
              className="text-sm font-medium text-[#0D47A1] hover:text-cyan-700"
            >
              ← University of Gondar
            </Link>

          </div>


          {/* NORMAL ITEMS */}
          {navItems.slice(0, 3).map((item) => (
            <MobileNavItem
              key={item.title}
              item={item}
              onNavigate={closeMenu}
            />
          ))}


          {/* =================================================
              MOBILE RESEARCH ACCORDION
          ================================================= */}
          <div className="border-b border-slate-100">

            <div className="flex items-center">

              <NavLink
                to={`${basePath}/research`}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex-1 px-5 py-4 text-base transition-colors ${
                    isActive
                      ? "bg-cyan-50 font-semibold text-[#0D47A1]"
                      : "text-slate-700 hover:bg-slate-50"
                  }`
                }
              >
                Research
              </NavLink>

              <button
                type="button"
                onClick={() => setResearchOpen((prev) => !prev)}
                className="px-5 py-4 text-slate-600 hover:bg-slate-100"
                aria-label="Toggle research menu"
                aria-expanded={researchOpen}
              >
                <ChevronDown
                  size={20}
                  className={`transition-transform duration-200 ${
                    researchOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

            </div>


            {researchOpen && (
              <div className="bg-slate-50">

                {researchItems.map((item) => (
                  <NavLink
                    key={item.title}
                    to={item.path}
                    onClick={closeMenu}
                    className={({ isActive }) =>
                      `block border-t border-slate-100 px-10 py-3 text-sm ${
                        isActive
                          ? "font-semibold text-cyan-700"
                          : "text-slate-600 hover:bg-white hover:text-cyan-700"
                      }`
                    }
                  >
                    {item.title}
                  </NavLink>
                ))}

              </div>
            )}

          </div>


          {/* REMAINING ITEMS */}
          {navItems.slice(3).map((item) => (
            <MobileNavItem
              key={item.title}
              item={item}
              onNavigate={closeMenu}
            />
          ))}

        </nav>
      )}

    </header>
  );
}


/* =========================================================
   DESKTOP NAV LINK
========================================================= */

function DepartmentNavLink({ to, end = false, children }) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `relative whitespace-nowrap px-4 py-4 text-sm font-medium transition-colors ${
          isActive
            ? "text-cyan-300"
            : "text-white hover:text-cyan-300"
        }`
      }
    >
      {({ isActive }) => (
        <>
          {children}

          {/* ACTIVE UNDERLINE */}
          <span
            className={`absolute bottom-0 left-4 right-4 h-0.5 bg-cyan-400 transition-transform duration-200 ${
              isActive ? "scale-x-100" : "scale-x-0"
            }`}
          />
        </>
      )}
    </NavLink>
  );
}


/* =========================================================
   MOBILE NAV ITEM
========================================================= */

function MobileNavItem({ item, onNavigate }) {
  return (
    <div className="border-b border-slate-100">

      <NavLink
        to={item.path}
        end={item.title === "Home"}
        onClick={onNavigate}
        className={({ isActive }) =>
          `relative block px-5 py-4 text-base transition-colors ${
            isActive
              ? "bg-cyan-50 font-semibold text-[#0D47A1]"
              : "text-slate-700 hover:bg-slate-50"
          }`
        }
      >
        {({ isActive }) => (
          <>
            {item.title}

            {/* MOBILE ACTIVE INDICATOR */}
            <span
              className={`absolute bottom-0 left-5 h-0.5 bg-cyan-500 transition-all duration-200 ${
                isActive ? "w-10" : "w-0"
              }`}
            />
          </>
        )}
      </NavLink>

    </div>
  );
}