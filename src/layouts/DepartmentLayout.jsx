// src/layouts/DepartmentLayout.jsx
import { Outlet, useParams } from "react-router-dom";
import DepartmentHeader from "../components/faculty_and_research/DepartmentHeader";
import { getDepartmentBySlug } from "../data/departmentsData";

export default function DepartmentLayout() {
  const { departmentSlug } = useParams();
  const department = getDepartmentBySlug(departmentSlug);

  if (!department) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-lg text-gray-600">Department not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <DepartmentHeader department={department} />
      <main>
        {/* Pass department to child routes via context */}
        <Outlet context={{ department }} />
      </main>
    </div>
  );
}