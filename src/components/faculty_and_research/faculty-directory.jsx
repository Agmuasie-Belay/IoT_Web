import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import facultyData from "../../data/facultyData";
import "../../css/FacultyDirectory.css";

export default function FacultyDirectory() {
    const [searchTerm, setSearchTerm] = useState("");
    const [departmentFilter, setDepartmentFilter] = useState("All");
    const departments = useMemo(
        () => ["All", ...new Set(facultyData.map((faculty) => faculty.department).filter(Boolean))],
        []
    );

    const filteredFaculty = useMemo(() => {
        const query = searchTerm.trim().toLowerCase();

        return facultyData.filter((faculty) => {
            const matchesSearch =
                !query ||
                faculty.name.toLowerCase().includes(query) ||
                faculty.department.toLowerCase().includes(query) ||
                faculty.position.toLowerCase().includes(query);

            const matchesDepartment =
                departmentFilter === "All" || faculty.department.trim() === departmentFilter.trim();

            return matchesSearch && matchesDepartment;
        });
    }, [departmentFilter, searchTerm]);

    const resetFilters = () => {
        setSearchTerm("");
        setDepartmentFilter("All");
    };

    return (
        <div className="faculty-container">
            <div className="faculty-header">
                <h2>Faculty Directory</h2>
                
            </div>

            <div className="faculty-controls">
                <label className="search-wrapper">
                    <span className="visually-hidden">Search faculty</span>
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(event) => setSearchTerm(event.target.value)}
                        placeholder="Search Faculty profile by name, department, or title."
                    />
                    {searchTerm && (
                        <button
                            type="button"
                            className="clear-btn"
                            onClick={() => setSearchTerm("")}
                            aria-label="Clear search"
                        >
                            ×
                        </button>
                    )}
                </label>

                <label className="filter-wrapper">
                    <span className="visually-hidden">Filter by department</span>
                    <select
                        value={departmentFilter}
                        onChange={(event) => setDepartmentFilter(event.target.value)}
                    >
                        {departments.map((department) => (
                            <option key={department} value={department}>
                                {department}
                            </option>
                        ))}
                    </select>
                </label>

                <button type="button" className="reset-btn" onClick={resetFilters}>
                    Reset
                </button>
            </div>

            <div className="faculty-grid">
                {filteredFaculty.length > 0 ? (
                    filteredFaculty.map((faculty) => (
                        <div key={faculty.id} className="faculty-card">
                            <div className="card-image">
                                <img src={faculty.image} alt={faculty.name} className="w-full  object-cover object-center size-full" />
                            </div>

                            <div className="card-content">
                                <h2>
                                        {faculty.name} ({faculty.position})
                                        
                                    
                                </h2>
                                <span className="position">{faculty.department}</span>
                              
                            </div>
                            <Link
                      to={`/faculty-research/faculty/${faculty.id}`}
                      className="mt-auto inline-flex w-fit items-center gap-6 rounded-full bg-amber-300/80 py-2 pl-6 pr-2 text-sm font-semibold text-blue-900 transition hover:bg-amber-400/90"
                    >
                      Read more
                    <span
  aria-hidden="true"
  className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-blue-900"
>
  →
</span>
                    </Link>
                        </div>
                    ))
                ) : (
                    <div className="empty-state">
                        <p>No faculty match your current search.</p>
                        <button type="button" className="reset-btn" onClick={resetFilters}>
                            Reset filters
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}