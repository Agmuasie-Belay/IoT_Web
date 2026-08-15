// src/layouts/DepartmentLayout.jsx
// ============================================
// NEW: This layout wraps all department pages
// ============================================
import { Outlet, useParams } from "react-router-dom";
import DepartmentHeader from "../components/faculty_and_research/DepartmentHeader";
import { getDepartmentBySlug } from "../data/departmentsData";

export default function DepartmentLayout() {
  // Get the department slug from the URL
  const { departmentSlug } = useParams();
  
  // Find the department data
  const department = getDepartmentBySlug(departmentSlug);

  // If department not found, show error
  if (!department) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Department not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Pass department to header */}
      <DepartmentHeader department={department} />
      <main>
        {/* Pass department to child routes via context */}
        <Outlet context={{ department }} />
      </main>
    </div>
  );
}