import React, { useState } from "react";
import { Link } from "react-router-dom";

import { departments } from "../../data/departmentsData";

export default function SchoolsAndDepartments() {
  const [search, setSearch] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("All");

  const schools = [
    "All",
    ...new Set(departments.map((department) => department.school)),
  ];

  const filteredDepartments = departments.filter((dept) => {
    const query = search.toLowerCase().trim();

    const matchSearch =
      dept.name.toLowerCase().includes(query) ||
      dept.description.toLowerCase().includes(query) ||
      dept.school.toLowerCase().includes(query);

    const matchSchool =
      schoolFilter === "All" ||
      dept.school === schoolFilter;

    return matchSearch && matchSchool;
  });

  const clearFilters = () => {
    setSearch("");
    setSchoolFilter("All");
  };

  return (
    <section className="py-16">
      <div className="mx-auto max-w-7xl px-4">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-wider text-cyan-700">
            Institute of Technology
          </p>

          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Schools & Departments
          </h1>

          <p className="mt-4 max-w-3xl text-lg text-slate-600">
            Explore our academic departments across engineering schools.
          </p>
        </div>

        {/* Search and filter */}
        <div className="mb-8 grid gap-6 md:grid-cols-2">

          {/* Search */}
          <div>
            <label
              htmlFor="sd-search"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Search departments
            </label>

            <div className="relative">
              <input
                id="sd-search"
                type="text"
                placeholder="Search by name, description, or school..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full rounded-full border border-[#FFD54F] bg-white py-3 pl-4 pr-12 text-[18px] leading-[28px] text-gray-900 shadow-sm outline-none transition focus:border-[#FFD54F] focus:ring-4 focus:ring-[#FFD54F]/40"
              />

              {search && (
                <button
                  type="button"
                  onClick={() => setSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-2 py-1 text-lg font-semibold text-[#0D47A1] transition hover:text-[#0D47A1]"
                >
                  ×
                </button>
              )}
            </div>
          </div>

          {/* School filter */}
          <div>
            <label
              htmlFor="sd-school-filter"
              className="mb-2 block text-sm font-bold text-slate-800"
            >
              Filter by school
            </label>

            <select
              id="sd-school-filter"
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              className="w-full cursor-pointer rounded-full border border-[#FFD54F] bg-white px-4 py-4 pr-10 text-[18px] leading-[28px] text-gray-900 shadow-sm outline-none transition focus:border-[#FFD54F] focus:ring-4 focus:ring-[#FFD54F]/40"
            >
              {schools.map((school) => (
                <option key={school} value={school}>
                  {school}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Reset button */}
        {(search || schoolFilter !== "All") && (
          <div className="mb-8">
            <button
              type="button"
              onClick={clearFilters}
              className="rounded-full bg-[#0D47A1] px-6 py-3 font-semibold text-white transition hover:bg-[#083578]"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Department results */}
        {filteredDepartments.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">
              No departments match your criteria.
            </h2>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-5 rounded-full bg-[#0D47A1] px-6 py-3 font-semibold text-white transition hover:bg-[#083578]"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredDepartments.map((dept) => (
              <article
                key={dept.id}
                className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >

                {/* School */}
                <p className="text-sm font-bold uppercase tracking-wide text-cyan-700">
                  {dept.school}
                </p>

                {/* Icon */}
                <div className="mt-5">
                  <i
                    className={`${dept.icon} text-3xl text-[#0D47A1]`}
                    aria-hidden="true"
                  />
                </div>

                {/* Department name */}
                <h2 className="mt-5 text-2xl font-bold text-slate-900">
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#0D47A1] transition hover:border-[#FFD54F] hover:text-[#FFD54F]"
                  >
                    {dept.name}

                    <span aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                </h2>

                {/* Description */}
                <p className="mt-4 leading-7 text-slate-600">
                  {dept.description}
                </p>

                {/* Stats */}
                <div className="mt-6 flex gap-8 border-t border-slate-100 pt-5">

                  <div>
                    <p className="text-2xl font-bold text-slate-900">
                      {dept.stats?.faculty ?? dept.faculty}
                    </p>

                    <p className="text-sm text-slate-500">
                      Faculty
                    </p>
                  </div>

                  <div>
                    <p className="text-2xl font-bold text-slate-900">
                      {dept.stats?.students ?? dept.students}
                    </p>

                    <p className="text-sm text-slate-500">
                      Students
                    </p>
                  </div>

                </div>

                {/* View department */}
                <div className="mt-6">
                  <Link
                    to={`/departments/${dept.slug}`}
                    className="font-semibold text-[#0D47A1] transition hover:text-[#FFD54F]"
                  >
                    View Department →
                  </Link>
                </div>

              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}