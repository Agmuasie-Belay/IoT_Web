import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../../css/schoolsanddepartment.css";

// ---------- Data with realistic engineering schools ----------
const departments = [
  // School of Civil and Hydraulic Engineering
  {
    id: 1,
    name: "Civil & Environmental Engineering",
    description: "Designing resilient infrastructure and environmental systems for a changing planet and growing communities.",
    icon: "fa-solid fa-city",
    faculty: 36,
    students: 395,
    badge: "Impact",
    school: "Civil and Hydraulic Engineering",
  },
  {
    id: 2,
    name: "Hydraulic Engineering",
    description: "Specializing in water resources, flood control, and sustainable water management.",
    icon: "fa-solid fa-water",
    faculty: 18,
    students: 140,
    badge: "Water",
    school: "Civil and Hydraulic Engineering",
  },

  // School of Electrical and Computer Engineering (3 departments)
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
    id: 5,
    name: "Electronics & Communication Engineering",
    description: "Designing advanced electronic systems and communication networks for the connected world.",
    icon: "fa-solid fa-satellite",
    faculty: 28,
    students: 260,
    badge: "Connectivity",
    school: "Electrical and Computer Engineering",
  },

  // School of Mechanical and Industrial Engineering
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
    id: 9,
    name: "Bioengineering",
    description: "Converging engineering and life sciences to solve problems in medicine, biology, and environmental health.",
    icon: "fa-solid fa-dna",
    faculty: 38,
    students: 410,
    badge: "Interdisciplinary",
    school: "Chemical and Bioengineering", // fixed typo
  },

  // School of Aerospace Engineering
  {
    id: 10,
    name: "Aeronautics & Astronautics",
    description: "Advancing air and space transportation through research in aerodynamics, propulsion, and autonomous systems.",
    icon: "fa-solid fa-rocket",
    faculty: 42,
    students: 380,
    badge: "Top 5",
    school: "Aerospace Engineering",
  },

  // School of Materials Science and Engineering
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

  // School of Engineering Management
  {
    id: 12,
    name: "Management Science & Engineering",
    description: "Bridging engineering, business, and public policy to optimize complex systems and organizations.",
    icon: "fa-solid fa-chart-line",
    faculty: 32,
    students: 340,
    badge: "Leadership",
    school: "Engineering Management",
  },

  // Additional department – Biomedical Engineering (now properly placed)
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

  // Architecture – belongs to a combined school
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

// ---------- Main Component ----------
export default function SchoolsAndDepartments() {
  const [search, setSearch] = useState("");
  const [schoolFilter, setSchoolFilter] = useState("All");

  const schools = ["All", ...new Set(departments.map((d) => d.school))];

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
    <div className="sd-container">
      <header className="sd-header">
        <h1>Schools & Departments</h1>
        <p className="subtitle">
          Explore our academic departments across engineering schools
        </p>
      </header>

      <div className="sd-controls" role="search">
        <div className="search-wrapper">
          <label htmlFor="sd-search" className="visually-hidden">
            Search departments
          </label>
          <input
            id="sd-search"
            type="text"
            placeholder="Search by name, description, or school..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button
              type="button"
              className="clear-btn"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </div>

        <div className="filter-wrapper">
          <label htmlFor="sd-school-filter" className="visually-hidden">
            Filter by school
          </label>
          <select
            id="sd-school-filter"
            value={schoolFilter}
            onChange={(e) => setSchoolFilter(e.target.value)}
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
          className="reset-btn"
          onClick={clearFilters}
          aria-label="Reset filters"
        >
          Reset
        </button>
      </div>

      <div className="sd-grid">
        {filteredDepartments.length === 0 ? (
          <div className="empty-state">
            <p>No departments match your criteria.</p>
            <button onClick={clearFilters} className="reset-btn">
              Clear all filters
            </button>
          </div>
        ) : (
          filteredDepartments.map((dept) => (
            <div className="sd-card" key={dept.id}>
              <div className="sd-badge school-badge">{dept.school}</div>
              <div className="card-icon">
                <i className={dept.icon}></i>
              </div>
              <h3>
                <Link to={`/departments/${dept.id}`} className="dept-name-link">
                  {dept.name}
                  <span className="link-arrow">↗</span>
                </Link>
              </h3>
              <p className="dept-description">{dept.description}</p>
              <div className="meta">
                <span>
                  <i className="fa-regular fa-user"></i> {dept.faculty} Faculty
                </span>
                <span>
                  <i className="fa-regular fa-users"></i> {dept.students} Students
                </span>
              </div>
              <div className="badge">{dept.badge}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}