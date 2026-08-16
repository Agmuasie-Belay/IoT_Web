import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { departments } from "../../data/departmentsData";

export default function SchoolsAndDepartments() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");

  const navigate = useNavigate();

  // ==========================================
  // SCHOOLS
  // ==========================================

  const schools = useMemo(() => {
    return [...new Set(departments.map((dept) => dept.school))]
      .filter(Boolean)
      .sort();
  }, []);

  // ==========================================
  // FILTERED DEPARTMENTS
  // ==========================================

  const filteredDepartments = useMemo(() => {
    return departments.filter((dept) => {
      const matchesSearch =
        dept.name.toLowerCase().includes(search.toLowerCase()) ||
        dept.school?.toLowerCase().includes(search.toLowerCase()) ||
        dept.facultyName?.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "all" ||
        filter === `school:${dept.school}`;

      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  // ==========================================
  // DEPARTMENT SELECTION
  // ==========================================

  const handleDepartmentChange = (event) => {
    const value = event.target.value;

    // Reset
    if (value === "all") {
      setFilter("all");
      return;
    }

    // School filter
    if (value.startsWith("school:")) {
      setFilter(value);
      return;
    }

    // Department navigation
    if (value.startsWith("department:")) {
      const slug = value.replace("department:", "");

      navigate(`/departments/${slug}`);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">

      {/* ==================================================
          HERO
      ================================================== */}

      <section className="bg-[#0D47A1] text-white">

        <div className="mx-auto max-w-7xl px-6 py-16">

          <p className="text-sm font-semibold uppercase tracking-wider text-cyan-300">
            Faculty & Research
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Schools & Departments
          </h1>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-blue-100">
            Explore the schools and departments of the University of
            Gondar Institute of Technology.
          </p>

        </div>

      </section>


      {/* ==================================================
          SEARCH & FILTER
      ================================================== */}

      <section className="border-b border-slate-200 bg-white">

        <div className="mx-auto max-w-7xl px-6 py-8">

          <div className="grid gap-4 md:grid-cols-2">

            {/* SEARCH */}

            <div>

              <label
                htmlFor="department-search"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Search
              </label>

              <input
                id="department-search"
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search school or department..."
                className="w-full rounded-lg border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-[#0D47A1] focus:ring-2 focus:ring-[#0D47A1]/20"
              />

            </div>


            {/* FILTER / DEPARTMENT SELECT */}

            <div>

              <label
                htmlFor="department-filter"
                className="mb-2 block text-sm font-semibold text-slate-700"
              >
                Schools & Departments
              </label>

              <select
                id="department-filter"
                value={filter}
                onChange={handleDepartmentChange}
                className="w-full cursor-pointer rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-[#0D47A1] focus:ring-2 focus:ring-[#0D47A1]/20"
              >

                <option value="all">
                  All Schools & Departments
                </option>


                {/* ==============================
                    SCHOOLS
                ============================== */}

                {schools.map((school) => (
                  <option
                    key={school}
                    value={`school:${school}`}
                  >
                    All departments in {school}
                  </option>
                ))}


                {/* ==============================
                    DEPARTMENTS
                ============================== */}

                {departments.map((dept) => (
                  <option
                    key={dept.slug}
                    value={`department:${dept.slug}`}
                  >
                    {dept.name}
                  </option>
                ))}

              </select>

            </div>

          </div>

        </div>

      </section>


      {/* ==================================================
          DEPARTMENT LIST
      ================================================== */}

      <main className="mx-auto max-w-7xl px-6 py-12">

        {/* RESULT COUNT */}

        <div className="mb-8 flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold text-slate-900">
              Departments
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              {filteredDepartments.length}{" "}
              {filteredDepartments.length === 1
                ? "department"
                : "departments"}{" "}
              found
            </p>
          </div>

        </div>


        {/* ==================================================
            NO RESULTS
        ================================================== */}

        {filteredDepartments.length === 0 ? (

          <div className="rounded-xl border border-slate-200 bg-white px-6 py-16 text-center">

            <h3 className="text-xl font-semibold text-slate-800">
              No departments found
            </h3>

            <p className="mt-2 text-slate-500">
              Try changing your search or school filter.
            </p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setFilter("all");
              }}
              className="mt-6 rounded-lg bg-[#0D47A1] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-blue-800"
            >
              Clear Filters
            </button>

          </div>

        ) : (

          /* ==================================================
             DEPARTMENT CARDS
          ================================================== */

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {filteredDepartments.map((dept) => (

              <div
                key={dept.slug}
                className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
              >

                {/* IMAGE */}

                {dept.heroImage && (
                  <div className="h-48 overflow-hidden">

                    <img
                      src={dept.heroImage}
                      alt={dept.name}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />

                  </div>
                )}


                {/* CONTENT */}

                <div className="p-6">

                  {/* FACULTY */}

                  {dept.facultyName && (
                    <p className="text-xs font-semibold uppercase tracking-wider text-cyan-700">
                      {dept.facultyName}
                    </p>
                  )}


                  {/* NAME */}

                  <h3 className="mt-2 text-xl font-bold leading-tight text-slate-800 transition-colors group-hover:text-[#0D47A1]">
                    {dept.name}
                  </h3>


                  {/* SCHOOL */}

                  {dept.school && (
                    <p className="mt-2 text-sm text-slate-500">
                      {dept.school}
                    </p>
                  )}


                  {/* DESCRIPTION */}

                  {dept.description && (
                    <p className="mt-4 line-clamp-3 text-sm leading-6 text-slate-600">
                      {dept.description}
                    </p>
                  )}


                  {/* LINK */}

                  <Link
                    to={`/departments/${dept.slug}`}
                    className="mt-6 inline-flex items-center font-semibold text-[#0D47A1] transition-colors hover:text-cyan-700"
                  >
                    View Department
                    <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}