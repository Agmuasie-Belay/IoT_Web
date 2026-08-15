import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getDepartmentBySlug } from "../../data/departmentsData";
import logo from "../../assets/logo.png";

export default function DepartmentHeader() {
  const { departmentSlug } = useParams();

  const [researchOpen, setResearchOpen] = useState(false);

  const department = getDepartmentBySlug(departmentSlug);

  if (!department) {
    return null;
  }

  return (
    <header className="w-full bg-white">

      {/* =========================
          TOP BAR
      ========================== */}
      <div className="bg-slate-800 text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs">

          {/* University Link */}
          <Link
            to="/"
            className="hover:text-cyan-300"
          >
            ← University of Gondar Institute of Technology
          </Link>

          {/* Right Side */}
          <div className="flex gap-4">
            <span>🌐 EN</span>
            <span>Login</span>
          </div>

        </div>
      </div>


      {/* =========================
          DEPARTMENT IDENTITY
      ========================== */}
      <div className="border-b bg-white">
        <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-4">

          {/* LOGO */}
          <img
            src={logo}
            alt="University of Gondar"
            className="h-20 w-20 rounded-full bg-white p-2 object-contain"
          />

          {/* Department Information */}
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-cyan-700">
              University of Gondar Institute of Technology
            </p>

            <h1 className="text-xl font-bold text-slate-800 md:text-2xl">
              {department.name}
            </h1>

            <p className="text-sm text-slate-500">
              {department.school}
            </p>
          </div>

        </div>
      </div>


      {/* =========================
          DEPARTMENT NAVIGATION
      ========================== */}
      <nav className="relative bg-slate-900 text-white">

        <div className="mx-auto flex max-w-7xl items-center gap-8 px-4">

          {/* HOME */}
          <Link
            to={`/departments/${department.slug}`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Home
          </Link>


          {/* ABOUT US */}
          <Link
            to={`/departments/${department.slug}/about`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            About Us
          </Link>


          {/* ADMINISTRATION */}
          <Link
            to={`/departments/${department.slug}/administration`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Administration
          </Link>


          {/* =========================
              RESEARCH DROPDOWN
          ========================== */}
          <div className="relative">

            {/* Research Button */}
            <button
              type="button"
              onClick={() => setResearchOpen(!researchOpen)}
              className="flex items-center gap-2 whitespace-nowrap py-4 text-sm hover:text-cyan-300"
            >
              Research

              {/* Arrow */}
              <span
                className={`text-xs transition-transform duration-200 ${
                  researchOpen ? "rotate-180" : ""
                }`}
              >
                ▼
              </span>
            </button>


            {/* Dropdown Menu */}
            {researchOpen && (
              <div className="absolute left-0 top-full z-[9999] w-72 border border-slate-200 bg-white shadow-xl">


                {/* Projects */}
                <Link
                  to={`/departments/${department.slug}/projects`}
                  onClick={() => setResearchOpen(false)}
                  className="block border-b border-slate-100 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-cyan-700"
                >
                  Projects
                </Link>


                {/* Research and Publications */}
                <Link
                  to={`/departments/${department.slug}/research-publications`}
                  onClick={() => setResearchOpen(false)}
                  className="block border-b border-slate-100 px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-cyan-700"
                >
                  Research and Publications
                </Link>


                {/* Seminar Presentation */}
                <Link
                  to={`/departments/${department.slug}/seminar-presentations`}
                  onClick={() => setResearchOpen(false)}
                  className="block px-5 py-3 text-sm text-slate-700 transition hover:bg-slate-100 hover:text-cyan-700"
                >
                  Seminar Presentation
                </Link>

              </div>
            )}

          </div>


          {/* STAFFS */}
          <Link
            to={`/departments/${department.slug}/staffs`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Staffs
          </Link>


          {/* ACADEMICS */}
          <Link
            to={`/departments/${department.slug}/academics`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Academics
          </Link>


          {/* FACILITIES */}
          <Link
            to={`/departments/${department.slug}/facilities`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Facilities & Services
          </Link>


          {/* CONTACT */}
          <Link
            to={`/departments/${department.slug}/contact`}
            className="whitespace-nowrap py-4 text-sm hover:text-cyan-300"
          >
            Contact Us
          </Link>

        </div>

      </nav>

    </header>
  );
}