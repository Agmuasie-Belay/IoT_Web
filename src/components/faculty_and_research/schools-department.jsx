import React, { useState } from "react";
import { Link } from "react-router-dom";

// ---------- Data with realistic engineering schools ----------
const departments = [ 
  {
    id: 1,
    name: "Civil & Environmental Engineering",
    description: "Designing resilient infrastructure and environmental systems for a changing planet and growing communities.",
    icon: "fa-solid fa-city",
    faculty: 36,
    students: 395,
    badge: "Impact",
    school: "Architecture,Civil and Hydraulic Engineering",
  },
  {
    id: 2,
    name: "Hydraulic Engineering",
    description: "Specializing in water resources, flood control, and sustainable water management.",
    icon: "fa-solid fa-water",
    faculty: 18,
    students: 140,
    badge: "Water",
    school: "Architecture, Civil and Hydraulic Engineering",
  },
  {
    id: 3,
    name: "Electrical Engineering",
    description: "Inventing the future of electronics, photonics, signal processing, and energy conversion systems.",
    icon: "fa-solid fa-bolt",
    faculty: 44,
    students: 490,
    badge: "Pioneering",
    school: "Electrical and Computer Engineering",
  },
  {
    id: 4,
    name: "Computer Engineering",
    description: "Bridging hardware and software to build efficient, secure, and intelligent computing systems.",
    icon: "fa-solid fa-microchip",
    faculty: 30,
    students: 310,
    badge: "Hardware",
    school: "Electrical and Computer Engineering",
  },
  {
    id: 6,
    name: "Mechanical Engineering",
    description: "Creating machines, robotics, thermal systems, and manufacturing processes that define modern industry.",
    icon: "fa-solid fa-gears",
    faculty: 48,
    students: 510,
    badge: "Core",
    school: "Mechanical and Industrial Engineering",
  },
  {
    id: 7,
    name: "Industrial Engineering",
    description: "Optimizing complex systems, supply chains, and operations for efficiency and sustainability.",
    icon: "fa-solid fa-industry",
    faculty: 22,
    students: 210,
    badge: "Efficiency",
    school: "Mechanical and Industrial Engineering",
  },

  // School of Chemical and Bioengineering
  {
    id: 8,
    name: "Chemical Engineering",
    description: "Pioneering sustainable processes, materials, and energy solutions with a foundation in molecular science.",
    icon: "fa-solid fa-flask",
    faculty: 30,
    students: 320,
    badge: "Research",
    school: "Chemical and Bioengineering",
  },
  {
    id: 11,
    name: "Materials Science & Engineering",
    description: "Discovering and designing advanced materials for energy, electronics, biomedicine, and manufacturing.",
    icon: "fa-solid fa-cubes",
    faculty: 28,
    students: 270,
    badge: "Innovation",
    school: "Materials Science and Engineering",
  },   
  {
    id: 13,
    name: "Biomedical Engineering",
    description: "Applying engineering principles to healthcare, medical devices, and diagnostic systems.",
    icon: "fa-solid fa-heart-pulse",
    faculty: 25,
    students: 220,
    badge: "Medical",
    school: "Electrical and Computer Engineering", // or could be moved, but we keep here
  },
  {
    id: 14,
    name: "Architecture",
    description: "Integrating design, engineering, and sustainability to create innovative built environments.",
    icon: "fa-solid fa-building",
    faculty: 20,
    students: 150,
    badge: "Design",
    school: "Architecture, Civil and Hydraulic Engineering",
  },
];
export default function SchoolsAndDepartments() {
  const [search, setSearch] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("All");

  const schools = ["All", ...new Set(departments.map((d) => d.school))];
  const schoolList = [...new Set(departments.map((d) => d.school))];

  const filteredDepartments = departments.filter((dept) => {
    const query = search.toLowerCase().trim();
    const matchSearch =
      dept.name.toLowerCase().includes(query) ||
      dept.description.toLowerCase().includes(query) ||
      dept.school.toLowerCase().includes(query);

    const matchSchool = schoolFilter === "All" || dept.school === schoolFilter;

    return matchSearch && matchSchool;
  });

  const clearFilters = () => {
    setSearch("");
    setSchoolFilter("All");
  };

  return (
    <div
      className="min-h-screen max-w-7xl mx-auto px-4 py-10 sm:px-6 lg:px-8 bg-[#f9fafb] text-[#0D47A1]"
      style={{ fontFamily: 'Messina Sans, "Helvetica Neue", Helvetica, Arial, sans-serif' }}
    >
      <header className="mb-10">
        <h1 className="text-[40px] font-bold leading-[48px] tracking-[-0.02em] text-[#0D47A1]">
          Schools & Departments
        </h1>
        <p className="mt-3 text-[18px] leading-[28px] font-normal tracking-normal text-gray-600">
          Explore our academic departments across engineering schools
        </p>
      </header>

      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between mb-10">
        <div className="w-full lg:w-2/5 min-w-0">
          <label htmlFor="sd-search" className="sr-only">
            Search departments
          </label>
          <div className="relative">
            <input
              id="sd-search"
              type="text"
              placeholder="Search by name, description, or school..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-full border border-[#FFD54F]  bg-white py-3 pl-4 pr-12 text-[18px] leading-[28px] text-gray-900 shadow-sm outline-none transition focus:border-[#FFD54F] focus:ring-4 focus:ring-[#FFD54F]/40"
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

        <div className="flex w-full lg:w-3/5 flex-col gap-4 sm:flex-row sm:items-end lg:w-auto">
          <div className="min-w-0 w-full sm:w-3/4">
            <label htmlFor="sd-school-filter" className="sr-only">
              Filter by school
            </label>
            <select
              id="sd-school-filter"
              value={schoolFilter}
              onChange={(e) => setSchoolFilter(e.target.value)}
              className="w-full rounded-full border border-[#FFD54F] bg-white hover:cursor-pointer py-4 px-4 pr-10 text-[18px] leading-[28px] text-gray-900 shadow-sm outline-none transition focus:border-[#FFD54F] focus:ring-4 focus:ring-[#FFD54F]/40"
            >
              {schools.map((school) => (
                <option key={school} value={school}>
                  {school}
                </option>
              ))}
            </select>
          </div>

          <button
            type="button"
            onClick={clearFilters}
            aria-label="Reset filters"
            className="inline-flex items-center justify-center hover:cursor-pointer rounded-full border border-[#FFD54F] bg-[#FFD54F] px-6 py-3 text-sm font-semibold text-[#0D47A1] transition hover:bg-[#FFEB3B]"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-3 mb-6">
        {schoolList.map((school) => (
          <button
            key={school}
            type="button"
            onClick={() => setSchoolFilter(school)}
            className={`rounded-full px-4 py-2 text-[18px] leading-[28px] font-normal ${
              schoolFilter === school
                ? "bg-[#FFD54F] text-[#0D47A1]"
                : "bg-[#f3f4f6] text-gray-900 hover:bg-[#0D47A1] hover:cursor-pointer hover:text-[#FFD54F] transition"
            }`}
          >
            {school}
          </button>
        ))}
        <button
          type="button"
          onClick={clearFilters}
          className={`rounded-full px-4 py-2 text-[18px] leading-[28px] font-normal ${
            schoolFilter === "All"
              ? "bg-[#FFD54F] text-[#0D47A1]"
              : "bg-[#f3f4f6] text-gray-900 hover:bg-[#0D47A1] hover:cursor-pointer hover:text-[#FFD54F] transition"
          }`}
        >
          All schools
        </button>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {filteredDepartments.length === 0 ? (
          <div className="col-span-full rounded-[1.5rem] bg-white p-10 text-center shadow-sm ring-1 ring-[#FFD54F]/40">
            <p className="text-[18px] font-normal leading-[28px] text-[#0D47A1]">
              No departments match your criteria.
            </p>
            <button
              onClick={clearFilters}
              className="mt-6 rounded-full border border-[#FFD54F] bg-[#FFD54F] px-6 py-3 text-[18px] font-semibold text-[#0D47A1] transition hover:bg-[#FFEB3B]"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          filteredDepartments.map((dept) => (
            <div
              className="relative overflow-hidden rounded-none border border-[#FFD54F]/40 bg-[#f3f4f6] p-6 shadow-sm "
              key={dept.id}
            >
              <div className="absolute left-0 top-0 w-full inline-flex rounded-none bg-[#0D47A1] px-3 py-1.5 text-[12px] font-bold uppercase tracking-[0.16em] text-[#FFF]">
                {dept.school}
              </div>
              <div className="mb-6 mt-12 text-[#FFD54F]">
                <i className={`${dept.icon} text-3xl`}></i>
              </div>
              <h3 className="text-[24px] font-semibold leading-[30px] tracking-normal text-[#0D47A1]">
                <Link
                  to={`/departments/${dept.id}`}
                  className="inline-flex items-center gap-2 border-b border-transparent pb-1 text-[#0D47A1] transition hover:border-[#FFD54F] hover:text-[#FFD54F]"
                >
                  {dept.name}
                  <span className="text-sm text-[#0D47A1] transition hover:text-[#FFD54F]">
                    ↗
                  </span>
                </Link>
              </h3>
              <p className="mt-4 text-[18px] leading-[28px] text-gray-900">
                {dept.description}
              </p>
              <div className="mt-6 flex flex-wrap gap-4 text-[18px] leading-[28px] text-gray-900">
                <span className="inline-flex items-center gap-2">
                  <i className="fa-regular fa-user text-gray-600"></i>
                  {dept.faculty} Faculty
                </span>
                <span className="inline-flex items-center gap-2">
                  <i className="fa-regular fa-users text-gray-600"></i>
                  {dept.students} Students
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
