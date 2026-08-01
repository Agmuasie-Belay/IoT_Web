import React, { useState } from "react";
import { Link } from "react-router-dom";
// If you use React Router, uncomment the next line:
// import { Link } from "react-router-dom";
import "../../css/FacultyDirectory.css";
import facultyPhoto from "../../assets/img/profile/kindu1.jpg";

const facultyMembers = [
  {
    id: 1,
    name: "Mr. Kindu Tigabu",
    position: "MSc",
    department: "Electrical and Computer Engineering",
    email: "kindutigabu09@gmail.com",
    phone: "+251 905 151613",
    image: facultyPhoto,
  },
  {
    id: 2,
    name: "Dr. Hana Tesfaye",
    position: "Associate Professor",
    department: "Electrical Engineering",
    email: "hana@university.edu",
    phone: "+251 911 654321",
    image: "/images/faculty2.jpg",
  },
  {
    id: 3,
    name: "Dr. Dawit Alemu",
    position: "Assistant Professor",
    department: "Civil Engineering",
    email: "dawit@university.edu",
    phone: "+251 911 112233",
    image: "/images/faculty3.jpg",
  },
  {
    id: 4,
    name: "Dr. Meron Abebe",
    position: "Professor",
    department: "Electrical and Computer Engineering",
    email: "meron@university.edu",
    phone: "+251 911 778899",
    image: "/images/faculty4.jpg",
  },
  {
    id: 5,
    name: "Dr. Yohannes Tadesse",
    position: "Associate Professor",
    department: "Mechanical Engineering",
    email: "yohannes@university.edu",
    phone: "+251 911 889900",
    image: "/images/faculty5.jpg",
  },
  {
    id: 6,
    name: "Dr. Selamawit Kassa",
    position: "Lecturer",
    department: "Electrical and Computer Engineering",
    email: "selamawit@university.edu",
    phone: "+251 911 445566",
    image: "/images/faculty6.jpg",
  },
];

export default function FacultyDirectory() {
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");

  const departments = [
    "All",
    ...new Set(facultyMembers.map((f) => f.department)),
  ];

  const filteredFaculty = facultyMembers.filter((faculty) => {
    const query = search.toLowerCase().trim();
    const matchSearch =
      faculty.name.toLowerCase().includes(query) ||
      faculty.department.toLowerCase().includes(query) ||
      faculty.position.toLowerCase().includes(query) ||
      faculty.email.toLowerCase().includes(query);

    const matchDepartment =
      department === "All" || faculty.department === department;

    return matchSearch && matchDepartment;
  });

  const clearSearch = () => {
    setSearch("");
    setDepartment("All");
  };

  return (
    <div className="faculty-container">
      <header className="faculty-header">
        <h1>Faculty Directory</h1>
        <p className="subtitle">Meet our distinguished faculty members</p>
      </header>

      <div className="faculty-controls" role="search">
        <div className="search-wrapper">
          <label htmlFor="faculty-search" className="visually-hidden">
            Search faculty
          </label>
          <input
            id="faculty-search"
            type="text"
            placeholder="Search by name, department, position, or email..."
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
          <label htmlFor="department-filter" className="visually-hidden">
            Filter by department
          </label>
          <select
            id="department-filter"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
        </div>

        <button
          type="button"
          className="reset-btn"
          onClick={clearSearch}
          aria-label="Reset filters"
        >
          Reset
        </button>
      </div>

      <div className="faculty-grid">
        {filteredFaculty.length === 0 ? (
          <div className="empty-state">
            <p>No faculty members match your criteria.</p>
            <button onClick={clearSearch} className="reset-btn">
              Clear all filters
            </button>
          </div>
        ) : (
          filteredFaculty.map((faculty) => (
            <div className="faculty-card" key={faculty.id}>
              <div className="card-image">
                <img
                  src={faculty.image}
                  alt={faculty.name}
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.style.display = "none";
                    const parent = e.target.parentElement;
                    const initials = faculty.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("");
                    const fallback = document.createElement("span");
                    fallback.className = "initials-fallback";
                    fallback.textContent = initials;
                    parent.appendChild(fallback);
                  }}
                />
              </div>
              <div className="card-content">
                <h2>
                  <Link
                    to={`/faculty/${faculty.id}`}
                    className="profile-link"
                  >
                    {faculty.name}
                    <span className="link-arrow">↗</span>
                  </Link>
                </h2>
                <span className="position">
                  {faculty.position} of {faculty.department}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}